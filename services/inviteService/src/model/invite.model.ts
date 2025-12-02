import mongoose, { Schema, Document, Model } from "mongoose";

export type InvitationStatus = "pending" | "accepted" | "rejected";

export interface IInvite extends Document {
  invitationCreatorId: string;
  invitationCreatorName: string; // fixed spelling
  invitationTitle: string;
  invitationType: string; // e.g. "team", "org", "project"
  invitedEmail: string; // single email per invite
  invitationStatus: InvitationStatus;
  createdAt?: Date;
  updatedAt?: Date;
}

const invitationSchema = new Schema<IInvite>(
  {
    invitationCreatorId: {
      type: String,
      required: true,
      index: true,
    },
    invitationCreatorName: {
      type: String,
      required: true,
      trim: true,
    },
    invitationTitle: {
      type: String,
      required: true,
      trim: true,
    },
    invitationType: {
      type: String,
      required: true,
      trim: true,
    },
    invitedEmail: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      index: true,
    },
    invitationStatus: {
      type: String,
      enum: ["pending", "accepted", "rejected"],
      default: "pending",
      required: true,
    },
  },
  {
    timestamps: true, // adds createdAt and updatedAt
  }
);

// Optional: add indexes you know you'll use often
invitationSchema.index({ invitedEmail: 1, invitationStatus: 1 });
invitationSchema.index({ invitationCreatorId: 1 });

export const InviteModel: Model<IInvite> =
  mongoose.models.Invite || mongoose.model<IInvite>("Invite", invitationSchema);
