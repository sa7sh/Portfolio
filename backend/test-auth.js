const axios = require('axios');

const BASE_URL = 'http://localhost:5000/api';

async function testAuth() {
  console.log('🧪 Testing Authentication System\n');

  try {
    // Test 1: Register Admin User
    console.log('1️⃣  Testing Registration...');
    const registerRes = await axios.post(`${BASE_URL}/auth/register`, {
      name: 'Saish',
      email: 'admin@portfolio.com',
      password: 'admin123456'
    });
    console.log('✓ Registration successful');
    console.log('Token:', registerRes.data.token.substring(0, 20) + '...\n');

    // Test 2: Login
    console.log('2️⃣  Testing Login...');
    const loginRes = await axios.post(`${BASE_URL}/auth/login`, {
      email: 'admin@portfolio.com',
      password: 'admin123456'
    });
    console.log('✓ Login successful');
    console.log('User:', loginRes.data.user);
    console.log('Token:', loginRes.data.token.substring(0, 20) + '...\n');

    const token = loginRes.data.token;

    // Test 3: Access Protected Route
    console.log('3️⃣  Testing Protected Route (/me)...');
    const meRes = await axios.get(`${BASE_URL}/auth/me`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    console.log('✓ Protected route access successful');
    console.log('Current User:', meRes.data.user);

    console.log('\n✅ All authentication tests passed!');
  } catch (error) {
    console.error('❌ Test failed:', error.response?.data || error.message);
  }
}

testAuth();