import mongoose, { Schema, Document, Model, Types } from "mongoose";

export type OutBoxEventStauts = 'pending' | 'sent' | 'rejected'

export interface IOutBoxEvent extends Document{
    inviteId:Types.ObjectId;
    reciverId:string;
    creatorId:string;
    eventStatus:OutBoxEventStauts;
}

const outBoxEventSchema = new Schema<IOutBoxEvent>(
    {
        inviteId: { type: Schema.Types.ObjectId, ref: "invites", required: true },
        reciverId: { type: String, required: true },
        creatorId: { type: String, required: true },
        eventStatus: { type: String,  default: "pending", required: true },
    },
    { timestamps: true }
);

export const OutBoxEventModel = mongoose.model<IOutBoxEvent>("OutBoxEvent", outBoxEventSchema);