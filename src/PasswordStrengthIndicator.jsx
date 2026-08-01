import React from 'react';
import './index.css';

const PasswordStrengthIndicator = ({ password }) => {
  const getStrength = (pwd) => {
    let score = 0;
    if (!pwd) return { label: '', score: 0, color: '#e9ecef' };
    
    if (pwd.length >= 6) score++;
    if (pwd.length >= 8) score++;
    if (/[A-Z]/.test(pwd)) score++;
    if (/[0-9]/.test(pwd)) score++;
    if (/[^A-Za-z0-9]/.test(pwd)) score++;
    
    if (score <= 2) return { label: 'Weak', score: 1, color: '#dc3545' };
    if (score <= 3) return { label: 'Medium', score: 2, color: '#fd7e14' };
    if (score <= 4) return { label: 'Strong', score: 3, color: '#198754' };
    return { label: 'Very Strong', score: 4, color: '#0d6efd' };
  };

  const strength = getStrength(password);
  
  const getBarWidth = () => {
    if (strength.score === 0) return '0%';
    if (strength.score === 1) return '25%';
    if (strength.score === 2) return '50%';
    if (strength.score === 3) return '75%';
    return '100%';
  };

  const requirements = [
    { label: 'At least 6 characters', met: password?.length >= 6 },
    { label: 'At least 8 characters', met: password?.length >= 8 },
    { label: 'Uppercase letter (A-Z)', met: /[A-Z]/.test(password) },
    { label: 'Number (0-9)', met: /[0-9]/.test(password) },
    { label: 'Special character (!@#$...)', met: /[^A-Za-z0-9]/.test(password) },
  ];

  return (
    <div className="password-strength-wrapper">
      <div className="password-strength-bar-bg">
        <div 
          className="password-strength-bar"
          style={{
            width: getBarWidth(),
            backgroundColor: strength.color
          }}
        ></div>
      </div>
      {password && (
        <div className="password-strength-header">
          <small className="password-strength-text" style={{ color: strength.color }}>
            {strength.label}
          </small>
        </div>
      )}
      {password && (
        <ul className="password-requirements">
          {requirements.map((req, index) => (
            <li key={index} className={req.met ? 'requirement-met' : 'requirement-unmet'}>
              <span className="requirement-icon">{req.met ? '✓' : '○'}</span>
              {req.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default PasswordStrengthIndicator;
