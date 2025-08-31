import React, { useState, useEffect } from 'react';
import styles from '../Landing.module.css';
import { 
  FaLeaf, FaUtensils, FaHandsHelping, FaTruck, FaHeart, FaUsers, 
  FaQuoteLeft, FaChartBar, FaMapMarkerAlt, FaBuilding, FaDonate, 
  FaCheckCircle, FaClock, FaBell, FaShare 
} from 'react-icons/fa';

const HeroImg = () => (
  <svg className={styles.heroImg} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="60" cy="60" rx="56" ry="56" fill="#0B8457" />
    <ellipse cx="60" cy="60" rx="40" ry="40" fill="#FFC107" />
    <path d="M40 80 Q60 100 80 80 Q60 60 40 80" fill="#fff" />
    <circle cx="60" cy="60" r="18" fill="#fff" />
    <ellipse cx="60" cy="60" rx="10" ry="16" fill="#0B8457" />
  </svg>
);

const PartnerLogos = () => (
  <div className={styles.partnerLogos}>
    <div className={styles.partnerLogo}>Java House</div>
    <div className={styles.partnerLogo}>Artcaffe</div>
    <div className={styles.partnerLogo}>Naivas</div>
    <div className={styles.partnerLogo}>KFC Kenya</div>
    <div className={styles.partnerLogo}>Feed Kenya</div>
  </div>
);

const TrustBadges = () => (
  <div className={styles.trustBadges}>
    <div className={styles.badge}><FaCheckCircle /> Verified by Kenya Restaurant Association</div>
    <div className={styles.badge}><FaCheckCircle /> Certified Food Safety Partner</div>
    <div className={styles.badge}><FaCheckCircle /> Accredited NGO Network</div>
  </div>
);

