/**
 * generateToken.js — JWT Token Generator Utility
 *
 * This utility creates a JSON Web Token (JWT) for a given user ID.
 * The token is signed with the JWT_SECRET from environment variables
 * and expires in 30 days.
 *
 * How JWT works:
 * 1. When a user logs in, we create a token containing their user ID.
 * 2. The frontend stores this token and sends it with every request.
 * 3. The backend verifies the token to identify the user.
 */

const jwt = require('jsonwebtoken');

/**
 * generateToken — Creates a signed JWT
 *
 * @param {string} id - The user's MongoDB _id
 * @returns {string} - A signed JWT string
 */
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  });
};

module.exports = generateToken;
