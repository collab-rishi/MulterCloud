// jwt.js
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();
// Function to encode (generate) a JWT
function generateToken(payload) {
  return jwt.sign(payload, process.env.JWT_SECRET);
}

const payload = { lesson: 'cloudinaryUpload' };
const token = generateToken(payload);
console.log('Generated Token:', token);

// const jwt = require('jsonwebtoken');
// require('dotenv').config();

// // Function to encode (generate) a JWT
// function generateToken(payload) {
//   return jwt.sign(payload, process.env.JWT_SECRET);
// }

// const payload = { lesson: 'cloudinaryUpload' };
// const token = generateToken(payload);
// console.log('Generated Token:', token);