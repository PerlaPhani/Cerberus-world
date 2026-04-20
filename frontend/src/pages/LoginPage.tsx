import { useState, type FormEvent } from 'react';
import { Navigate } from 'react-router-dom';

const KEYCLOAK_TOKEN_URL =
  'http://localhost:8080/auth/realms/cerberus-realm/protocol/openid-connect/token';
const CLIENT_ID = 'dashboard-client';

interface LoginPageProps {
  authenticated: boolean;
  onLogin: (username: string) => void;
}

function LoginPage({ authenticated, onLogin }: LoginPageProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  if (authenticated) {
    return <Navigate to="/cerberus-apps" replace />;
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const body = new URLSearchParams({
        grant_type: 'password',
        client_id: CLIENT_ID,
        username,
        password,
      });

      const response = await fetch(KEYCLOAK_TOKEN_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body,
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        const msg =
          data.error_description ?? data.error ?? 'Invalid credentials';
        setError(msg);
        return;
      }

      onLogin(username);
    } catch {
      setError('Unable to reach the identity provider. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-brand">
          <span className="login-brand-icon">🐾</span>
          <h1 className="app-title">Cerberus World</h1>
        </div>
        <p className="login-subtitle">Sign in to access your applications.</p>

        <form onSubmit={handleSubmit} noValidate data-testid="login-form">
          <div className="form-group">
            <label className="form-label" htmlFor="username">
              Username
            </label>
            <input
              id="username"
              type="text"
              className="form-input"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
              required
              disabled={loading}
              data-testid="login-username"
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              type="password"
              className="form-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              required
              disabled={loading}
              data-testid="login-password"
            />
          </div>

          {error && <p className="form-error" data-testid="login-error">{error}</p>}

          <button
            type="submit"
            className="govuk-button login-submit"
            disabled={loading}
            data-testid="login-submit"
          >
            {loading ? 'Signing in…' : 'Sign in'}
          </button>
        </form>

        <p className="login-sso-hint">
          Secured by <strong>Keycloak</strong> — Single Sign-On
        </p>
      </div>
    </div>
  );
}

export default LoginPage;
