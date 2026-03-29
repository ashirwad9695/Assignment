import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Input from '../components/Input';

const Signup = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    password: '',
    company: '',
    agency: 'yes'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSignup = (e) => {
    e.preventDefault();
    navigate('/profile');
  };

  return (
    <div className="screen-container">
      <h1 style={{ fontSize: '32px', marginBottom: '30px' }}>Create your<br/>PopX account</h1>

      <form onSubmit={handleSignup} style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
        <Input 
          label="Full Name" required
          name="fullName"
          placeholder="Marry Doe"
          value={formData.fullName}
          onChange={handleChange}
        />
        <Input 
          label="Phone number" required
          name="phone"
          placeholder="Marry Doe"
          value={formData.phone}
          onChange={handleChange}
        />
        <Input 
          label="Email address" required
          name="email"
          type="email"
          placeholder="Marry Doe"
          value={formData.email}
          onChange={handleChange}
        />
        <Input 
          label="Password" required
          name="password"
          type="password"
          placeholder="Marry Doe"
          value={formData.password}
          onChange={handleChange}
        />
        <Input 
          label="Company name"
          name="company"
          placeholder="Marry Doe"
          value={formData.company}
          onChange={handleChange}
        />

        <div className="radio-group-container">
          <div className="radio-group-label">Are you an Agency?<span style={{color: 'red'}}>*</span></div>
          <div className="radio-options">
            <label className="radio-option">
              <input 
                type="radio" 
                name="agency" 
                value="yes"
                checked={formData.agency === 'yes'}
                onChange={handleChange}
              />
              <span className="radio-text">Yes</span>
            </label>
            <label className="radio-option">
              <input 
                type="radio" 
                name="agency" 
                value="no"
                checked={formData.agency === 'no'}
                onChange={handleChange}
              />
              <span className="radio-text">No</span>
            </label>
          </div>
        </div>
        
        <div style={{ marginTop: 'auto', paddingBottom: '20px' }}>
          <button 
            type="submit" 
            className="btn btn-primary"
          >
            Create Account
          </button>
        </div>
      </form>
    </div>
  );
};

export default Signup;
