const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');
const fs = require('fs');
const path = require('path');
const { Resend } = require('resend');

const app = express();
const PORT = process.env.PORT || 3001;

// ============ EMAIL CONFIGURATION (RESEND) ============
const RESEND_API_KEY = process.env.RESEND_API_KEY || 'your-resend-api-key';

// Admin email to receive notifications
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@example.com';

// Sender email (must be verified in Resend)
const SENDER_EMAIL = process.env.SENDER_EMAIL || 'DAG System <onboarding@yourdomain.com>';

// Create Resend client
const resend = new Resend(RESEND_API_KEY);

// Email sending function (non-blocking, logs errors but doesn't fail the request)
const sendEmail = async (options) => {
  try {
    await resend.emails.send({
      from: SENDER_EMAIL,
      to: options.to,
      subject: options.subject,
      html: options.html
    });
    console.log(`[EMAIL] Sent to ${options.to}: ${options.subject}`);
  } catch (error) {
    console.error(`[EMAIL] Failed to send to ${options.to}:`, error.message);
  }
};

// ============ EMAIL TEMPLATES ============

// Signup notification templates
const sendSignupAdminEmail = (user) => {
  sendEmail({
    to: ADMIN_EMAIL,
    subject: '🔔 New User Signup - DAG System',
    html: `
      <h2>New User Registration</h2>
      <p><strong>Email:</strong> ${user.email}</p>
      <p><strong>User ID:</strong> ${user.id}</p>
      <p><strong>Created:</strong> ${new Date(user.createdAt).toLocaleString()}</p>
    `,
    text: `New User Signup - Email: ${user.email}, ID: ${user.id}, Created: ${new Date(user.createdAt).toLocaleString()}`
  });
};

const sendSignupConfirmationEmail = (user) => {
  sendEmail({
    to: user.email,
    subject: '✅ Welcome to Digital Ascension Group!',
    html: `
      <h2>Welcome to DAG!</h2>
      <p>Your account has been successfully created.</p>
      <p><strong>Email:</strong> ${user.email}</p>
      <p>Please complete your profile information to proceed with the onboarding process.</p>
      <p>Login at: <a href="http://localhost:5173/login">http://localhost:5173/login</a></p>
    `,
    text: `Welcome to DAG! Your account has been created with email: ${user.email}. Please complete your profile.`
  });
};

// Login notification template
const sendLoginAdminEmail = (user, ip) => {
  sendEmail({
    to: ADMIN_EMAIL,
    subject: '🔐 User Login - DAG System',
    html: `
      <h2>User Login Notification</h2>
      <p><strong>Email:</strong> ${user.email}</p>
      <p><strong>User ID:</strong> ${user.id}</p>
      <p><strong>Time:</strong> ${new Date().toLocaleString()}</p>
      <p><strong>IP:</strong> ${ip || 'Unknown'}</p>
    `,
    text: `User Login - Email: ${user.email}, ID: ${user.id}, Time: ${new Date().toLocaleString()}`
  });
};

// User details update notification
const sendUserDetailsAdminEmail = (user) => {
  sendEmail({
    to: ADMIN_EMAIL,
    subject: '📝 User Details Updated - DAG System',
    html: `
      <h2>User Details Updated</h2>
      <p><strong>Email:</strong> ${user.email}</p>
      <p><strong>User ID:</strong> ${user.id}</p>
      <p><strong>Updated Fields:</strong></p>
      <ul>
        ${user.firstName ? `<li>First Name: ${user.firstName}</li>` : ''}
        ${user.lastName ? `<li>Last Name: ${user.lastName}</li>` : ''}
        ${user.phone ? `<li>Phone: ${user.phone}</li>` : ''}
        ${user.businessName ? `<li>Business Name: ${user.businessName}</li>` : ''}
        ${user.address ? `<li>Address: ${user.address}</li>` : ''}
      </ul>
      <p><strong>Time:</strong> ${new Date().toLocaleString()}</p>
    `,
    text: `User Details Updated - Email: ${user.email}, First: ${user.firstName}, Last: ${user.lastName}, Phone: ${user.phone}, Business: ${user.businessName}`
  });
};

