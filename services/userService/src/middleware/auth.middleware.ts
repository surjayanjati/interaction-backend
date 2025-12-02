import jwt from "jsonwebtoken";
import { parseCookies } from "../utils/otherUtils";

///// Function for checking the token from the authorization ----------------/
function checkAuthorizationHeader(req: any) {
  try {
    const authHeader = req.headers["authorization"];
    console.log("went for first");
    console.log(authHeader);
    if (!authHeader) {
      throw new Error("Auth header is not present");
    }

    const token = authHeader.split(" ")[1];

    if (!token) {
      throw new Error("Token is not present");
    }

    let secret = process.env.JWT_SECRET;

    if (!secret) {
      throw new Error("unable to verify");
    }

    let decoded: any = jwt.verify(token, secret as string);
    if (decoded?.id) {
      return { success: true, decoded: decoded };
    }
  } catch (error: any) {
    console.log("this is error first");
    console.log(error.message);
    return { success: false, decoded: null };
  }
}

///// Function for checking the token in cookie -----------------------------/
function checkCokkies(req: any, useJwt: boolean) {
  try {
    const { jwtToken, refreshToken } = parseCookies(req);
    /// using token depending upn the situation
    let token = useJwt ? jwtToken : refreshToken;
    if (!token) {
      throw new Error("jwt token not available");
    }
    const decoded: any = jwt.verify(token, process.env.JWT_SECRET as string);
    if (decoded?.id) {
      return { success: true, decoded: decoded };
    }
  } catch (error: any) {
    console.log("this is error second");
    console.log(error.message);
    return { success: false, decoded: null };
  }
}
///// Function for verifying the jwttoken -----------------------/
export async function verifyJwt(req: any, res: any, next: any) {
  try {
    let decoded;
    const authHeaderToken = checkAuthorizationHeader(req);
    console.log(`this is autheaderToken${authHeaderToken}`);
    const cookiesHeader = checkCokkies(req, true);
    console.log(`this is cookiesheader ${cookiesHeader}`);
    if (!authHeaderToken?.success && !cookiesHeader?.success) {
      throw new Error("unable");
    }
    if (authHeaderToken?.success) {
      decoded = authHeaderToken.decoded;
      req.userId = decoded.id || null;
      return next();
    }
    if (cookiesHeader?.success) {
      decoded = cookiesHeader.decoded;
      req.userId = decoded.id || null;
      return next();
    }
  } catch (error: any) {
    console.log(error.message);
    res.status(401).json({
      message: "Unable to verify",
      success: false,
      data: null,
    });
  }
}
export async function verifyRefreshToken(req: any, res: any, next: any) {
  try {
    let decoded;

    const cookiesHeader = checkCokkies(req, false);
    console.log(`this is cookiesheader ${cookiesHeader}`);
    if (!cookiesHeader?.success) {
      throw new Error("unable");
    }

    if (cookiesHeader?.success) {
      decoded = cookiesHeader.decoded;
      req.userId = decoded.id || null;
      return next();
    }
  } catch (error: any) {
    console.log(error.message);
    res.status(401).json({
      message: "Unable to verify",
      success: false,
      data: null,
    });
  }
}
