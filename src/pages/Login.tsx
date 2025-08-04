import React from 'react';
import { LoginForm } from '../features/auth';

const Login: React.FC = () => {
  return (
    <div style={{ minHeight: '100vh', alignItems: 'center', justifyContent: 'center', background: '#f7f7f7' }}>
      <LoginForm />
    </div>
  );
};

export default Login; 