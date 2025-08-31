import React from 'react';
import styles from '../Dashboard.module.css';
import { FaLeaf, FaUtensils, FaGlobeAfrica, FaBuilding, FaTruck } from 'react-icons/fa';
import { Pie, Bar, Line } from 'react-chartjs-2';
import { Chart, ArcElement, BarElement, CategoryScale, LinearScale, PointElement, LineElement } from 'chart.js';
import kenyaMap from '../assets/logo.png';

Chart.register(ArcElement, BarElement, CategoryScale, LinearScale, PointElement, LineElement);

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
  },
  weekly: [120, 140, 110, 160, 180, 165],
  weekLabels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
};

export function Dashboard() {
  return (
    <div className={styles.dashboard}>
      <div className={styles.hero}>
        <img src={kenyaMap} alt="Kenya Food Rescue Logo" style={{height:40, verticalAlign:'middle', marginRight:12}} />
        <span>875 Meals Saved This Week!</span>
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
          <Pie data={{
            labels: Object.keys(demoMetrics.cityBreakdown),
            datasets: [{
              data: Object.values(demoMetrics.cityBreakdown),
              backgroundColor: ['#009e60','#ffb300','#ffd600'],
            }]
          }} />
        </div>
        <div className={styles.chartBox}>
          <h4>Meals Saved per Week</h4>
          <Line data={{
            labels: demoMetrics.weekLabels,
            datasets: [{
              label: 'Meals Saved',
              data: demoMetrics.weekly,
              fill: true,
              backgroundColor: 'rgba(0,158,96,0.2)',
              borderColor: '#009e60',
              tension: 0.4
            }]
          }} />
        </div>
      </div>
      <div className={styles.mapBox}>
        <h4>Kenya Map</h4>
        <img src={kenyaMap} alt="Kenya Map" style={{width:'80%', maxWidth:320}} />
        <div style={{marginTop:8}}>
          <span style={{color:'#009e60'}}>● Nairobi</span> <span style={{color:'#ffb300'}}>● Mombasa</span> <span style={{color:'#ffd600'}}>● Kisumu</span>
        </div>
      </div>
      <div className={styles.footer}>
        Kenya Food Rescue Platform &copy; 2025 | Partners: <a href="#">CSR Kenya</a> | <a href="#">Contact</a>
      </div>
    </div>
  );
}
