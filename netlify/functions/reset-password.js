const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { users, JWT_SECRET } = require('./utils/dataStore');
const { sendPasswordResetAdminEmail } = require('./utils/email');

const normalizeEmail = (email) => (typeof email === 'string' ? email.trim().toLowerCase() : '');

exports.handler = async (event, context) => {
  // Only allow POST method
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  try {
    const body = JSON.parse(event.body);
    const { email, token, newPassword } = body;
    const normalizedEmail = normalizeEmail(email);

    if (!email || !token || !newPassword) {
      return { statusCode: 400, body: JSON.stringify({ message: 'Email, token, and new password are required' }) };
    }

    // Find user
    let foundUser = null;
    for (const [userId, user] of users) {
      if (user.email === normalizedEmail && user.resetToken === token) {
        foundUser = user;
        break;
      }
    }

    if (!foundUser) {
      return { statusCode: 400, body: JSON.stringify({ message: 'Invalid or expired reset token' }) };
    }

    // Check if token is expired (1 hour)
    const tokenAge = Date.now() - new Date(foundUser.resetIssuedAt).getTime();
    if (tokenAge > 3600000) {
      return { statusCode: 400, body: JSON.stringify({ message: 'Reset token has expired' }) };
    }

    // Hash new password
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    foundUser.password = hashedPassword;

    // Clear reset token
    foundUser.resetToken = null;
    foundUser.resetIssuedAt = null;

    // Send password reset notification
    sendPasswordResetAdminEmail(foundUser);

    return {
      statusCode: 200,
      body: JSON.stringify({ message: 'Password reset successfully' })
    };
  } catch (error) {
    console.error('Reset password error:', error);
    return { statusCode: 500, body: JSON.stringify({ message: 'Server error' }) };
  }
};
