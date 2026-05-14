const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { getUsers, JWT_SECRET } = require('./utils/dataStore');
const { sendLoginAdminEmail } = require('./utils/email');

const normalizeEmail = (email) => (typeof email === 'string' ? email.trim().toLowerCase() : '');

exports.handler = async (event, context) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  try {
    const body = JSON.parse(event.body);
    const email = normalizeEmail(body.email);
    const { password } = body;

    if (!email || !password) {
      return { statusCode: 400, body: JSON.stringify({ message: 'Email and password are required' }) };
    }

    const users = getUsers();
    const foundUser = users.find((user) => user.email === email);
    if (!foundUser) {
      return { statusCode: 400, body: JSON.stringify({ message: 'Invalid credentials' }) };
    }

    const validPassword = await bcrypt.compare(password, foundUser.password);
    if (!validPassword) {
      return { statusCode: 400, body: JSON.stringify({ message: 'Invalid credentials' }) };
    }

    const token = jwt.sign({ id: foundUser.id, email: foundUser.email }, JWT_SECRET, { expiresIn: '24h' });
    const clientIp = event.headers['x-forwarded-for'] || event.headers['client-ip'] || 'Unknown';
    sendLoginAdminEmail(foundUser, clientIp);

    return {
      statusCode: 200,
      body: JSON.stringify({
        token,
        user: {
          id: foundUser.id,
          email: foundUser.email,
          firstName: foundUser.firstName || '',
          lastName: foundUser.lastName || ''
        }
      })
    };
  } catch (error) {
    console.error('Login error:', error);
    return { statusCode: 500, body: JSON.stringify({ message: 'Server error' }) };
  }
};
