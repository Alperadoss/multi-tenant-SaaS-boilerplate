import jwt from 'jsonwebtoken';
/**
 * 
 * @param {*} res response object
 * @param {*} credentials credentials object
 * @returns void
 */
const generateToken = (res, credentials) => {
  const token = jwt.sign({ ...credentials }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  });

  res.cookie('jwt', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV !== 'development', // Use secure cookies in production
    sameSite: process.env.NODE_ENV === 'development' ? 'strict' : 'None',
    maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
  });
};

export default generateToken;
