import './Landing.css';

function Landing({ onGoToLogin, onGoToSignup }) {
  return (
    <div className="landing-screen">
      <div className="landing-card">
        <div className="landing-logo">
          <span className="logo-bracket">[</span>
          <span className="logo-midnight">midnight</span>
          <span className="logo-underscore">_</span>
          <span className="logo-club">club</span>
          <span className="logo-bracket">]</span>
        </div>
        <p className="landing-tagline">For the ones who keep it running.</p>

        <div className="landing-actions">
          <button className="btn-primary landing-btn" onClick={onGoToLogin}>
            Log In
          </button>
          <button className="btn-secondary landing-btn" onClick={onGoToSignup}>
            Create Account
          </button>
        </div>
      </div>
    </div>
  );
}

export default Landing;