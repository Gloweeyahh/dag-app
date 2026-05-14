const jwt = require('jsonwebtoken');
const { users, payments, JWT_SECRET } = require('./utils/dataStore');
const { sendPaymentCreatedAdminEmail } = require('./utils/email');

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
  // Only allow GET method
  if (event.httpMethod !== 'GET') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  try {
    const authHeader = event.headers['authorization'];
    const user = getUserFromAuth(authHeader);
    
    if (!user) {
      return { statusCode: 401, body: JSON.stringify({ message: 'Unauthorized' }) };
    }

    // Get userId from path parameter
    const pathParts = event.path.split('/');
    const userId = pathParts[pathParts.length - 1];

    // Verify user owns this payment
    if (user.id !== userId) {
      return { statusCode: 403, body: JSON.stringify({ message: 'Unauthorized' }) };
    }

    // Get bundle from query params
    const params = new URLSearchParams(event.queryStringParameters);
    const bundle = params.get('bundle') || 'Complete Digital Asset LLC (Renewal Included)';

    // Mock wallet data
    const wallet = {
      address: 'rExampleWalletAddress123456789',
      amount: '2200',
      tag: '123456789'
    };

    // Store payment
    payments.set(userId, { status: 'pending', createdAt: new Date().toISOString() });

    // Get user info for email
    const userInfo = users.get(userId);
    
    // Send payment created notification
    if (userInfo) {
      sendPaymentCreatedAdminEmail(userInfo, wallet, bundle);
    }

    return {
      statusCode: 200,
      body: JSON.stringify(wallet)
    };
  } catch (error) {
    console.error('Create payment error:', error);
    return { statusCode: 500, body: JSON.stringify({ message: 'Server error' }) };
  }
};
