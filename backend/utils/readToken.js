import jwt from 'jsonwebtoken';

export const readToken = (req) => {
    const token = req.cookies.jwt;
    if (!token) return null;
    return jwt.verify(token, process.env.JWT_SECRET);
};