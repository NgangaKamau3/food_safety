import React, { useState } from 'react';
import styles from '../Navbar.module.css';
import { FaUserCircle } from 'react-icons/fa';
import logo from '../assets/logo.png';
import { useTranslation } from './MultilingualProvider';

export function Navbar({ view, setView }) {
  const { lang, setLang } = useTranslation();
  const [dropdown, setDropdown] = useState(false);

  return (
    <nav className={styles.navbar}>
      <div className={styles.logo}>
        <img src={logo} alt="Kenya Food Rescue Logo" />
        Kenya Food Rescue
      </div>
      <div className={styles.navlinks}>
        <span className={`${styles.navlink} ${view==='restaurant'?styles.active:''}`} onClick={()=>setView('restaurant')}>Restaurant Portal</span>
        <span className={`${styles.navlink} ${view==='ngo'?styles.active:''}`} onClick={()=>setView('ngo')}>NGO Portal</span>
        <span className={`${styles.navlink} ${view==='dashboard'?styles.active:''}`} onClick={()=>setView('dashboard')}>Dashboard</span>
      </div>
      <div className={styles.profile} onClick={()=>setDropdown(!dropdown)}>
        <FaUserCircle className={styles.profileIcon} />
        {dropdown && (
          <div className={styles.dropdown}>
            <div className={styles.dropdownItem}>Settings</div>
            <div className={styles.dropdownItem}>Logout</div>
            <div className={styles.dropdownItem}>
              <label>Language:</label>
              <select value={lang} onChange={e=>setLang(e.target.value)} className={styles.languageSwitch}>
                <option value="en">English</option>
                <option value="sw">Kiswahili</option>
                <option value="sh">Sheng</option>
              </select>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
