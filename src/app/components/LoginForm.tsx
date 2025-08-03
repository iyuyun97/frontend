'use client';
import React, { useState } from 'react';

interface LoginFormProps {
  setToken: (token: string) => void;
  setLoggedIn: (status: boolean) => void;
}

const LoginForm: React.FC<LoginFormProps> = ({ setToken, setLoggedIn }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    const res = await fetch('http://localhost:8000/api/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ username, password }),
    });

    if (res.ok) {
      const data = await res.json();
      setToken(data.access_token);
      setLoggedIn(true);
      alert('Login successful!');
    } else {
      alert('Login failed! Please check your credentials.');
    }
  };

  return (
    <div className="border p-4 rounded space-y-2 bg-gray-100">
      <h2 className="text-lg font-semibold">Login</h2>
      <input
        type="text"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="Username"
        className="border p-2 w-full rounded"
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Password"
        className="border p-2 w-full rounded"
      />
      <button
        onClick={handleLogin}
        className="px-4 py-2 bg-blue-600 text-white rounded w-full"
      >
        Login
      </button>
    </div>
  );
};

export default LoginForm;
