import { USER } from "../../interface";
import admin from "../config/firebase.config";

///// Function for getting the fcmTokens from all ther users ------------------------------------/
export async function getFcmTokensFromUsers(users: USER[]) {
  let tokensArray = [];
  for (let i = 0; i < users.length; i++) {
    let currentElm: USER = users[i];
    if (currentElm.notificationTokenApp) {
      tokensArray.push(currentElm.notificationTokenApp);
    }
    if (currentElm.notificationTokenBrowser) {
      tokensArray.push(currentElm.notificationTokenBrowser);
    }
  }
  return tokensArray;
}
///// Function for  sending notificaiton using firebase to multiple user -------------------------/
export async function sendNotificationToMultipleUser(
  users: USER[],
  title: string,
  content: string,
  imageUrl?: string
) {
  try {
    let tokens = await getFcmTokensFromUsers(users);
    const message = {
      tokens: tokens,
      notification: {
        title,
        body: content,
        ...(imageUrl ? { image: imageUrl } : {}), // add image dynamically
      },
      webpush: {
        notification: {
          title,
          body: content,
          ...(imageUrl ? { image: imageUrl, icon: imageUrl } : {}),
        },
      },
    };

    admin.messaging().sendEachForMulticast(message);
    return;
  } catch (error: any) {
    throw new Error(error.message);
  }
}
