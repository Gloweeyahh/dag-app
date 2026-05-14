const jwt = require('jsonwebtoken');
const { users, JWT_SECRET } = require('./utils/dataStore');

exports.handler = async (event, context) => {
  // Only allow GET method (matches frontend axios.get call)
  if (event.httpMethod !== 'GET') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  try {
    const authHeader = event.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
      return { statusCode: 401, body: JSON.stringify({ message: 'No token provided' }) };
    }

    const decoded = jwt.verify(token, JWT_SECRET);
    
    // Find user from our data store
    const user = users.get(decoded.id);
    if (!user) {
      return { statusCode: 403, body: JSON.stringify({ message: 'Invalid token' }) };
    }

    return {
      statusCode: 200,
      body: JSON.stringify({ valid: true, user: { id: user.id, email: user.email } })
    };
  } catch (error) {
    return { statusCode: 403, body: JSON.stringify({ message: 'Invalid token' }) };
  }
};
