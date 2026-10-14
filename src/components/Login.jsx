import { useState } from 'react';
import './Login.css';

function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    const staff = JSON.parse(localStorage.getItem('midnightos-staff') || '[]');
    const match = staff.find(
      (person) => person.email === email && person.pin === password
    );

    if (!match) {
      setError('Incorrect email or password.');
      return;
    }

    if (match.accessRole === 'pending') {
      setError('Almost there. Someone from HR needs to approve your account first.');
      return;
    }

    setError('');
    onLogin(match);
  }

  return (
    <div className="auth-split">
      <div className="auth-visual">
        <div className="auth-visual-glow"></div>
        <div className="auth-visual-mark">
          <span className="logo-bracket">[</span>
          <span className="logo-midnight">midnight</span>
          <span className="logo-underscore">_</span>
          <span className="logo-club">club</span>
          <span className="logo-bracket">]</span>
        </div>
        <p className="auth-visual-tagline">For the ones who keep it running.</p>
      </div>

      <div className="auth-form-side">
        <form className="auth-form" onSubmit={handleSubmit}>
          <p className="login-subtitle">Log in to your account</p>

          <label className="login-field-label">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="signup-input"
            autoFocus
          />

          <label className="login-field-label">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="signup-input"
          />

          {error && <p className="login-error">{error}</p>}

          <button type="submit" className="btn-primary login-submit">
            Log In
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;