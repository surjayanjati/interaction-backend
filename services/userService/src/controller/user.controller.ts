import bcrypt from "bcrypt";
import { Request, Response } from "express";
import { UserModel } from "../model/user.model";
import {
  addDataIntoRedis,
  checkUserInRedis,
  generateJwtToken,
  generateRefreshToken,
  updateRedisKeyExpire,
} from "../utils/userUtils";

////// Functional component for the controller for user creation ------------------------/
export async function createuser(req: Request, res: Response) {
  try {
    const data = req.body;

    let user: any = await UserModel.findOne({ email: data.email });
    console.log(user);
    if (user) {
      const passwordCheck = await bcrypt.compare(data.password, user.password);
      if (!passwordCheck) {
        res.status(401).json({
          message: "Invalid password",
          success: false,
          data: null,
        });
      }
    } else {
      data.password = await bcrypt.hash(data.password, 10);
      user = await new UserModel({ ...data }).save();
    }

    const jwtToken = generateJwtToken(user._id.toString(), "1d");
    const jwtTokenForLimitedTime = generateJwtToken(user._id.toString(), "2m");
    const refreshToken = generateRefreshToken(user._id.toString());
    res.cookie("jwtToken", jwtToken, {
      httpOnly: true,
      secure: true,
      sameSite: "none", // required if frontend on different domain
      maxAge: 24 * 60 * 60 * 1000, // 1 day
    });
    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: true,
      sameSite: "none",
      maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
    });
    res.status(200).json({
      message: "Login successful",
      success: true,
      data: jwtTokenForLimitedTime,
    });
  } catch (error: any) {
    res.status(500).json({
      message: `Internal Server Error: ${error.message}`,
      success: false,
      data: null,
    });
  }
}

///// Function for fetching the user data ----------------------------------------------/
export async function fetchUser(req: any, res: any) {
  try {
    const userId = req.userId;
    let redisKey = `user:${userId}`;
    //// cHECKING THE USER IN THE REDIS --------------------------------/
    const redisUser = await checkUserInRedis(redisKey);
    if (redisUser) {
      /// user exists in redis so we will update its expire------------/
      updateRedisKeyExpire(redisKey, 600);
      res.status(200).json({
        message: "User Data has been fetched",
        success: true,
        data: redisUser,
      });
    } else {
      /// User doen't exist in redis so we fetch the user in db and store in redis--/
      const response = await UserModel.findById(userId);
      addDataIntoRedis(redisKey, response, 600);
      res.status(200).json({
        message: "User Data has been fetched",
        success: true,
        data: response,
      });
    }
  } catch (error: any) {
    res.status(500).json({
      message: `Internal Server Error: ${error.message}`,
      success: false,
      data: null,
    });
  }
}

///// Funciton for updating the user data -------------------------------/
export async function updateUserData(req: any, res: any) {
  try {
    const userId = req.userId;
    const userData = req.body;
    if (!userData || !userId) {
      throw new Error("data is required");
    } else {
      const response = await UserModel.findOneAndUpdate(
        { _id: userId },
        { $set: userData },
        { new: true }
      );
      //// Update the data in redis ---------------/
      let redisKey = `user:${userId}`;
      addDataIntoRedis(redisKey, response, 600);
      res.staus(201).json({
        message: "User data has been updated",
        success: true,
        data: response,
      });
    }
  } catch (error: any) {
    res.status(500).json({
      message: `Internal Server Error: ${error.message}`,
      success: false,
      data: null,
    });
  }
}

///// Funciton for fetching multiple users data ----------------------------------------/
export async function fetchMultipleUsers(req: any, res: any) {
  try {
    let userIds = req.query.userIds.join(",");
    let users = await UserModel.find({ _id: { $in: userIds } });
    res.status(200).json({
      message: "User data has been fetched",
      success: true,
      data: users,
    });
  } catch (error: any) {
    res.status(500).json({
      message: `Internal Server Error: ${error.message}`,
      success: false,
      data: null,
    });
  }
}

///// Funciton for the logout  -------------------------------------------------------/
export async function userLogout(req: any, res: any) {
  try {
    res.clearCookie("jwtToken", {
      httpOnly: true,
      secure: true,
      sameSite: "Lax",
      path: "/",
    });

    res.clearCookie("refreshToken", {
      httpOnly: true,
      secure: true,
      sameSite: "Lax",
      path: "/",
    });

    return res.status(200).json({
      message: "Logged out successfully",
      success: true,
      data: null,
    });
  } catch (error: any) {
    res.status(500).json({
      message: `Internal Server Error: ${error.message}`,
      success: false,
      data: null,
    });
  }
}

///// Function for generating new jwtToken and send it over to cookie -----------------------/
export async function refreshToken(req: any, res: any) {
  try {
    const userId = req.userId;
    const jwtToken = generateJwtToken(userId, "1d");
    const jwtTokenForLimitedTime = generateJwtToken(userId, "2m");
    res.cookie("jwtToken", jwtToken, {
      httpOnly: true,
      secure: true,
      sameSite: "none", // required if frontend on different domain
      maxAge: 24 * 60 * 60 * 1000, // 1 day
    });

    res.status(200).json({
      message: "Login successful",
      success: true,
      data: jwtTokenForLimitedTime,
    });
  } catch (error: any) {
    res.status(500).json({
      message: `Internal Server Error: ${error.message}`,
      success: false,
      data: null,
    });
  }
}
