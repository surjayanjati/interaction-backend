import { ChatListModel, ChatListUserDetails } from "../model/chatList.model";


//// Function for creating a new chat list ------------------------------/
export async function createChatList(req: any, res: any) {
  try {
    const { chatListId } = req.params;
    const { userDetails } : {userDetails:ChatListUserDetails[]} = req.body;
  } catch (error:any) {
    res.status(error.statusCode || 500).json({
      message: `${error.message}`,
      success: false,
      data: null,
    });
  }
}

//// Function for getting the chat lists ------------------------------/
export async function getChatLists(req: any, res: any) {
  try {
    const { chatListId } = req.params;
    const chatList = await ChatListModel.findById(chatListId);
  } catch (error:any) {
    res.status(error.statusCode || 500).json({
      message: `${error.message}`,
      success: false,
      data: null,
    });
  }
}