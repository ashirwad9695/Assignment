import React from 'react';
import { useNavigate } from 'react-router-dom';

const Welcome = () => {
  const navigate = useNavigate();

  return (
    <div className="screen-container" style={{ justifyContent: 'flex-end', paddingBottom: '40px' }}>
      <h1>Welcome to PopX</h1>
      <p className="subtitle" style={{ marginBottom: '30px', maxWidth: '260px' }}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit,
      </p>
      
      <button 
        className="btn btn-primary"
        onClick={() => navigate('/signup')}
      >
        Create Account
      </button>
      
      <button 
        className="btn btn-secondary"
        onClick={() => navigate('/login')}
      >
        Already Registered? Login
      </button>
    </div>
  );
};

export default Welcome;
