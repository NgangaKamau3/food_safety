import React, { createContext, useContext, useState } from 'react';

const translations = {
  en: {
    'Restaurant Portal': 'Restaurant Portal',
    'NGO Portal': 'NGO Portal',
    'Dashboard': 'Dashboard',
    'Restaurant Name': 'Restaurant Name',
    'Meals Available': 'Meals Available',
    'Expiry Time': 'Expiry Time',
    'City': 'City',
    'Submit Listing': 'Submit Listing',
    'Listing submitted!': 'Listing submitted!',
    'meals': 'meals',
    'Claim': 'Claim',
    'Claimed': 'Claimed',
    'Metrics Dashboard': 'Metrics Dashboard',
    'Meals Saved': 'Meals Saved',
    'CO₂ Emissions Avoided (kg)': 'CO₂ Emissions Avoided (kg)',
    'Restaurants Onboarded': 'Restaurants Onboarded',
    'NGOs Participating': 'NGOs Participating',
    'Total Pickups': 'Total Pickups',
    'City Breakdown': 'City Breakdown'
  },
  sw: {
    'Restaurant Portal': 'Jukwaa la Mgahawa',
    'NGO Portal': 'Jukwaa la NGO',
    'Dashboard': 'Dashibodi',
    'Restaurant Name': 'Jina la Mgahawa',
    'Meals Available': 'Chakula Kilichopo',
    'Expiry Time': 'Muda wa Kuisha',
    'City': 'Jiji',
    'Submit Listing': 'Wasilisha Orodha',
    'Listing submitted!': 'Orodha imewasilishwa!',
    'meals': 'chakula',
    'Claim': 'Dai',
    'Claimed': 'Imedaiwa',
    'Metrics Dashboard': 'Dashibodi ya Vipimo',
    'Meals Saved': 'Chakula Kilichookolewa',
    'CO₂ Emissions Avoided (kg)': 'CO₂ Iliyookolewa (kg)',
    'Restaurants Onboarded': 'Migahawa Iliyosajiliwa',
    'NGOs Participating': 'NGO Zinazoshiriki',
    'Total Pickups': 'Jumla ya Uchukuaji',
    'City Breakdown': 'Mgawanyo wa Jiji'
  },
  sh: {
    'Restaurant Portal': 'Resto Base',
    'NGO Portal': 'NGO Base',
    'Dashboard': 'Dashy',
    'Restaurant Name': 'Resto Name',
    'Meals Available': 'Food Mob',
    'Expiry Time': 'Time Out',
    'City': 'Hood',
    'Submit Listing': 'Drop Post',
    'Listing submitted!': 'Post Dropped!',
    'meals': 'mob',
    'Claim': 'Chukua',
    'Claimed': 'Imeshikwa',
    'Metrics Dashboard': 'Dashy ya Stats',
    'Meals Saved': 'Food Mob Saved',
    'CO₂ Emissions Avoided (kg)': 'CO₂ Mob Saved (kg)',
    'Restaurants Onboarded': 'Restos In',
    'NGOs Participating': 'NGOs In',
    'Total Pickups': 'Pickups Mob',
    'City Breakdown': 'Hood Mob'
  }
};

const MultilingualContext = createContext();

export function MultilingualProvider({ children }) {
  const [lang, setLang] = useState('en');
  const t = key => translations[lang][key] || key;
  return (
    <MultilingualContext.Provider value={{ t, lang, setLang }}>
      <div style={{ marginBottom: 10 }}>
        <label>Language: </label>
        <select value={lang} onChange={e => setLang(e.target.value)}>
          <option value="en">English</option>
          <option value="sw">Kiswahili</option>
          <option value="sh">Sheng</option>
        </select>
      </div>
      {children}
    </MultilingualContext.Provider>
  );
}

export function useTranslation() {
  return useContext(MultilingualContext);
}
