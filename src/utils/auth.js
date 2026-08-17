// import  httpstatus from "http-status";

// // import {
// //   generateAccessToken,
// //   generateRefreshToken,
// //   verifyAccessToken,
// //   verifyRefreshToken,
// // } from "../utils/token";

// import { ApiError } from "../utils/handler";

// const authverify = async (req, res, next) => {
//   const accessToken = req.cookies?.accessToken;
//   const refreshToken = req.cookies?.refreshToken;
//   if (!accessToken && !refreshToken) {
//     throw new ApiError(httpstatus.NOT_FOUND, "tokens not found");
//   }
//   const AccessTokenDecode = verifyAccessToken(accessToken);
//   const RefreshTokenDecode = verifyRefreshToken(refreshToken);
//   if (!AccessTokenDecode && !RefreshTokenDecode) {
//     throw new ApiError(httpstatus.UNAUTHORIZED, "invalid tokens");
//   }
//   next();
// };

// export default authverify;
