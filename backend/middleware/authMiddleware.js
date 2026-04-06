import asyncHandler from 'express-async-handler';
import User from '../models/userModel.js';
import { readToken } from '../utils/readToken.js';


const protect = asyncHandler(async (req, res, next) => {
  let token;

  token = req.cookies.jwt;

  if (token) {
    try {
      const credentials = readToken(req);
      const user = await User.findById(credentials.userId).select('-password');
      if (!user) {
        res.status(401);
        throw new Error('Not authorized, user not found'); // Error code: USER_NOT_FOUND
      }
      req.user = user;
      next();
    } catch (error) {
      console.error(error);
      res.status(401);
      throw new Error('Not authorized, token failed'); // Error code: TOKEN_INVALID
    }
  } else {
    res.status(401);
    throw new Error('Not authorized, no token'); // Error code: NO_TOKEN
  }
});

const forceAdmin = asyncHandler(async (req, res, next) => {
  // Only checks authenticated and authorized users using user object which is set in the protect middleware.
  if (!req.user.admin) {
    res.status(403).json({
      message: "You are not authorized to do this action!",
      code: "NOT_ADMIN"
    })
    return
  }

  next();
})

export { protect, forceAdmin };
