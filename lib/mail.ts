import "server-only";
import nodemailer from "nodemailer";

const getTransporter = () => {
  const host = process.env.SMTP_HOST;

  if (!host) {
    throw new Error("SMTP is not configured.");
  }

  const port = Number(process.env.SMTP_PORT ?? 465);

  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });
};

const sendCodeEmail = async (
  to: string,
  code: string,
  subject: string,
  heading: string,
  description: string
) => {
  const host = process.env.SMTP_HOST;

  if (!host) {
    if (process.env.NODE_ENV === "production") {
      throw new Error(
        "SMTP is not configured (SMTP_HOST, SMTP_USER, SMTP_PASS)."
      );
    }

    console.log(`\n[mail] Code for ${to}: ${code}\n`);
    return;
  }

  const transporter = getTransporter();

  await transporter.sendMail({
    from: process.env.MAIL_FROM ?? process.env.SMTP_USER,
    to,
    subject,

    text: `${description}\n\nYour code is ${code}. It expires in 10 minutes.`,

    html: `
      <div style="
        font-family:Arial,Helvetica,sans-serif;
        max-width:480px;
        margin:0 auto;
        padding:32px 24px;
        background:#0f1629;
        color:#e2e8f0;
        border-radius:16px;
      ">
        <h1 style="
          margin:0 0 8px;
          font-size:22px;
          color:#ffffff;
        ">
          DevCommunity
        </h1>

        <p style="
          margin:0 0 24px;
          font-size:14px;
          color:#94a3b8;
        ">
          ${heading}
        </p>

        <p style="font-size:14px;line-height:1.6;">
          ${description}
        </p>

        <div style="
          margin:24px 0;
          padding:18px;
          text-align:center;
          font-size:34px;
          font-weight:bold;
          letter-spacing:10px;
          color:#ffffff;
          background:#1e293b;
          border-radius:12px;
        ">
          ${code}
        </div>

        <p style="
          margin:0;
          font-size:12px;
          line-height:1.6;
          color:#94a3b8;
        ">
          This code expires in 10 minutes.
          If you didn't request this, you can safely ignore this email.
        </p>
      </div>
    `,
  });
};

export async function sendVerificationEmail(
  to: string,
  code: string
) {
  await sendCodeEmail(
    to,
    code,
    `${code} is your DevCommunity verification code`,
    "Confirm your email address",
    "Enter this code to finish signing up:"
  );
}

export async function sendResetEmail(
  to: string,
  code: string
) {
  await sendCodeEmail(
    to,
    code,
    "Reset your DevCommunity password",
    "Password reset request",
    "Use the following code to reset your DevCommunity password:"
  );
}