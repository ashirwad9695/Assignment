import React from 'react';

const Input = ({ label, required, name, type = 'text', placeholder, value, onChange }) => {
  return (
    <div className="input-group">
      <label className="input-label">
        {label}{required && <span>*</span>}
      </label>
      <input
        type={type}
        name={name}
        className="input-field"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />
    </div>
  );
};

export default Input;
