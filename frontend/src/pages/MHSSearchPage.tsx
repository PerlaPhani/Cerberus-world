import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';

interface SearchForm {
  mode: string;
  departureDate: string;
  firstName: string;
  surname: string;
  voyageCode: string;
  bookingReference: string;
  passportNumber: string;
  departurePort: string;
  arrivalPort: string;
}

const EMPTY_FORM: SearchForm = {
  mode: '',
  departureDate: '',
  firstName: '',
  surname: '',
  voyageCode: '',
  bookingReference: '',
  passportNumber: '',
  departurePort: '',
  arrivalPort: '',
};

const MODE_OPTIONS = ['Inbound', 'Outbound', 'Both'];

function MHSSearchPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState<SearchForm>(EMPTY_FORM);

  const handleChange = (field: keyof SearchForm, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleReset = () => {
    setForm(EMPTY_FORM);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    Object.entries(form).forEach(([k, v]) => {
      if (v) params.set(k, v);
    });
    navigate(`/mhs-searchresults?${params.toString()}`);
  };

  return (
    <div className="mhs-page" data-testid="mhs-search-page">
      <header className="mhs-header">
        <button
          type="button"
          className="mhs-back-link"
          onClick={() => navigate('/cerberus-apps')}
          data-testid="mhs-back-link"
        >
          ← Back to applications
        </button>
        <h1 className="mhs-title" data-testid="mhs-title">Cerberus MHS</h1>
        <p className="mhs-subtitle">Maritime Holding System — Passenger Search</p>
      </header>

      <main className="mhs-main">
        <form onSubmit={handleSubmit} className="search-form" noValidate data-testid="mhs-search-form">
          <div className="search-form-grid">
            <div className="form-group">
              <label className="form-label" htmlFor="mode">Mode</label>
              <select
                id="mode"
                className="form-input form-select"
                value={form.mode}
                onChange={(e) => handleChange('mode', e.target.value)}
                data-testid="search-mode"
              >
                <option value="">-- Select --</option>
                {MODE_OPTIONS.map((o) => (
                  <option key={o} value={o}>{o}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="departureDate">Departure Date</label>
              <input
                id="departureDate"
                type="date"
                className="form-input"
                value={form.departureDate}
                onChange={(e) => handleChange('departureDate', e.target.value)}
                data-testid="search-departure-date"
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="firstName">First Name</label>
              <input
                id="firstName"
                type="text"
                className="form-input"
                value={form.firstName}
                onChange={(e) => handleChange('firstName', e.target.value)}
                placeholder="Enter first name"
                data-testid="search-first-name"
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="surname">Surname</label>
              <input
                id="surname"
                type="text"
                className="form-input"
                value={form.surname}
                onChange={(e) => handleChange('surname', e.target.value)}
                placeholder="Enter surname"
                data-testid="search-surname"
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="voyageCode">Voyage Code</label>
              <input
                id="voyageCode"
                type="text"
                className="form-input"
                value={form.voyageCode}
                onChange={(e) => handleChange('voyageCode', e.target.value)}
                placeholder="e.g. VO-2024-001"
                data-testid="search-voyage-code"
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="bookingReference">Booking Reference</label>
              <input
                id="bookingReference"
                type="text"
                className="form-input"
                value={form.bookingReference}
                onChange={(e) => handleChange('bookingReference', e.target.value)}
                placeholder="e.g. BK-123456"
                data-testid="search-booking-ref"
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="passportNumber">Passport Number</label>
              <input
                id="passportNumber"
                type="text"
                className="form-input"
                value={form.passportNumber}
                onChange={(e) => handleChange('passportNumber', e.target.value)}
                placeholder="Enter passport number"
                data-testid="search-passport"
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="departurePort">Departure Port</label>
              <input
                id="departurePort"
                type="text"
                className="form-input"
                value={form.departurePort}
                onChange={(e) => handleChange('departurePort', e.target.value)}
                placeholder="e.g. Dover"
                data-testid="search-departure-port"
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="arrivalPort">Arrival Port</label>
              <input
                id="arrivalPort"
                type="text"
                className="form-input"
                value={form.arrivalPort}
                onChange={(e) => handleChange('arrivalPort', e.target.value)}
                placeholder="e.g. Calais"
                data-testid="search-arrival-port"
              />
            </div>
          </div>

          <div className="search-form-actions">
            <button
              type="button"
              className="govuk-button govuk-button--secondary"
              onClick={handleReset}
              data-testid="search-reset"
            >
              Reset
            </button>
            <button type="submit" className="govuk-button search-submit" data-testid="search-submit">
              🔍 Search
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}

export default MHSSearchPage;
