
import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";

import prisma from "./prisma";
import { sendEmail } from "./email";

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),

  emailAndPassword: {
    enabled: true,
    requireEmailVerification: true,
  },

  account: {
    accountLinking: {
      enabled: true,
      trustedProviders: ["google"],
      requireLocalEmailVerified: true,
    },
  },

  emailVerification: {
    sendOnSignUp: true,
    sendOnSignIn: true,
    autoSignInAfterVerification: true,
    expiresIn: 60 * 60,

    sendVerificationEmail: async ({ user, url }) => {
      await sendEmail(
        user.email,
        "Verify Your FlowSync Email",
        `
          <div style="font-family: Arial, sans-serif; padding: 24px; color: #1f2937;">
            <h2 style="color: #0f6cbd;">Welcome to FlowSync!</h2>

            <p>Hello ${user.name},</p>

            <p>
              Thank you for creating your FlowSync account.
              Please verify your email address to activate your account.
            </p>

            <a
              href="${url}"
              style="
                display: inline-block;
                padding: 12px 24px;
                background-color: #0f6cbd;
                color: #ffffff;
                text-decoration: none;
                border-radius: 6px;
                font-weight: 600;
              "
            >
              Verify Email Address
            </a>

            <p style="margin-top: 20px;">
              This verification link expires in one hour.
            </p>

            <p>
              If you did not create a FlowSync account,
              you can safely ignore this email.
            </p>

            <p>Best regards,<br />FlowSync Team</p>
          </div>
        `
      );
    },
  },

socialProviders: {
  google: {
    clientId: process.env.GOOGLE_CLIENT_ID!,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    requireEmailVerification: true,
  },
},
});