// Payment created notification
const sendPaymentCreatedAdminEmail = (user, wallet, bundle) => {
  sendEmail({
    to: ADMIN_EMAIL,
    subject: '💰 Payment Initiated - DAG System',
    html: `
      <h2>New Payment Initiated</h2>
      <p><strong>Email:</strong> ${user.email}</p>
      <p><strong>User ID:</strong> ${user.id}</p>
      <p><strong>Bundle:</strong> ${bundle}</p>
      <p><strong>XRP Amount:</strong> ${wallet.amount}</p>
      <p><strong>Wallet Address:</strong> ${wallet.address}</p>
      <p><strong>Destination Tag:</strong> ${wallet.tag}</p>
      <p><strong>Time:</strong> ${new Date().toLocaleString()}</p>
    `,
    text: `Payment Initiated - Email: ${user.email}, Bundle: ${bundle}, Amount: ${wallet.amount} XRP, Address: ${wallet.address}`
  });
};

// Payment confirmed notification
const sendPaymentConfirmedAdminEmail = (user) => {
  sendEmail({
    to: ADMIN_EMAIL,
    subject: '✅ Payment Confirmed - DAG System',
    html: `
      <h2>Payment Confirmed</h2>
      <p><strong>Email:</strong> ${user.email}</p>
      <p><strong>User ID:</strong> ${user.id}</p>
      <p><strong>Status:</strong> PAID</p>
      <p><strong>Time:</strong> ${new Date().toLocaleString()}</p>
    `,
    text: `Payment Confirmed - Email: ${user.email}, Status: PAID`
  });
};

// Password reset notification
const sendPasswordResetAdminEmail = (user) => {
  sendEmail({
    to: ADMIN_EMAIL,
    subject: '🔑 Password Reset - DAG System',
    html: `
      <h2>Password Reset Notification</h2>
      <p><strong>Email:</strong> ${user.email}</p>
      <p><strong>User ID:</strong> ${user.id}</p>
      <p><strong>Action:</strong> Password has been reset</p>
      <p><strong>Time:</strong> ${new Date().toLocaleString()}</p>
    `,
    text: `Password Reset - Email: ${user.email}, User ID: ${user.id}`
  });
};

app.use(cors());
app.use(express.json());

const normalizeEmail = (email) => (typeof email === 'string' ? email.trim().toLowerCase() : '');

app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ message: 'Invalid JSON payload' });
  }
  next(err);
});

const dataDir = path.join(__dirname, 'data');
const usersFile = path.join(dataDir, 'users.json');

if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const loadUsers = () => {
  try {
    if (!fs.existsSync(usersFile)) {
      fs.writeFileSync(usersFile, JSON.stringify([]));
    }
    const raw = fs.readFileSync(usersFile, 'utf8');
    return JSON.parse(raw || '[]');
  } catch (err) {
    console.error('Failed to load users:', err);
    return [];
  }
};

const saveUsers = () => {
  fs.writeFileSync(usersFile, JSON.stringify(users, null, 2));
};

// persisted storage
let users = loadUsers();
let payments = {};

// JWT secret
const JWT_SECRET = 'your-secret-key';

// Middleware to verify token
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) return res.sendStatus(401);

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
};

app.get('/api/verify-token', authenticateToken, (req, res) => {
  res.json({ valid: true, user: req.user });
});

