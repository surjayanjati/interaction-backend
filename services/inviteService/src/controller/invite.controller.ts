///// Function for creating new invitation -------------------------/

import { InviteModel } from "../model/invite.model";
import { OutBoxEventModel } from "../model/outboxEvent.model";

export async function createInvitation(req: any, res: any) {
  try {
    const senderId = req.userId;
    const {
      invitationCreatorName,
      invitationTitle,
      invitationType,
      invitedEmails,
    } = req.body;

    if (
      !invitationCreatorName ||
      !invitationTitle ||
      !invitationType ||
      !invitedEmails
    ) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }
    let invitationArray = [];
    //// Creating invite objects based on number of email -----------------/
    for (let i = 0; i < invitedEmails.length; i++) {
      invitationArray.push({
        invitationCreatorId: senderId,
        invitationCreatorName: invitationCreatorName,
        invitationTitle: invitationTitle,
        invitedEmail: invitedEmails[i],
        invitationType: invitationType,
        invitationStatus: "pending",
      });
    }
    const createdInvitations = await InviteModel.insertMany(invitationArray);
    res.status(201).json({
      success: true,
      message: "Invitations sent successfully",
      data: createdInvitations,
    });
  } catch (error: any) {
    res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Internal Server Error",
    });
  }
}

///// Function for fetching invitations -------------------------/
export async function getInvitations(req: any, res: any) {
  try {
    const senderId = req.userId;
    const invitedEmail = req.query.email || undefined;
    const limitParams = req.query.limit || undefined;
    const lastIdParams = req.query.lastId || undefined;

    const limit = limitParams ? parseInt(limitParams as string) : 10;
    let filter: any = {
      $or: [{ invitedEmail: invitedEmail }, { invitationCreatorId: senderId }],
    };
    if (lastIdParams) {
      filter._id = { $lt: lastIdParams };
    }
    //// fetching the invites ----------------------------------/
    const invitations = await InviteModel.find(filter)
      .sort({ _id: -1 })
      .limit(limit + 1);

    const hasMore = invitations.length > limit;
    const inviteItems = hasMore ? invitations.slice(0, limit) : invitations;
    const nextId = hasMore ? inviteItems[inviteItems.length - 1]._id : null;

    res.status(200).json({
      success: true,
      message: "Invitations fetched successfully",
      data: inviteItems,
      paginationValue: {
        nextId,
        hasMore,
      },
    });
  } catch (error: any) {
    res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Internal Server Error",
    });
  }
}


///// Function for updating the invitation ----------------------------------/
export async function updateInvitationStatus(req: any, res: any) {
  try {
    const senderId = req.userId;
    const { invitationId } = req.params;
    const { invitationStatus} = req.body;
    const response = await InviteModel.findOneAndUpdate(
      { _id: invitationId },
      { $set: { invitationStatus } },
      { new: true }
    );
    if(response){
      //// We will be making another entry in the outbox event table
    const outBoxEvent = await OutBoxEventModel.create({
      inviteId: invitationId,
      reciverId: senderId,
      creatorId: response.invitationCreatorId,
      eventStatus: "pending",
    });
    if(outBoxEvent){
      res.status(200).json({
        success: true,
        message: "Your invitation has been sent successfully",
        data: outBoxEvent,
      });
    }else{
      res.status(400).json({
        success: false,
        message: "Your invitation  been sent successfully",
        data: null,
      });
    }
  }
  } catch (error: any) {
    res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Internal Server Error",
    });
  }
}