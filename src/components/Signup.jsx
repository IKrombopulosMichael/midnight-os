import { useState } from 'react';
import './Login.css';

function Signup({ onSignupComplete, onBackToLanding }) {
  const [step, setStep] = useState('form'); // form | verify
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [preferredLanguage, setPreferredLanguage] = useState('en');
  const [dob, setDob] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  const [generatedCode, setGeneratedCode] = useState('');
  const [enteredCode, setEnteredCode] = useState('');
  const [codeError, setCodeError] = useState('');

  function handleSubmitDetails(e) {
    e.preventDefault();

    if (
      !firstName.trim() ||
      !lastName.trim() ||
      !dob ||
      !phone.trim() ||
      !email.trim() ||
      !password
    ) {
      setError('Please fill in all fields.');
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords don't match.");
      return;
    }

    const code = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedCode(code);
    setError('');
    setStep('verify');
  }

  function handleVerify(e) {
    e.preventDefault();
    if (enteredCode !== generatedCode) {
      setCodeError('Incorrect code. Please try again.');
      return;
    }

    const staff = JSON.parse(localStorage.getItem('midnightos-staff') || '[]');
    const newPerson = {
      id: Date.now(),
      name: `${firstName.trim()} ${lastName.trim()}`,
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      preferredLanguage,
      dob,
      phone: phone.trim(),
      email: email.trim(),
      jobTitle: '',
      startDate: '',
      accessRole: 'pending',
      pin: password,
    };
    localStorage.setItem('midnightos-staff', JSON.stringify([...staff, newPerson]));

    onSignupComplete();
  }

  if (step === 'verify') {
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
        </div>

        <div className="auth-form-side">
          <form className="auth-form" onSubmit={handleVerify}>
            <p className="login-subtitle">Enter the verification code</p>
            <p className="login-subtitle" style={{ opacity: 0.5, marginTop: -10 }}>
              (Testing mode — your code is {generatedCode})
            </p>

            <input
              type="text"
              value={enteredCode}
              onChange={(e) => setEnteredCode(e.target.value)}
              className="login-pin-input"
              autoFocus
            />

            {codeError && <p className="login-error">{codeError}</p>}

            <button type="submit" className="btn-primary login-submit">
              Verify & Create Account
            </button>
          </form>
        </div>
      </div>
    );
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
      </div>

      <div className="auth-form-side">
        <form className="auth-form" onSubmit={handleSubmitDetails}>
          <p className="login-subtitle">Create your account</p>

          <div className="signup-row">
            <input
              type="text"
              placeholder="First name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              className="signup-input"
              autoFocus
            />
            <input
              type="text"
              placeholder="Last name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              className="signup-input"
            />
          </div>

          <label className="login-field-label">Preferred Language</label>
          <select
            value={preferredLanguage}
            onChange={(e) => setPreferredLanguage(e.target.value)}
            className="signup-input"
          >
            <option value="en">English</option>
            <option value="fr">French</option>
            <option value="ar">Arabic</option>
          </select>

          <label className="login-field-label">Date of Birth</label>
          <input
            type="date"
            value={dob}
            onChange={(e) => setDob(e.target.value)}
            className="signup-input"
          />

          <input
            type="tel"
            placeholder="Phone number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="signup-input"
            style={{ marginTop: 12 }}
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="signup-input"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="signup-input"
          />
          <input
            type="password"
            placeholder="Confirm password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="signup-input"
          />

          {error && <p className="login-error">{error}</p>}

          <button type="submit" className="btn-primary login-submit">
            Continue
          </button>

          <button type="button" className="signup-back" onClick={onBackToLanding}>
            Back
          </button>
        </form>
      </div>
    </div>
  );
}

export default Signup;