  import { useState } from 'react';
import './App.css';

function App() {
  const [formData, setFormData] = useState({ email: '', password: '', remember: false });
  const [message, setMessage] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userEmail, setUserEmail] = useState('');

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const email = formData.email.trim();

    if (!email || !formData.password) {
      setMessage('Please enter both email and password to continue.');
      return;
    }

    setIsAuthenticated(true);
    setUserEmail(email);
    setMessage('');
    setFormData({ email: '', password: '', remember: formData.remember });
  };

  const handleSocialLogin = (provider) => {
    setMessage(`Redirecting to ${provider}...`);
  };

  const handleSignOut = () => {
    setIsAuthenticated(false);
    setUserEmail('');
    setMessage('You have signed out successfully. Please log in again to access the dashboard.');
  };

  const Dashboard = () => (
    <div className="dashboard-shell">
      <header className="dashboard-header">
        <div>
          <p className="eyebrow">Training Centre Dashboard</p>
          <h1>Welcome back, {userEmail || 'student'}</h1>
          <p>Track your IT job training progress, upcoming workshops, and campus placement tasks.</p>
        </div>
        <button className="signout-button" onClick={handleSignOut}>
          Sign out
        </button>
      </header>

      <section className="dashboard-grid">
        <article className="dashboard-card card-summary">
          <h2>Current cohort</h2>
          <p>Full-stack web development, cloud, and cybersecurity training batches are active now.</p>
          <div className="stat-row">
            <div>
              <strong>12</strong>
              <span>Open internships</span>
            </div>
            <div>
              <strong>4</strong>
              <span>Live workshops</span>
            </div>
          </div>
        </article>

        <article className="dashboard-card card-status">
          <h2>Placement status</h2>
          <ul>
            <li>Resume review: complete</li>
            <li>Mock interviews: scheduled</li>
            <li>Company referrals: 3 pending</li>
          </ul>
        </article>

        <article className="dashboard-card card-topics">
          <h2>Focus topics</h2>
          <div className="topic-pill">React & Redux</div>
          <div className="topic-pill">DevOps fundamentals</div>
          <div className="topic-pill">Cloud architecture</div>
          <div className="topic-pill">Professional soft skills</div>
        </article>

        <article className="dashboard-card card-tasks">
          <h2>Today&apos;s tasks</h2>
          <ol>
            <li>Submit training assessment</li>
            <li>Join client-ready skills session</li>
            <li>Review job centre bulletin</li>
          </ol>
        </article>
      </section>
    </div>
  );

  if (isAuthenticated) {
    return (
      <div className="app-shell">
        <div className="backdrop-glow" />
        <Dashboard />
      </div>
    );
  }

  return (
    <div className="app-shell">
      <div className="backdrop-glow" />
      <div className="content-grid">
        <aside className="hero-panel glass-panel">
          <div className="hero-badge">College Internship IT Job Centre</div>
          <h1>IT internship job centre login.</h1>
          <p>
            Access campus internship opportunities, mentor-led placements, and secure career services
            through a premium IT job centre portal.
          </p>

          <div className="illustration-card" aria-hidden="true">
            <div className="illustration-chart">
              <span className="chart-dot dot-a" />
              <span className="chart-dot dot-b" />
              <span className="chart-dot dot-c" />
              <span className="chart-dot dot-d" />
              <div className="chart-line" />
            </div>
            <div className="illustration-panel">
              <div className="panel-header">
                <span />
                <span />
                <span />
              </div>
              <div className="panel-content">
                <div className="metric-card card-1">
                  <strong>98.7%</strong>
                  <small>Uptime assurance</small>
                </div>
                <div className="metric-card card-2">
                  <strong>24ms</strong>
                  <small>Average auth latency</small>
                </div>
              </div>
            </div>
          </div>

          <div className="hero-pill-list">
            <span>Single sign-on</span>
            <span>Adaptive trust</span>
            <span>Identity analytics</span>
          </div>
        </aside>

        <main className="auth-card glass-panel">
          <div className="auth-header">
            <div>
              <p className="eyebrow">Campus login</p>
              <h2>Sign in to your internship dashboard</h2>
            </div>
            <div className="badge-light">Job Centre</div>
          </div>

          <div className="social-row">
            <button type="button" className="social-button google" onClick={() => handleSocialLogin('Google')}>
              <span className="social-icon">G</span>
              Continue with Google
            </button>
            <button type="button" className="social-button microsoft" onClick={() => handleSocialLogin('Microsoft')}>
              <span className="social-icon">M</span>
              Continue with Microsoft
            </button>
          </div>

          <div className="divider">
            <span />
            <small>Or sign in with email</small>
            <span />
          </div>

          {message && <div className="alert-banner">{message}</div>}

          <form className="login-form" onSubmit={handleSubmit}>
            <label className="input-group">
              <span>Email address</span>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="student.college.edu"
                required
              />
            </label>

            <label className="input-group">
              <span>Password</span>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                required
              />
            </label>

            <div className="form-actions">
              <label className="remember">
                <input
                  type="checkbox"
                  name="remember"
                  checked={formData.remember}
                  onChange={handleChange}
                />
                Remember this device
              </label>
              <button type="button" className="forgot-link">Forgot password?</button>
            </div>

            <button type="submit" className="submit-button">
              Sign in securely
            </button>
          </form>

          <div className="support-note">
            New to the job centre? <button type="button" className="request-access">Request access</button> or contact career services.
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
