const jwt = require('jsonwebtoken');
const { users, JWT_SECRET } = require('./utils/dataStore');
const { sendUserDetailsAdminEmail } = require('./utils/email');

// Helper to get user from token
const getUserFromAuth = (authHeader) => {
  if (!authHeader) return null;
  
  const token = authHeader.split(' ')[1];
  if (!token) return null;
  
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (error) {
    return null;
  }
};

exports.handler = async (event, context) => {
  // Only allow POST method
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  try {
    const authHeader = event.headers['authorization'];
    const user = getUserFromAuth(authHeader);
    
    if (!user) {
      return { statusCode: 401, body: JSON.stringify({ message: 'Unauthorized' }) };
    }

    const body = JSON.parse(event.body);
    
    // Find and update user
    const foundUser = users.get(user.id);
    if (!foundUser) {
      return { statusCode: 404, body: JSON.stringify({ message: 'User not found' }) };
    }

    // Update user fields
    const fieldsToUpdate = ['firstName', 'lastName', 'phone', 'businessName', 'address'];
    fieldsToUpdate.forEach(field => {
      if (body[field] !== undefined) {
        foundUser[field] = body[field];
      }
    });

    // Send user details update notification
    sendUserDetailsAdminEmail(foundUser);

    return {
      statusCode: 200,
      body: JSON.stringify({
        message: 'User details saved',
        user: {
          id: foundUser.id,
          email: foundUser.email,
          firstName: foundUser.firstName || '',
          lastName: foundUser.lastName || '',
          phone: foundUser.phone || '',
          businessName: foundUser.businessName || '',
          address: foundUser.address || ''
        }
      })
    };
  } catch (error) {
    console.error('Save user error:', error);
    return { statusCode: 500, body: JSON.stringify({ message: 'Server error' }) };
  }
};
