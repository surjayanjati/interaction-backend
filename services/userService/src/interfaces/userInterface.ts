import { USER } from "../model/user.model";

///// Api call return interface ------------------------------/
interface ApiCallReturnInterface {
  message: string;
  success: boolean;
  data: USER | null;
}

export type { ApiCallReturnInterface };
