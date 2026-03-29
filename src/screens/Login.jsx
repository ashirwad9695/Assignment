import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Input from '../components/Input';

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (email && password) {
      navigate('/profile');
    }
  };

  const isFormValid = email.trim() !== '' && password.trim() !== '';

  return (
    <div className="screen-container">
      <h1 style={{ fontSize: '32px', marginBottom: '16px' }}>Signin to your<br/>PopX account</h1>
      <p className="subtitle" style={{ maxWidth: '280px', marginBottom: '40px', fontSize: '16px' }}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit,
      </p>

      <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
        <Input 
          label="Email Address"
          placeholder="Enter email address"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <Input 
          label="Password"
          placeholder="Enter password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        
        <button 
          type="submit" 
          className={`btn ${isFormValid ? 'btn-primary' : 'btn-disabled'}`}
          disabled={!isFormValid}
          style={{ marginTop: '10px' }}
        >
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;
