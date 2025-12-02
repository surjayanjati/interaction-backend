import { ChatModel, IConversation } from "../model/chat.model";




////// Function for creating a new chat ------------------------------/
export async function createChat(req: any, res: any) {
  try {
    const {chatListId} = req.params;
    const { conversation } : {conversation:IConversation[],chatListId:string} = req.body;
    if(conversation.length === 0){
      return res.status(400).json({
        success: false,
        message: "Conversation is required",
        data: null,
      });
    }
    const chat = await ChatModel.create({ conversation,chatListId });
    res.status(200).json({
      success: true,
      message: "Chat has been created successfully",
      data: chat,
    });
  } catch (error:any) {
    res.status(error.statusCode || 500).json({
      message: `${error.message}`,
      success: false,
      data: null,
    });
  }
}

//// Function for getting the conversations of a chat ----------------------------------/
export async function getConversations(req:any,res:any){
       try {
        const chatId = req.params.chatId;
        const conversations = await ChatModel.find({ chatId });
        res.status(200).json({
          success: true,
          message: "Conversations have been fetched successfully",
          data: conversations,
        });
       } catch (error:any) {
        res.status(error.statusCode || 500).json({
          message: `${error.message}`,
          success: false,
          data: null,
        });
       }
}