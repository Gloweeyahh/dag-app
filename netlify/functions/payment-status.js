const jwt = require('jsonwebtoken');
const { users, payments, JWT_SECRET } = require('./utils/dataStore');
const { sendPaymentConfirmedAdminEmail } = require('./utils/email');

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

    // Get payment
    const payment = payments.get(userId);
    if (!payment) {
      return { statusCode: 404, body: JSON.stringify({ message: 'Payment not found' }) };
    }

    // Simulate payment confirmation after 10 seconds
    const elapsed = Date.now() - new Date(payment.createdAt).getTime();
    let currentStatus = payment.status;
    
    if (elapsed > 10000 && payment.status !== 'confirmed') {
      payment.status = 'confirmed';
      currentStatus = 'confirmed';
      
      // Send payment confirmation notification
      const userInfo = users.get(userId);
      if (userInfo) {
        sendPaymentConfirmedAdminEmail(userInfo);
      }
    }

    return {
      statusCode: 200,
      body: JSON.stringify({ status: currentStatus })
    };
  } catch (error) {
    console.error('Payment status error:', error);
    return { statusCode: 500, body: JSON.stringify({ message: 'Server error' }) };
  }
};
