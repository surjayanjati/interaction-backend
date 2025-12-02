///// Function for getting the users from the redis --------------------/

import { redis } from "../config/redis.config";

//// it also returns the id if not exists ------------------------------/
export async function getUserFromRedis(
  userIds: [string]
): Promise<{ cachedUsers: any[]; missedUserIds: any[] }> {
  let cachedUsers: any[] = [];
  let missedUserIds: any[] = [];
  try {
    //// checking in redis --------------------------------/
    let keys = userIds.map((value) => `user:${value}`);
    let cacheValues = await redis.mget(keys);
    //// pussing in cache or missing array based on existence
    userIds.forEach((id, index) => {
      const value = cacheValues[index];
      if (value) {
        cachedUsers.push(JSON.parse(value)); // found in Redis
      } else {
        missedUserIds.push(id); // missing
      }
    });
    return { cachedUsers, missedUserIds };
  } catch (error) {
    return { cachedUsers, missedUserIds };
  }
}
