import { useNavigate, useSearchParams } from 'react-router-dom';

const LABEL_MAP: Record<string, string> = {
  mode: 'Mode',
  departureDate: 'Departure Date',
  firstName: 'First Name',
  surname: 'Surname',
  voyageCode: 'Voyage Code',
  bookingReference: 'Booking Reference',
  passportNumber: 'Passport Number',
  departurePort: 'Departure Port',
  arrivalPort: 'Arrival Port',
};

function MHSSearchResultsPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const criteria = Object.entries(LABEL_MAP)
    .map(([key, label]) => ({ key, label, value: searchParams.get(key) }))
    .filter((c) => c.value);

  return (
    <div className="mhs-page" data-testid="mhs-results-page">
      <header className="mhs-header">
        <button
          type="button"
          className="mhs-back-link"
          onClick={() => navigate('/search')}
          data-testid="results-back-link"
        >
          ← Back to search
        </button>
        <h1 className="mhs-title" data-testid="results-title">Cerberus MHS</h1>
        <p className="mhs-subtitle" data-testid="results-subtitle">Search Results</p>
      </header>

      <main className="mhs-main">
        {criteria.length > 0 && (
          <div className="results-criteria" data-testid="results-criteria">
            <h2 className="results-criteria-heading">Search criteria</h2>
            <dl className="criteria-list">
              {criteria.map(({ key, label, value }) => (
                <div key={key} className="criteria-item" data-testid={`criteria-${key}`}>
                  <dt className="criteria-label">{label}</dt>
                  <dd className="criteria-value">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}

        <div className="results-table-wrapper">
          <h2 className="results-heading">Results</h2>
          <table className="results-table" data-testid="results-table">
            <thead>
              <tr>
                <th>Last Name</th>
                <th>First Name</th>
                <th>Voyage Code</th>
                <th>Booking Ref</th>
                <th>Departure Port</th>
                <th>Arrival Port</th>
                <th>Departure Date</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody data-testid="results-tbody">
              <tr className="results-empty-row" data-testid="results-empty">
                <td colSpan={8}>No results found for the given search criteria.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}

export default MHSSearchResultsPage;