export function Landing({ onStart }) {
  const [mealsSaved, setMealsSaved] = useState(12437);
  const [availableDonations, setAvailableDonations] = useState(8);
  const [recentViews, setRecentViews] = useState(127);
  const [expiringMeals, setExpiringMeals] = useState(43);
  
  useEffect(() => {
    // Simulate real-time counters
    const mealInterval = setInterval(() => {
      setMealsSaved(prev => prev + 1);
    }, 30000);
    
    const viewsInterval = setInterval(() => {
      setRecentViews(prev => Math.floor(prev * 1.02));
    }, 5000);
    
    return () => {
      clearInterval(mealInterval);
      clearInterval(viewsInterval);
    };
  }, []);
  
  return (
    <div className={styles.landing}>
      <div className={styles.hero}>
        <HeroImg />
        <div className={styles.heroTitle}>Turn Food Waste into Hope - Connect. Share. Feed Communities Across Kenya</div>
        <div className={styles.heroSubtitle}>Join 500+ restaurants already feeding thousands daily while reducing waste by 80%</div>
        <div className={styles.liveMealsCounter}>
          <FaClock /> <span className={styles.counterHighlight}>{mealsSaved}</span> meals saved so far
        </div>
        <button className={styles.ctaBtnLarge} onClick={onStart}>Start Saving Food Today</button>
        <div className={styles.urgencyBanner}>
          <FaBell /> <span className={styles.highlight}>{availableDonations} food donations available now</span> in your area
        </div>
      </div>
      <TrustBadges />
      <PartnerLogos />
      <div className={styles.whySection}>
        <div className={styles.sectionTitle}>Every Day In Kenya, Tons Of Fresh Food Go To Waste While Families Go Hungry</div>
        <div className={styles.whyCard}><span className={styles.whyIcon}><FaLeaf /></span><b>Reduce Waste</b><br />Prevent good food from ending up in landfills. Save up to 80% of your surplus food.</div>
        <div className={styles.whyCard}><span className={styles.whyIcon}><FaHeart /></span><b>Feed Communities</b><br />Your surplus directly provides meals to families in need across Kenya.</div>
        <div className={styles.whyCard}><span className={styles.whyIcon}><FaHandsHelping /></span><b>Make an Impact</b><br />Track your contribution to Kenya's sustainability and food security goals.</div>
      </div>
      
      <div className={styles.audienceSection}>
        <div className={styles.sectionTitle}>Choose Your Path</div>
        <div className={styles.audienceCards}>
          <div className={styles.audienceCard}>
            <FaUtensils className={styles.audienceIcon} />
            <h3>I'm a Restaurant</h3>
            <p>Reduce waste, gain recognition, fulfill CSR goals while saving on disposal costs</p>
            <div className={styles.audienceMetric}>
              <span className={styles.metricNumber}>40%</span>
              <span className={styles.metricLabel}>tax benefits</span>
            </div>
            <button className={styles.audienceCTA}>List Surplus Food</button>
            <div className={styles.urgencyTag}><FaClock /> List in under 2 minutes</div>
          </div>
          
          <div className={styles.audienceCard}>
            <FaBuilding className={styles.audienceIcon} />
            <h3>I'm an NGO/Charity</h3>
            <p>Access fresh food instantly for your community with reliable, scheduled deliveries</p>
            <div className={styles.audienceMetric}>
              <span className={styles.metricNumber}>3x</span>
              <span className={styles.metricLabel}>more meals</span>
            </div>
            <button className={styles.audienceCTA}>Claim Available Food</button>
            <div className={styles.urgencyTag}><FaBell /> 8 donations available now</div>
          </div>
          
          <div className={styles.audienceCard}>
            <FaTruck className={styles.audienceIcon} />
            <h3>I'm a Volunteer</h3>
            <p>Deliver meals, make direct impact in your neighborhood on your own schedule</p>
            <div className={styles.audienceMetric}>
              <span className={styles.metricNumber}>2,400+</span>
              <span className={styles.metricLabel}>volunteers</span>
            </div>
            <button className={styles.audienceCTA}>Start Delivering</button>
            <div className={styles.urgencyTag}><FaMapMarkerAlt /> 5 pickups needed nearby</div>
          </div>
          
          <div className={styles.audienceCard}>
            <FaDonate className={styles.audienceIcon} />
            <h3>I'm a Donor</h3>
            <p>Fund logistics and platform growth with 100% of funds going to food rescue operations</p>
            <div className={styles.audienceMetric}>
              <span className={styles.metricNumber}>12x</span>
              <span className={styles.metricLabel}>impact multiplier</span>
            </div>
            <button className={styles.audienceCTA}>Fund Food Rescue</button>
            <div className={styles.urgencyTag}><FaHeart /> Double impact this week</div>
          </div>
        </div>
      </div>

      <div className={styles.urgencySection}>
        <div className={styles.urgencyAlert}>
          <FaClock className={styles.urgencyIcon} />
          <div className={styles.urgencyContent}>
            <div className={styles.urgencyTitle}>{expiringMeals} meals will expire in the next 6 hours</div>
            <div className={styles.urgencyText}>These fresh meals could feed families tonight</div>
          </div>
          <button className={styles.urgencyBtn}>Rescue Now</button>
        </div>
        <div className={styles.viewsCounter}>
          <FaUsers className={styles.viewsIcon} />
          <div className={styles.viewsText}>{recentViews} people viewed available donations in the last hour</div>
        </div>
      </div>
      
      <div className={styles.impactSection}>
        <div className={styles.sectionTitle}>Our Impact Together</div>
        <div className={styles.impactDashboard}>
          <div className={styles.impactCard}>
            <div className={styles.impactIcon}><FaUtensils /></div>
            <div className={styles.impactCounter}>{mealsSaved.toLocaleString()}</div>
            <div className={styles.impactLabel}>Meals Delivered</div>
            <div className={styles.impactTrend}>+12% this month</div>
          </div>
          <div className={styles.impactCard}>
            <div className={styles.impactIcon}><FaLeaf /></div>
            <div className={styles.impactCounter}>3,500+</div>
            <div className={styles.impactLabel}>KG Food Rescued</div>
            <div className={styles.impactTrend}>2.5 tons CO₂ prevented</div>
          </div>
          <div className={styles.impactCard}>
            <div className={styles.impactIcon}><FaBuilding /></div>
            <div className={styles.impactCounter}>40+</div>
            <div className={styles.impactLabel}>NGOs Supported</div>
            <div className={styles.impactTrend}>Across 12 counties</div>
          </div>
        </div>
        <div className={styles.impactMap}>
          <div className={styles.mapTitle}><FaMapMarkerAlt /> Live Activity Map</div>
          <div className={styles.mapPlaceholder}>
            <div className={styles.mapPin} style={{top: '30%', left: '45%'}}><span className={styles.pulse}></span></div>
            <div className={styles.mapPin} style={{top: '50%', left: '60%'}}><span className={styles.pulse}></span></div>
            <div className={styles.mapPin} style={{top: '70%', left: '40%'}}><span className={styles.pulse}></span></div>
            <div className={styles.activityTag} style={{top: '25%', left: '45%'}}>Java House: 20 meals</div>
            <div className={styles.activityTag} style={{top: '45%', left: '60%'}}>KFC: 35 meals</div>
            <div className={styles.activityTag} style={{top: '65%', left: '40%'}}>Naivas: 15 meals</div>
          </div>
          <div className={styles.mapLegend}>3 active donations in your area now</div>
        </div>
      </div>
      
      <div className={styles.testimonials}>
        <div className={styles.sectionTitle}>Success Stories</div>
        <div className={styles.testimonialCards}>
          <div className={styles.testimonialCard}>
            <div className={styles.testimonialPhoto}>
              <img src="https://via.placeholder.com/60" alt="Restaurant Manager" className={styles.testimonialImg} />
            </div>
            <div className={styles.testimonialQuote}><FaQuoteLeft /> "We've reduced our food waste by 75% and helped feed over 500 families. Our staff is more motivated knowing nothing goes to waste."</div>
            <div className={styles.testimonialMetrics}>
              <div className={styles.testimonialMetric}>
                <span className={styles.metricNumber}>500kg</span>
                <span className={styles.metricLabel}>food saved monthly</span>
              </div>
              <div className={styles.testimonialMetric}>
                <span className={styles.metricNumber}>200</span>
                <span className={styles.metricLabel}>families fed</span>
              </div>
            </div>
            <div className={styles.testimonialAuthor}>— Jane Kamau, Manager at Java House Westlands</div>
          </div>
          
          <div className={styles.testimonialCard}>
            <div className={styles.testimonialPhoto}>
              <img src="https://via.placeholder.com/60" alt="NGO Worker" className={styles.testimonialImg} />
            </div>
            <div className={styles.testimonialQuote}><FaQuoteLeft /> "Real-time alerts let us pick up food within an hour. We've tripled our food distribution without increasing our budget."</div>
            <div className={styles.testimonialMetrics}>
              <div className={styles.testimonialMetric}>
                <span className={styles.metricNumber}>3x</span>
                <span className={styles.metricLabel}>more meals delivered</span>
              </div>
              <div className={styles.testimonialMetric}>
                <span className={styles.metricNumber}>60%</span>
                <span className={styles.metricLabel}>cost reduction</span>
              </div>
            </div>
            <div className={styles.testimonialAuthor}>— Peter Odhiambo, Director at Feed Kenya Foundation</div>
          </div>
          
          <div className={styles.testimonialCard}>
            <div className={styles.testimonialPhoto}>
              <img src="https://via.placeholder.com/60" alt="Boda Volunteer" className={styles.testimonialImg} />
            </div>
            <div className={styles.testimonialQuote}><FaQuoteLeft /> "I make deliveries between my regular boda jobs. I've delivered over 1,200 meals and earned extra income while helping my community."</div>
            <div className={styles.testimonialMetrics}>
              <div className={styles.testimonialMetric}>
                <span className={styles.metricNumber}>1,200+</span>
                <span className={styles.metricLabel}>meals delivered</span>
              </div>
              <div className={styles.testimonialMetric}>
                <span className={styles.metricNumber}>15K</span>
                <span className={styles.metricLabel}>KSh extra income</span>
              </div>
            </div>
            <div className={styles.testimonialAuthor}>— James Mwangi, Boda Volunteer in Kibera</div>
          </div>
        </div>
      </div>
      
      <div className={styles.storySection}>
        <div className={styles.sectionTitle}>Real Stories from Kenya</div>
        <div className={styles.storyCard}>
          <div className={styles.storyImage}>
            <img src="https://via.placeholder.com/300x200" alt="Community Impact" className={styles.storyImg} />
          </div>
          <div className={styles.storyContent}>
            <div className={styles.storyText}>
              "Last week, surplus food from Westlands restaurants fed 500 children in Kibera. The food would have been thrown away, but instead provided nutritious meals to families in need."
            </div>
            <div className={styles.storyLocation}>From Westlands restaurants to Kibera families</div>
          </div>
        </div>
        <div className={styles.communityStats}>
          <div className={styles.communityStat}>
            <span className={styles.statNumber}>1,200+</span>
            <span className={styles.statLabel}>Kenyans already making a difference</span>
          </div>
          <div className={styles.communityStat}>
            <span className={styles.statNumber}>12</span>
            <span className={styles.statLabel}>Counties reached</span>
          </div>
        </div>
      </div>

      <div className={styles.howItWorks}>
        <div className={styles.sectionTitle}>How it Works</div>
        <div className={styles.howSteps}>
          <div className={styles.howStep}>
            <div className={styles.stepNumber}>1</div>
            <div className={styles.howIcon}><FaUtensils /></div>
            <div className={styles.stepTitle}>Restaurant lists surplus food</div>
            <div className={styles.stepText}>Takes less than 2 minutes with our easy app</div>
          </div>
          <div className={styles.howStep}>
            <div className={styles.stepNumber}>2</div>
            <div className={styles.howIcon}><FaHandsHelping /></div>
            <div className={styles.stepTitle}>NGO/volunteer claims & collects</div>
            <div className={styles.stepText}>Real-time notifications for quick response</div>
          </div>
          <div className={styles.howStep}>
            <div className={styles.stepNumber}>3</div>
            <div className={styles.howIcon}><FaUsers /></div>
            <div className={styles.stepTitle}>Families get meals</div>
            <div className={styles.stepText}>Food that would be wasted feeds people in need</div>
          </div>
        </div>
      </div>
      
      <div className={styles.quickStartSection}>
        <div className={styles.quickStartTitle}>Don't let this food go to waste</div>
        <div className={styles.quickStartText}>Every meal not rescued is a missed opportunity to help a family in Kenya</div>
        <div className={styles.tryWithoutRegister}>
          <button className={styles.quickViewBtn}>See available food near me</button>
          <div className={styles.noSignupRequired}>No signup required to browse</div>
        </div>
      </div>
      
      <div className={styles.dashboardPreview}>
        <div className={styles.sectionTitle}><FaChartBar /> See Our Impact</div>
        <div className={styles.dashboardImageContainer}>
          <img src="https://via.placeholder.com/600x300" alt="Impact Dashboard" className={styles.dashboardImg} />
          <div className={styles.dashboardOverlay}>
            <div className={styles.dashboardText}>Live tracking of meals saved, CO₂ reduced, NGOs engaged, restaurants onboarded</div>
            <button className={styles.dashboardBtn}>View Full Dashboard</button>
          </div>
        </div>
      </div>
      
      <div className={styles.ctaSection}>
        <button className={styles.ctaBtnLarge} onClick={onStart}>Start Saving Food Today</button>
        <div className={styles.shareSection}>
          <div className={styles.shareText}>Help us reach more communities</div>
          <button className={styles.shareBtn}><FaShare /> Share This Platform</button>
        </div>
      </div>
      
      <div className={styles.floatingCTA}>
        <div className={styles.floatingIcon}><FaUtensils /></div>
        <span className={styles.floatingText}>List Food</span>
      </div>
      
      <div className={styles.footer}>
        <div className={styles.footerLinks}>
          <a href="#" className={styles.footerLink}>About Us</a>
          <a href="#" className={styles.footerLink}>How It Works</a>
          <a href="#" className={styles.footerLink}>FAQ</a>
          <a href="#" className={styles.footerLink}>Contact</a>
          <a href="#" className={styles.footerLink}>WhatsApp Support</a>
        </div>
        <div className={styles.footerText}>
          Made with <span style={{color:'#0B8457', fontWeight:'bold'}}>❤️</span> in Kenya | Hackathon 2025
        </div>
      </div>
    </div>
  );
}
