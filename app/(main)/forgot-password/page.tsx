"use client";

import Link from "next/link";
import { useState } from "react";

const input =
  "w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2.5 text-sm text-white outline-none transition focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500";

export default function ForgotPasswordPage() {
  const [step, setStep] = useState<"email" | "code" | "done">("email");

  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();

    if (busy) return;

    setBusy(true);
    setError("");

    try {
      const res = await fetch("/api/auth/reset", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(
          step === "email"
            ? { email }
            : { email, code, password }
        ),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong.");
        return;
      }

      if (step === "email") {
        setStep("code");
      } else {
        setStep("done");
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto max-w-sm space-y-5 px-4 py-10">
      <div className="space-y-2">
        <h1 className="text-2xl font-bold text-white">
          Reset password
        </h1>

        <p className="text-sm text-slate-400">
          {step === "email"
            ? "Enter your email address to receive a password reset code."
            : step === "code"
              ? "Enter the verification code and choose a new password."
              : "Your password has been successfully changed."}
        </p>
      </div>

      {step === "done" ? (
        <div className="space-y-4">
          <p className="text-sm text-green-400">
            Password changed successfully.
          </p>

          <Link
            href="/login"
            className="block w-full rounded-lg bg-indigo-600 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-indigo-500"
          >
            Log in
          </Link>
        </div>
      ) : (
        <form
          onSubmit={submit}
          className="space-y-3"
          autoComplete="on"
        >
          {/* Email */}
          <input
            className={input}
            type="email"
            name="username"
            autoComplete="username"
            required
            maxLength={254}
            placeholder="Email address"
            value={email}
            readOnly={step === "code"}
            onChange={(e) => setEmail(e.target.value)}
          />

          {step === "code" && (
            <>
              <p className="text-xs leading-relaxed text-slate-400">
                If that email has an account, we sent it a
                verification code. Check your inbox.
              </p>

              {/* Verification code */}
              <input
                className={input}
                type="text"
                name="verification-code"
                inputMode="numeric"
                autoComplete="one-time-code"
                pattern="[0-9]{6}"
                maxLength={6}
                required
                placeholder="6-digit verification code"
                value={code}
                onChange={(e) =>
                  setCode(e.target.value.replace(/\D/g, ""))
                }
              />

              {/* New password */}
              <input
                className={input}
                type="password"
                name="new-password"
                autoComplete="new-password"
                required
                minLength={8}
                maxLength={128}
                placeholder="New password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </>
          )}

          {error && (
            <p className="text-sm text-red-400">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={busy}
            className="w-full rounded-lg bg-indigo-600 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {busy
              ? "Please wait..."
              : step === "email"
                ? "Send reset code"
                : "Change password"}
          </button>

          <div className="pt-2 text-center">
            <Link
              href="/login"
              className="text-sm text-slate-400 transition hover:text-white"
            >
              Back to login
            </Link>
          </div>
        </form>
      )}
    </div>
  );
}