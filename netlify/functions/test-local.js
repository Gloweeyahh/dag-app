/**
 * Local test script for Netlify Functions
 * Run with: node netlify/functions/test-local.js
 */

const axios = require('axios');

const API_BASE = 'http://localhost:9999/.netlify/functions';

async function testSignup() {
  console.log('\n=== Testing Signup ===');
  try {
    const response = await axios.post(`${API_BASE}/signup`, {
      email: `test-${Date.now()}@example.com`,
      password: 'testpassword123'
    });
    console.log('✅ Signup successful:', response.data);
    return true;
  } catch (error) {
    console.error('❌ Signup failed:', error.response?.data || error.message);
    return false;
  }
}

async function testLogin() {
  console.log('\n=== Testing Login ===');
  try {
    const response = await axios.post(`${API_BASE}/login`, {
      email: 'glowemeka@gmail.com',
      password: 'password123'
    });
    console.log('✅ Login successful:', response.data);
    return response.data.token;
  } catch (error) {
    console.error('❌ Login failed:', error.response?.data || error.message);
    return null;
  }
}

async function testVerifyToken(token) {
  console.log('\n=== Testing Verify Token ===');
  try {
    const response = await axios.post(
      `${API_BASE}/verify-token`,
      {},
      { headers: { Authorization: `Bearer ${token}` } }
    );
    console.log('✅ Token verified:', response.data);
    return true;
  } catch (error) {
    console.error('❌ Token verification failed:', error.response?.data || error.message);
    return false;
  }
}

async function runTests() {
  console.log('🧪 Netlify Functions Local Test');
  console.log('================================');
  
  // Note: This test requires the functions to be running locally
  // Use 'netlify dev' to start local development
  
  const loginSuccess = await testLogin();
  if (loginSuccess) {
    await testVerifyToken(loginSuccess);
  }
  
  await testSignup();
  
  console.log('\n================================');
  console.log('✅ Tests complete! Deploy to Netlify to test production.');
}

runTests().catch(console.error);
