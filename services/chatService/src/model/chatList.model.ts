import mongoose, { Schema } from "mongoose";

export type ChatListType = "group" | "oneToOne";
export interface ChatListUserDetails {
    userId:string;
    name:string;
    profilePic:string;
}

export interface IChatList extends Document{
    chatId:string;
    userDetails : ChatListUserDetails[];
    type:ChatListType;
    createdAt:Date;
    updatedAt:Date;
};

const chatListUserDetailsSchema = new Schema<ChatListUserDetails>({
    userId: { type: String, required: true },
    name: { type: String, required: true },
    profilePic: { type: String, required: true },
});
const chatListSchema = new Schema<IChatList>({
    chatId: { type: String, required: true },
    userDetails: { type: [chatListUserDetailsSchema], required: true },
    type: { type: String, required: true },
    createdAt: { type: Date, required: true },
    updatedAt: { type: Date, required: true },
});

export const ChatListModel = mongoose.model<IChatList>("ChatList", chatListSchema);