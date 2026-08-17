
import User from '../models/Merchant.model.js'
import { ApiError } from './handler.js';
import httpstatus from "http-status";
import {generateAccessToken,verifyAccessToken} from './token.js';


const getUser = async function (req){

  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
   throw new ApiError(httpstatus.UNAUTHORIZED,'Authorization header is missing or invalid');
  }

  const token = authHeader.substring(7);
  const data = await verifyAccessToken(token);
  const user = await User.findById(data.id);
  return user;
  
}



export default{
    getUser,
}