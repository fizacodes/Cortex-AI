
import "server-only";

import { sendEmail } from "@/lib/email";

type SendInvitationEmailParams = {
  email: string;
  workspaceName: string;
  invitationUrl: string;
};

export async function sendInvitationEmail({
  email,
  workspaceName,
  invitationUrl,
}: SendInvitationEmailParams) {
  const html = `
    <div style="
      font-family: Arial, sans-serif;
      max-width: 600px;
      margin: 0 auto;
      padding: 32px;
      color: #1f2937;
    ">
      <h2 style="color: #0f6cbd;">
        You're invited to FlowSync!
      </h2>

      <p>
        You've been invited to join
        <strong>${workspaceName}</strong>
        on FlowSync.
      </p>

      <p>
        FlowSync helps teams collaborate,
        manage projects, and organize their work.
      </p>

      <a
        href="${invitationUrl}"
        style="
          display: inline-block;
          padding: 12px 24px;
          background-color: #0f6cbd;
          color: #ffffff;
          text-decoration: none;
          border-radius: 6px;
          font-weight: 600;
          margin: 16px 0;
        "
      >
        Accept Invitation
      </a>

      <p>
        This invitation expires in 7 days.
      </p>

      <p>
        If you weren't expecting this invitation,
        you can safely ignore this email.
      </p>

      <p>
        Best regards,<br />
        FlowSync Team
      </p>
    </div>
  `;

  return sendEmail(
    email,
    `Invitation to join ${workspaceName} on FlowSync`,
    html
  );
}
