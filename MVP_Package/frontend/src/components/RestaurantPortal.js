import React, { useState } from 'react';
import { useTranslation } from './MultilingualProvider';

export function RestaurantPortal() {
  const { t } = useTranslation();
  const [listing, setListing] = useState({ name: '', meals: '', expiry: '', city: '' });
  const [message, setMessage] = useState('');

  function handleChange(e) {
    setListing({ ...listing, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    // Simulate API call
    setMessage(t('Listing submitted!'));
  }

  return (
    <div>
      <h2>{t('Restaurant Portal')}</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder={t('Restaurant Name')} value={listing.name} onChange={handleChange} />
        <input name="meals" placeholder={t('Meals Available')} value={listing.meals} onChange={handleChange} />
        <input name="expiry" placeholder={t('Expiry Time')} value={listing.expiry} onChange={handleChange} />
        <input name="city" placeholder={t('City')} value={listing.city} onChange={handleChange} />
        <button type="submit">{t('Submit Listing')}</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
}
