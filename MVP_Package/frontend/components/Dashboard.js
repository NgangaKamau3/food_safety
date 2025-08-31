import React from 'react';
import { useTranslation } from './MultilingualProvider';

const demoMetrics = {
  mealsSaved: 875,
  co2Avoided: 350,
  restaurants: 3,
  ngos: 2,
  pickups: 10,
  cityBreakdown: {
    Nairobi: 425,
    Mombasa: 255,
    Kisumu: 195
  }
};

export function Dashboard() {
  const { t } = useTranslation();
  return (
    <div>
      <h2>{t('Metrics Dashboard')}</h2>
      <p>{t('Meals Saved')}: {demoMetrics.mealsSaved}</p>
      <p>{t('CO₂ Emissions Avoided (kg)')}: {demoMetrics.co2Avoided}</p>
      <p>{t('Restaurants Onboarded')}: {demoMetrics.restaurants}</p>
      <p>{t('NGOs Participating')}: {demoMetrics.ngos}</p>
      <p>{t('Total Pickups')}: {demoMetrics.pickups}</p>
      <h3>{t('City Breakdown')}</h3>
      <ul>
        {Object.entries(demoMetrics.cityBreakdown).map(([city, meals]) => (
          <li key={city}>{city}: {meals} {t('meals')}</li>
        ))}
      </ul>
    </div>
  );
}
