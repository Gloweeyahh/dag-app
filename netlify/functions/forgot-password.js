const { v4: uuidv4 } = require('uuid');
const { users } = require('./utils/dataStore');

const normalizeEmail = (email) => (typeof email === 'string' ? email.trim().toLowerCase() : '');

exports.handler = async (event, context) => {
  // Only allow POST method
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  try {
    const body = JSON.parse(event.body);
    const email = normalizeEmail(body.email);

    if (!email) {
      return { statusCode: 400, body: JSON.stringify({ message: 'Email is required' }) };
    }

    // Find user
    let foundUser = null;
    for (const [userId, user] of users) {
      if (user.email === email) {
        foundUser = user;
        break;
      }
    }

    if (foundUser) {
      // Generate reset token
      foundUser.resetToken = uuidv4();
      foundUser.resetIssuedAt = new Date().toISOString();
      
      // For demo: Log reset link to console
      const resetLink = `https://your-site.netlify.app/reset-password?token=${foundUser.resetToken}&email=${encodeURIComponent(foundUser.email)}`;
      console.log('\n=== PASSWORD RESET LINK ===');
      console.log(resetLink);
      console.log('========================\n');
    }

    // Always return success to prevent email enumeration
    return {
      statusCode: 200,
      body: JSON.stringify({ message: 'If this account exists, a reset link has been sent to your email.' })
    };
  } catch (error) {
    console.error('Forgot password error:', error);
    return { statusCode: 500, body: JSON.stringify({ message: 'Server error' }) };
  }
};
