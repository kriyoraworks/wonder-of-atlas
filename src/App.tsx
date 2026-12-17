import { useCallback, useEffect, useState } from 'react';
import { CountryDetailView } from './components/CountryDetailView';
import { HomeView } from './components/HomeView';
import { COUNTRY_MAP, CountryId } from './data/countries';

function parseHashToCountry(): CountryId | null {
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  if (raw && raw in COUNTRY_MAP) {
    return raw as CountryId;
  }
  return null;
}

export default function App() {
  const [activeCountryId, setActiveCountryId] = useState<CountryId | null>(() =>
    parseHashToCountry()
  );

  useEffect(() => {
    const onHashChange = () => {
      setActiveCountryId(parseHashToCountry());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleSelectCountry = useCallback((id: CountryId) => {
    setActiveCountryId(id);
    window.location.hash = `#/${id}`;
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleBackToAtlas = useCallback(() => {
    setActiveCountryId(null);
    window.location.hash = '#/';
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  if (!activeCountryId) {
    return <HomeView onSelectCountry={handleSelectCountry} />;
  }

  const activeCountry = COUNTRY_MAP[activeCountryId];

  return (
    <CountryDetailView
      country={activeCountry}
      onBackToAtlas={handleBackToAtlas}
      onSelectCountry={handleSelectCountry}
    />
  );
}
