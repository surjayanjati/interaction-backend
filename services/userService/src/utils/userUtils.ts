import jwt = require("jsonwebtoken");
import { redis } from "../config/redis.config";
import { USER } from "../model/user.model";

///// Function for generating the token with user id ------------------------/
export function generateJwtToken(id: string, time: any): string {
  try {
    if (process.env.JWT_SECRET) {
      return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: time });
    } else {
      throw new Error("Unable to generate the jwt token");
    }
  } catch (error) {
    throw new Error("Unable to generate the jwt token");
  }
}

///// Function for generating the refreshtoken with user id ------------------------/
export function generateRefreshToken(id: string): string {
  try {
    if (process.env.REFRESH_TOKEN_SECRET) {
      return jwt.sign({ id }, process.env.REFRESH_TOKEN_SECRET, {
        expiresIn: "30d",
      });
    } else {
      throw new Error("Unable to generate the jwt token");
    }
  } catch (error) {
    throw new Error("Unable to generate the jwt token");
  }
}

//// Redis function for checking whethere user exists in the -----------------------/
export async function checkUserInRedis(key: string): Promise<USER | null> {
  try {
    const userData = await redis.get(key);
    return userData ? (JSON.parse(userData) as USER) : null;
  } catch {
    return null;
  }
}

/////  Function for updating the expire  in redis  ----------------------------------/
export function updateRedisKeyExpire(key: string, time: number) {
  redis.expire(key, time);
}

///// Function for adding new data in the redis ------------------------------------/
export function addDataIntoRedis(key: string, data: any, time: number) {
  redis.set(key, JSON.stringify(data), "EX", time);
}
