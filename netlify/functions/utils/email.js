/**
 * Email utility for Netlify Functions
 * Uses Resend API for sending emails
 */

const { Resend } = require('resend');

const RESEND_API_KEY = process.env.RESEND_API_KEY || 'your-resend-api-key';
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@example.com';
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

// Signup notification to admin
const sendSignupAdminEmail = (user) => {
  sendEmail({
    to: ADMIN_EMAIL,
    subject: '🔔 New User Signup - DAG System',
    html: `
      <h2>New User Registration</h2>
      <p><strong>Email:</strong> ${user.email}</p>
      <p><strong>User ID:</strong> ${user.id}</p>
      <p><strong>Created:</strong> ${new Date(user.createdAt).toLocaleString()}</p>
    `
  });
};

// Signup confirmation to user
const sendSignupConfirmationEmail = (user) => {
  sendEmail({
    to: user.email,
    subject: '✅ Welcome to Digital Ascension Group!',
    html: `
      <h2>Welcome to DAG!</h2>
      <p>Your account has been successfully created.</p>
      <p><strong>Email:</strong> ${user.email}</p>
      <p>Please complete your profile information to proceed with the onboarding process.</p>
    `
  });
};

// Login notification to admin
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
    `
  });
};

// User details update notification to admin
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
    `
  });
};

// Payment created notification to admin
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
    `
  });
};

// Payment confirmed notification to admin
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
    `
  });
};

// Password reset notification to admin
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
    `
  });
};

module.exports = {
  sendSignupAdminEmail,
  sendSignupConfirmationEmail,
  sendLoginAdminEmail,
  sendUserDetailsAdminEmail,
  sendPaymentCreatedAdminEmail,
  sendPaymentConfirmedAdminEmail,
  sendPasswordResetAdminEmail
};
