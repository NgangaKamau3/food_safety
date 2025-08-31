import React, { useState } from 'react';
import { useTranslation } from './MultilingualProvider';

const demoListings = [
  { id: 1, name: 'Java House Nairobi', meals: 120, city: 'Nairobi', expiry: '2025-08-31T18:00' },
  { id: 2, name: 'Artcaffe Mombasa', meals: 80, city: 'Mombasa', expiry: '2025-08-31T19:00' }
];

export function NGOPortal() {
  const { t } = useTranslation();
  const [claimed, setClaimed] = useState([]);

  function claimListing(id) {
    setClaimed([...claimed, id]);
  }

  return (
    <div>
      <h2>{t('NGO Portal')}</h2>
      <ul>
        {demoListings.map(listing => (
          <li key={listing.id}>
            {listing.name} - {listing.meals} {t('meals')} ({listing.city})
            {claimed.includes(listing.id) ? (
              <span> {t('Claimed')}</span>
            ) : (
              <button onClick={() => claimListing(listing.id)}>{t('Claim')}</button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
