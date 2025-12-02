import mongoose , { Schema, Document } from "mongoose";
export type MessageType = "text" | "image" | "audio" | "video" | "file";
export type MessageStatus = "sent" | "delivered" | "read" | "failed" ;
export interface IConversation extends Document{
     userId:string;
     message:string;
     timestamp:Date;
     messageType:MessageType;messageStatus:MessageStatus;
     attachment:string[];
     isEdited:boolean;
     isDeleted:boolean;
     isReplied:boolean;
     repliedMessageId:string;
     repliedMessageContent:string;
     repliedMessageType:MessageType;

}

export interface IChat extends Document{
    chatListId:string;
    conversation:IConversation[];
    
};

const conversationSchema = new Schema<IConversation>({
    userId: { type: String, required: true },
    message: { type: String, required: true },
    timestamp: { type: Date, required: true },
    messageType: { type: String, required: true },
    messageStatus: { type: String, required: true,default: "sent" },
    attachment: { type: [String], required: true },
    isEdited: { type: Boolean, required: false,default:false },
    isDeleted: { type: Boolean, required: false,default:false },
    isReplied: { type: Boolean, required: false,default:false },
    repliedMessageId: { type: String, required: false },
    repliedMessageContent: { type: String, required: false },
    repliedMessageType: { type: String, required: false },
});

const chatSchema = new Schema<IChat>({
    chatListId: { type: String, required: true,ref: "ChatList" },
    conversation: { type: [conversationSchema], required: true },
},{timestamps:true});

chatSchema.index({ chatListId: 1,"conversation.timestamp": 1 });
export const ChatModel = mongoose.model<IChat>("Chat", chatSchema);