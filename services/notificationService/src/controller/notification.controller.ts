import { NotificationModel } from "../model/notificaiton.model";
import { fetchUsers } from "../services/user.service";
import { emailContent } from "../utils/emailContentUtils";
import { sendEmail } from "../utils/emailSendUtils";
import { sendNotificationToMultipleUser } from "../utils/firebaseUtils";

export async function sendNotifications(req: any, res: any) {
  try {
    let senderId = req.userId;
    const { reciverIds, title, content, imageUrl } = req.body;
    let userDetails = await fetchUsers(reciverIds);
    if (userDetails.success) {
      //// Notification sending logic ----------------------/
      await sendNotificationToMultipleUser(
        userDetails.data,
        title,
        content,
        imageUrl
      );
      //// Notification saving in db logic ------------------/
      let savedData = new NotificationModel({
        senderId: senderId,
        ...req.body,
      });
      let dbResponse = await savedData.save();
      res.status(200).json({
        message: "Notification has been sent",
        success: true,
        data: dbResponse,
      });
    } else {
      throw new Error(userDetails.message);
    }
  } catch (error: any) {
    res.status(error.statusCode).json({
      message: `error has happened ${error.message}`,
      succeess: false,
    });
  }
}

//// Function for getting all the notifications ------------/
export async function getNotifications(req: any, res: any) {
  try {
    console.log("this is req.userId", req.userId);
    const senderId = req.userId;
    const notifications = await NotificationModel.find({ senderId: senderId });
    console.log("this is notifications", notifications);
    res.status(200).json({
      success: true,
      data: notifications,
      message: "Notifications has been fetched",
    });
  } catch (error: any) {
    console.log("this is error", error);
    res.status(error.statusCode).json({
      message: `error has happened ${error.message}`,
      succeess: false,
      data: [],
    });
  }
}

//// Function for sending notification to a single user ------------/
export async function sendEmailInviteToUser(req: any, res: any) {
  const senderId = req.userId;
  try {
    const { reciverEmails } = req.body;

    // Fetch sender details
    const senderUserDetails = await fetchUsers([senderId]);
    if (!senderUserDetails.success) {
      throw new Error("Unable to fetch sender details");
    }

    const senderName = senderUserDetails.data[0].name;

    // Build and fire all email requests in parallel
    const emailPromises = reciverEmails.map(async (email: string) => {
      try {
        const result = await sendEmail(
          email,
          emailContent.joinInvite.subject,
          senderName,
          email
        );

        return {
          email,
          success: result.success,
          message: result.message || null,
          error: null,
        };
      } catch (err: any) {
        return {
          email,
          success: false,
          message: null,
          error: err?.message || "Unknown error occurred",
        };
      }
    });

    // Wait for all email attempts
    const detailedResults = await Promise.all(emailPromises);

    const successful = detailedResults
      .filter((r) => r.success)
      .map((r) => r.email);
    const failed = detailedResults
      .filter((r) => !r.success)
      .map((r) => r.email);

    // Build human-readable final message
    let summaryMessage = "";

    if (successful.length > 0) {
      summaryMessage += `Successfully sent email to: ${successful.join(
        ", "
      )}. `;
    }

    if (failed.length > 0) {
      summaryMessage += `Failed to send email to: ${failed.join(", ")}.`;
    }

    if (summaryMessage.trim() === "") {
      summaryMessage = "No emails were processed.";
    }
    //// Saving the notification into the database ------------/
    try {
      let savedData = new NotificationModel({
        senderId: senderId,
        title: emailContent.joinInvite.subject,
        content: summaryMessage,
      });
      await savedData.save();
      return res.status(200).json({
        success: true,
        message: summaryMessage.trim(),
        results: {
          total: reciverEmails.length,
          sent: successful.length,
          failed: failed.length,
          details: detailedResults,
        },
      });
    } catch (error) {
      throw new Error("Email might have sent but some error has happened");
    }
  } catch (error: any) {
    //// Saving the notification into the database ------------/
    let savedData = new NotificationModel({
      senderId: senderId,
      title: emailContent.joinInvite.subject,
      content: "Unable to sent email some error has happened",
    });
    await savedData.save();

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}
