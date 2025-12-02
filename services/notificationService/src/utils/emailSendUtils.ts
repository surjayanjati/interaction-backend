import nodemailer from "nodemailer";
import { generateChatInviteEmail } from "../EmailTemplates/JoinInviteTemplate";

////// Creating the Transporter for sending email ------------/

const transporter = nodemailer.createTransport({
  service: process.env.EMAIL_SERVICE,
  secure: false,
  port: 587,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

export async function sendEmail(
  reciverEmail: string,
  subject: string,
  senderName: string,
  receiverName: string
) {
  try {
    const info = await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: reciverEmail,
      subject: subject,
      html: generateChatInviteEmail(senderName, receiverName),
    });
    if (info.accepted.length > 0) {
      return {
        success: true,
        message: `Email sent successfully to ${reciverEmail}`,
      };
    } else {
      throw new Error(`unable to send email to ${reciverEmail} `);
    }
  } catch (error: any) {
    return {
      success: false,
      error: error.message,
    };
  }
}
