import { useNavigate } from 'react-router-dom';

interface AppCard {
  id: string;
  name: string;
  description: string;
  route?: string;
  url?: string;
}

const APPS: AppCard[] = [
  {
    id: 'mhs',
    name: 'Cerberus MHS',
    description: 'Maritime Holding System — passenger and voyage search.',
    route: '/search',
  },
  {
    id: 'roro',
    name: 'Cerberus Voyage',
    description: 'Voyage planning and roll-on / roll-off processing portal.',
    url: 'http://localhost:3003',
  },
  {
    id: 'pnr',
    name: 'PNR Delete',
    description: 'Passenger Name Record deletion and management tool.',
    url: 'http://localhost:3004',
  },
];

interface CerberusAppsPageProps {
  username: string;
  onLogout: () => void;
}

function CerberusAppsPage({ username, onLogout }: CerberusAppsPageProps) {
  const navigate = useNavigate();

  const handleOpen = (app: AppCard) => {
    if (app.route) {
      navigate(app.route);
    } else if (app.url) {
      window.open(app.url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="apps-page" data-testid="apps-page">
      <header className="apps-header" data-testid="apps-header">
        <div className="apps-header-brand">
          <span className="apps-header-icon">🐾</span>
          <h1 className="apps-header-title" data-testid="apps-title">Cerberus World</h1>
        </div>
        <div className="apps-header-actions">
          {username && <span className="apps-header-user" data-testid="apps-username">👤 {username}</span>}
          <button
            type="button"
            className="govuk-button govuk-button--inverse"
            onClick={onLogout}
            data-testid="apps-signout"
          >
            Sign out
          </button>
        </div>
      </header>
      <main className="apps-main">
        <h2 className="apps-heading" data-testid="apps-heading">Your applications</h2>
        <div className="card-grid" data-testid="apps-card-grid">
          {APPS.map((app) => (
            <div key={app.id} className="app-card" data-testid={`app-card-${app.id}`}>
              <h3 className="app-card-title" data-testid={`app-name-${app.id}`}>{app.name}</h3>
              <p className="app-card-description">{app.description}</p>
              <button
                type="button"
                className="govuk-button"
                onClick={() => handleOpen(app)}
                data-testid={`app-open-${app.id}`}
              >
                Open
              </button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default CerberusAppsPage;
