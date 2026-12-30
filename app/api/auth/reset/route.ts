import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import crypto from "crypto";

import { connectToDatabase } from "@/lib/mongodb";
import User from "@/lib/models/User";
import { sendResetEmail } from "@/lib/mail";

const hash = (code: string) =>
  crypto.createHash("sha256").update(code).digest("hex");

const fail = (error: string, status = 400) =>
  NextResponse.json({ error }, { status });

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { email, code, password } = body;

    if (typeof email !== "string") {
      return fail("Enter your email.");
    }

    const address = email.trim().toLowerCase();

    if (
      address.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address)
    ) {
      return fail("Enter a valid email address.");
    }

    await connectToDatabase();

    // STEP 1: Request a reset code
    if (code === undefined) {
      const now = Date.now();
      const newCode = crypto
        .randomInt(100000, 1000000)
        .toString();

      const codeHash = hash(newCode);

      // Atomically reserve a reset request.
      // Only one request is allowed per minute.
      const user = await User.findOneAndUpdate(
        {
          email: address,
          $or: [
            { resetRequestedAt: { $exists: false } },
            { resetRequestedAt: null },
            {
              resetRequestedAt: {
                $lte: new Date(now - 60_000),
              },
            },
          ],
        },
        {
          $set: {
            resetCodeHash: codeHash,
            resetExpires: new Date(now + 10 * 60_000),
            resetAttempts: 0,
            resetRequestedAt: new Date(now),
          },
        },
        { new: true }
      );

      if (user) {
        try {
          await sendResetEmail(address, newCode);
        } catch (error) {
          console.error("Reset email delivery failed:", error);

          // Invalidate the code if email delivery fails.
          await User.updateOne(
            {
              _id: user._id,
              resetCodeHash: codeHash,
            },
            {
              $unset: {
                resetCodeHash: 1,
                resetExpires: 1,
                resetAttempts: 1,
              },
            }
          );
        }
      }

      // Never reveal whether the account exists.
      return NextResponse.json({ ok: true });
    }

    // STEP 2: Verify code and change password

    if (
      typeof code !== "string" ||
      typeof password !== "string" ||
      password.length < 8 ||
      password.length > 128
    ) {
      return fail(
        "Enter a valid code and a password between 8 and 128 characters."
      );
    }

    const normalizedCode = code.trim();

    if (!/^\d{6}$/.test(normalizedCode)) {
      return fail("Invalid or expired code.");
    }

    // Count the attempt before checking the code.
    // Maximum 5 attempts per reset code.
    const user = await User.findOneAndUpdate(
      {
        email: address,
        resetExpires: { $gt: new Date() },
        resetAttempts: { $lt: 5 },
      },
      {
        $inc: { resetAttempts: 1 },
      },
      { new: true }
    ).select("+resetCodeHash +resetAttempts");

    if (!user || user.resetCodeHash !== hash(normalizedCode)) {
      return fail("Invalid or expired code.");
    }

    // Hash the new password.
    const hashedPassword = await bcrypt.hash(password, 12);

    // Atomically consume the code and update the password.
    // A second simultaneous request cannot reuse the same code.
    const result = await User.updateOne(
      {
        _id: user._id,
        resetCodeHash: hash(normalizedCode),
        resetExpires: { $gt: new Date() },
        resetAttempts: user.resetAttempts,
      },
      {
        $set: {
          password: hashedPassword,
        },
        $unset: {
          resetCodeHash: 1,
          resetExpires: 1,
          resetAttempts: 1,
        },
      }
    );

    if (result.modifiedCount !== 1) {
      return fail("Invalid or expired code.");
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Password reset error:", error);

    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}