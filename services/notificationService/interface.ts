///// Api return interface ----------------------/
export interface ApiReturnInterface {
  message: string;
  success: boolean;
  data: any;
}
export interface USER extends Document {
  email: string;
  name: string;
  password: string;
  notificationTokenBrowser?: string;
  notificationTokenApp?: string;
  appleLoginIdentifier?: string;
  status: "active" | "inactive" | "dnd";
  profilePic: string;
}
export interface BulkNotificationMessageInterface {
  tokens: string[];
  notification: {
    title: string;
    body: string;
    image?: string;
  };
  webpush?: {
    notification: {
      title: string;
      body: string;
      icon?: string;
      image?: string;
    };
    fcmOptions?: {
      link?: string;
    };
  };
}

export interface EmailContentInterface {
  joinInvite: {
    subject: string;
  };
}
