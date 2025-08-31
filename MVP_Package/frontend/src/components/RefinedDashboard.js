import React, { useEffect, useState } from 'react';
import styles from '../RefinedDashboard.module.css';
import { FaUtensils, FaLeaf, FaBuilding, FaHandsHelping, FaTruck } from 'react-icons/fa';
import { Bar } from 'react-chartjs-2';
import { Chart, BarElement, CategoryScale, LinearScale } from 'chart.js';
let kenyaMap;
try {
  kenyaMap = require('../assets/logo.png');
} catch {
  kenyaMap = null;
}

Chart.register(BarElement, CategoryScale, LinearScale);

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

export function RefinedDashboard() {
  const [counter, setCounter] = useState(0);
  useEffect(() => {
    let start = 0;
    const end = demoMetrics.mealsSaved;
    if (start === end) return;
    let duration = 1200;
    let increment = end / (duration / 20);
    let timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        start = end;
        clearInterval(timer);
      }
      setCounter(Math.floor(start));
    }, 20);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className={styles.dashboard}>
      <div className={styles.navbar}>
        <div className={styles.logo}>
          {kenyaMap ? <img src={kenyaMap} alt="Kenya Food Rescue Logo" /> : <span style={{fontWeight:'bold',fontSize:'1.3rem'}}>🍃</span>}
          Kenya Food Rescue
        </div>
        <div className={styles.navlinks}>
          <span className={styles.navlink}>Restaurant Portal</span>
          <span className={styles.navlink}>NGO Portal</span>
          <span className={styles.navlink + ' ' + styles.active}>Dashboard</span>
        </div>
        <div className={styles.profile}>
          <FaHandsHelping className={styles.profileIcon} />
        </div>
      </div>
      <div className={styles.hero}>
        {counter} Meals Saved This Week!
        <div className={styles.heroSub}>
          Together with {demoMetrics.restaurants} restaurants and {demoMetrics.ngos} NGOs in Nairobi, Mombasa & Kisumu.
        </div>
      </div>
      <div className={styles.stats}>
        <div className={styles.statCard}><span className={styles.statIcon}><FaUtensils /></span>Meals Saved<br />{demoMetrics.mealsSaved}</div>
        <div className={styles.statCard}><span className={styles.statIcon}><FaLeaf /></span>CO₂ Saved<br />{demoMetrics.co2Avoided}kg</div>
        <div className={styles.statCard}><span className={styles.statIcon}><FaUtensils /></span>Restaurants<br />{demoMetrics.restaurants}</div>
        <div className={styles.statCard}><span className={styles.statIcon}><FaBuilding /></span>NGOs<br />{demoMetrics.ngos}</div>
        <div className={styles.statCard}><span className={styles.statIcon}><FaTruck /></span>Pickups<br />{demoMetrics.pickups}</div>
      </div>
      <div className={styles.charts}>
        <div className={styles.chartBox}>
          <h4>City Breakdown</h4>
          <Bar data={{
            labels: Object.keys(demoMetrics.cityBreakdown),
            datasets: [{
              label: 'Meals Saved',
              data: Object.values(demoMetrics.cityBreakdown),
              backgroundColor: ['#0B8457','#FFC107','#FFD600'],
            }]
          }} options={{
            indexAxis: 'y',
            plugins: { legend: { display: false } },
            scales: { x: { beginAtZero: true } }
          }} />
        </div>
      </div>
      <div className={styles.mapBox}>
        <h4>Kenya Map</h4>
  {kenyaMap ? <img src={kenyaMap} alt="Kenya Map" style={{width:'80%', maxWidth:320}} /> : <span style={{fontSize:'2.5rem'}}>🗺️</span>}
        <div style={{marginTop:8}}>
          <span style={{color:'#0B8457'}}>● Nairobi</span> <span style={{color:'#FFC107'}}>● Mombasa</span> <span style={{color:'#FFD600'}}>● Kisumu</span>
        </div>
      </div>
      <div className={styles.footer}>
        Made with <span style={{color:'#0B8457', fontWeight:'bold'}}>❤️</span> in Kenya | Hackathon 2025
  {kenyaMap ? <img src={kenyaMap} alt="Hackathon Logo" className={styles.footerLogo} /> : <span style={{fontSize:'1.3rem'}}>🍃</span>}
        <span style={{marginLeft:8}}>CSR Kenya</span>
      </div>
    </div>
  );
}
