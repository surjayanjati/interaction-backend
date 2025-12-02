import { Verify } from "crypto";
import jwt from "jsonwebtoken";

////// Function for verify internal call --------------------------------/

export async function verifyInternalAuth(res: any, req: any, next: any) {
  try {
    let header = req.header["authorization"];

    if (!header || !header.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "You are not authorized",
        success: false,
        data: null,
      });
    }

    const token = header.split(" ")[1]; // extracts tokenValue
    if (process.env.INTERNAL_TOKEN_SECRET) {
      let verify = jwt.verify(token, process.env.INTERNAL_TOKEN_SECRET);
      if (verify) {
        next();
      } else {
        return res.status(401).json({
          message: "You are not authorized",
          success: false,
          data: null,
        });
      }
    }
  } catch (error) {
    res.status(400).json({
      message: "You are not authorized",
      success: false,
      data: null,
    });
  }
}
