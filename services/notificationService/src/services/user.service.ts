import { serviceRouteMap } from "../config/serviceMap";
import { getUserFromRedis } from "../utils/redisUtils";
import { ApiReturnInterface } from "../../interface";
import { fetchWrapper } from "./fetchWrapper";

///// Function for fetching the total users---------------------------/
export async function fetchUsers(
  userIds: [string]
): Promise<ApiReturnInterface> {
  try {
    //// checking in redis first -----------/
    const { cachedUsers, missedUserIds } = await getUserFromRedis(userIds);

    if (missedUserIds.length === 0) {
      /// all user exists in redis so just return---/
      return {
        message: `User has been returned`,
        success: false,
        data: cachedUsers,
      };
    }
    /// missing user exists so api call to get them --------/
    let query = missedUserIds.join(",");
    let response = await fetchWrapper.get(
      `${serviceRouteMap["userService"]}/multiple?userIds=${encodeURIComponent(
        query
      )}`
    );
    if (response.succeess) {
      return { ...response, data: [...response.data, ...cachedUsers] };
    } else {
      throw new Error(response.message);
    }
  } catch (error: any) {
    return {
      message: `error has happend${error.message}`,
      success: false,
      data: null,
    };
  }
}