// Signup
app.post('/api/signup', async (req, res) => {
  try {
    const email = normalizeEmail(req.body.email);
    const { password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = {
      id: uuidv4(),
      email,
      password: hashedPassword,
      createdAt: new Date().toISOString()
    };

    users.push(user);
    saveUsers();

    // Send email notifications (non-blocking)
    sendSignupAdminEmail(user);
    sendSignupConfirmationEmail(user);

    res.status(201).json({ message: 'User created successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Login
app.post('/api/login', async (req, res) => {
  try {
    const email = normalizeEmail(req.body.email);
    const { password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    console.log("Backend login attempt - received email:", email);
    console.log("Available users:", users.map(u => u.email));

    const user = users.find(u => u.email === email);
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '24h' });

    const clientIp = req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'Unknown';
    sendLoginAdminEmail(user, clientIp);

    res.json({ token, user: { id: user.id, email: user.email, firstName: user.firstName || '', lastName: user.lastName || '' } });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Forgot password
app.post('/api/forgot-password', async (req, res) => {
  try {
    const email = normalizeEmail(req.body.email);
    const user = users.find(u => u.email === email);

    if (user) {
      user.resetToken = uuidv4();
      user.resetIssuedAt = new Date().toISOString();
      saveUsers();
      
      // For demo: Log reset link to console (free immediate solution)
      const resetLink = `http://localhost:5173/reset-password?token=${user.resetToken}&email=${encodeURIComponent(user.email)}`;
      console.log('\n=== PASSWORD RESET LINK (Copy this URL to reset password) ===');
      console.log(resetLink);
      console.log('===========================================================\n');
    }

res.json({ message: 'If this account exists, a reset link has been sent to your email.' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Reset password
app.post('/api/reset-password', async (req, res) => {
  try {
    const { email, token, newPassword } = req.body;
    const normalizedEmail = normalizeEmail(email);
    
    const user = users.find(u => u.email === normalizedEmail && u.resetToken === token);
    
    if (!user) {
      return res.status(400).json({ message: 'Invalid or expired reset token' });
    }
    
    // Check if token is expired (1 hour)
    const tokenAge = Date.now() - new Date(user.resetIssuedAt).getTime();
    if (tokenAge > 3600000) {
      return res.status(400).json({ message: 'Reset token has expired' });
    }
    
    // Hash new password
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashedPassword;
    
// Clear reset token
    user.resetToken = null;
    user.resetIssuedAt = null;
    
    saveUsers();
    
    // Send password reset notification to admin
    sendPasswordResetAdminEmail(user);
    
    res.json({ message: 'Password reset successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Save user details
app.post('/api/save-user', authenticateToken, (req, res) => {
  try {
    const user = users.find(u => u.id === req.user.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

Object.assign(user, req.body);
    saveUsers();
    
    // Send user details update notification to admin
    sendUserDetailsAdminEmail(user);
    
    return res.status(200).json({ message: 'User details saved', user });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Create payment
app.get('/api/create-payment/:userId', authenticateToken, (req, res) => {
  try {
    const { userId } = req.params;

    if (req.user.id !== userId) {
      return res.status(403).json({ message: 'Unauthorized' });
    }

    // Mock wallet data
    const wallet = {
      address: 'rExampleWalletAddress123456789',
      amount: '2200',
      tag: '123456789'
    };

payments[userId] = { status: 'pending', createdAt: new Date() };

    // Get bundle type from query params or default
    const bundle = req.query.bundle || 'Complete Digital Asset LLC (Renewal Included)';
    
    // Get user info for email
    const userInfo = users.find(u => u.id === userId);
    
    // Send payment created notification to admin
    if (userInfo) {
      sendPaymentCreatedAdminEmail(userInfo, wallet, bundle);
    }

    res.json(wallet);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Payment status
app.get('/api/payment-status/:userId', authenticateToken, (req, res) => {
  try {
    const { userId } = req.params;

    if (req.user.id !== userId) {
      return res.status(403).json({ message: 'Unauthorized' });
    }

    const payment = payments[userId];
    if (!payment) {
      return res.status(404).json({ message: 'Payment not found' });
    }

// Simulate payment confirmation after some time
    const elapsed = Date.now() - payment.createdAt.getTime();
    if (elapsed > 10000) { // 10 seconds for demo
      const wasConfirmed = payment.status !== 'confirmed';
      payment.status = 'confirmed';
      
      // Send payment confirmation notification only on first confirmation
      if (wasConfirmed) {
        const userInfo = users.find(u => u.id === userId);
        if (userInfo) {
          sendPaymentConfirmedAdminEmail(userInfo);
        }
      }
    }

    res.json({ status: payment.status });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
