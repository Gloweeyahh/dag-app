const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');
const { addUser, getUsers } = require('./utils/dataStore');
const { sendSignupAdminEmail, sendSignupConfirmationEmail } = require('./utils/email');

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
    const existingUser = users.find((user) => user.email === email);
    if (existingUser) {
      return { statusCode: 400, body: JSON.stringify({ message: 'User already exists' }) };
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const userId = uuidv4();
    const user = {
      id: userId,
      email,
      password: hashedPassword,
      createdAt: new Date().toISOString()
    };

    addUser(user);

    sendSignupAdminEmail(user);
    sendSignupConfirmationEmail(user);

    return {
      statusCode: 201,
      body: JSON.stringify({ message: 'User created successfully' })
    };
  } catch (error) {
    console.error('Signup error:', error);
    return { statusCode: 500, body: JSON.stringify({ message: `Server error: ${error.message}` }) };
  }
};
