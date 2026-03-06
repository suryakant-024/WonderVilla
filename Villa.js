// Navbar darken on scroll
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', ()=>{
  if(window.scrollY>24) navbar.classList.add('scrolled'); else navbar.classList.remove('scrolled');
});

// IntersectionObserver for reveal on scroll
const obs = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
  });
},{threshold:0.12});
document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));

// Pill selection logic
function setupPills(containerId){
  const container = document.getElementById(containerId);
  if(!container) return;
  container.addEventListener('click', e=>{
    const t = e.target.closest('.pill');
    if(!t) return;
    // deactivate siblings
    container.querySelectorAll('.pill').forEach(p=>p.classList.remove('active'));
    t.classList.add('active');
  });
}
setupPills('typePills');
setupPills('timePills');

// Form handling
const leadForm = document.getElementById('leadForm');
leadForm.addEventListener('submit', function(e){
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const email = document.getElementById('email').value.trim();
  
  if(!name || !phone){ alert('Please enter your Name and Phone number.'); return; }
  
  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if(!email || !emailRegex.test(email)){ alert('Please enter a valid email address'); return; }

  // collect selected pills
  const selectedType = Array.from(document.querySelectorAll('#typePills .pill.active')).map(x=>x.textContent);
  const selectedWhen = Array.from(document.querySelectorAll('#timePills .pill.active')).map(x=>x.textContent);

  const data = {
    name, phone, email,
    budget: document.getElementById('budget').value,
    location: document.getElementById('location').value,
    propertyType: selectedType,
    timeline: selectedWhen
  };
  console.log('Lead form submit — TODO replace with API call', data);

  // show success UI
  leadForm.style.display='none';
  document.getElementById('success').style.display='block';
});

// Hero CTA scroll to contact
document.getElementById('hero-callback').addEventListener('click', ()=>{
  document.getElementById('contact').scrollIntoView({behavior:'smooth'});
  // highlight form
  document.querySelector('.form-card').classList.add('reveal');
});

// Initial reveals (hero content)
window.addEventListener('load', ()=>{
  document.querySelectorAll('.hero-left .reveal').forEach((el,i)=>{
    el.style.animationDelay = (i*120)+'ms';
  });
  // slide-in form animation already handled by CSS
});

// Feature card modal data and helpers
const featureData = {
  'Award Winning': {
    icon: '🏆',
    title: 'Award Winning Service',
    desc: 'WonderVilla has been recognized as the Top Luxury Real Estate Firm for 5 consecutive years. Our commitment to excellence, transparency, and client satisfaction has earned us over 20 industry awards across India.'
  },
  'Easy Process': {
    icon: '🔑',
    title: 'Easy & Transparent Process',
    desc: 'We handle everything — property search, site visits, legal checks, loan assistance, paperwork, and final registration. You just choose your dream home and we do the rest. No hidden steps, no surprises.'
  },
  'Premium Listings': {
    icon: '💎',
    title: 'Premium Exclusive Listings',
    desc: 'Get access to handpicked off-market properties not listed anywhere else. Our network of 200+ developers and private sellers gives you first access to the best properties before they go public.'
  },
  'Post-Sale Support': {
    icon: '🤝',
    title: 'Complete Post-Sale Support',
    desc: 'Our relationship does not end at handover. We provide 1 year of post-sale support including interior referrals, maintenance coordination, rental assistance, and resale guidance whenever you need it.'
  }
};

function openModal(cardName){
  const data = featureData[cardName];
  if(!data) return;
  const iconEl = document.getElementById('modal-icon');
  if(iconEl) iconEl.textContent = data.icon;
  const titleEl = document.getElementById('modal-title');
  if(titleEl) titleEl.textContent = data.title;
  const descEl = document.getElementById('modal-desc');
  if(descEl) descEl.textContent = data.desc;

  const overlay = document.getElementById('modal-overlay');
  const box = document.getElementById('modal-box');
  if(!overlay || !box) return;
  overlay.style.display = 'block';
  box.style.display = 'block';
  // trigger transition
  requestAnimationFrame(()=>{
    overlay.style.opacity = '1';
    box.style.opacity = '1';
    box.style.transform = 'translate(-50%,-50%) scale(1)';
  });
}

function closeModal(){
  const overlay = document.getElementById('modal-overlay');
  const box = document.getElementById('modal-box');
  if(!overlay || !box) return;
  overlay.style.opacity = '0';
  box.style.opacity = '0';
  box.style.transform = 'translate(-50%,-50%) scale(0.96)';
  // wait for transition to finish before hiding
  setTimeout(()=>{
    overlay.style.display = 'none';
    box.style.display = 'none';
  }, 240);
}

// --- Feature-card-only modal helpers (separate simple modal) ---
function openFeatureModal(cardName){
  const data = featureData[cardName];
  if(!data) return;
  const iconEl = document.getElementById('feature-icon');
  const titleEl = document.getElementById('feature-title');
  const descEl = document.getElementById('feature-desc');
  const overlay = document.getElementById('feature-overlay');
  const modal = document.getElementById('feature-modal');
  if(iconEl) iconEl.textContent = data.icon;
  if(titleEl) titleEl.textContent = data.title;
  if(descEl) descEl.textContent = data.desc;
  if(overlay) overlay.style.display = 'block';
  if(modal) modal.style.display = 'block';
}

function closeFeatureModal(){
  const overlay = document.getElementById('feature-overlay');
  const modal = document.getElementById('feature-modal');
  if(overlay) overlay.style.display = 'none';
  if(modal) modal.style.display = 'none';
}

// Close modal on Escape
document.addEventListener('keydown', (e)=>{
  if(e.key === 'Escape') closeModal();
});

// Property modal data and opener (use actual card image filenames)
const propertyData = {
  'bayside': {
    img: 'Bay-Side-Residence-small.jpg',
    badge: 'NEW • APARTMENT',
    title: 'Bayside Residence',
    location: '📍 Bandra, Mumbai',
    desc: 'A stunning modern apartment with panoramic sea views, premium fittings, modular kitchen, and 24/7 security. Located in the heart of Bandra with easy access to schools, hospitals, and shopping.',
    details: '🛏 3 Beds &nbsp;|&nbsp; 🚿 3 Baths &nbsp;|&nbsp; 📐 1600 sqft &nbsp;|&nbsp; 🏢 Floor 12',
    price: '₹2.4 Cr'
  },
  'serenity': {
    img: 'Serenity-Estate-small.webp',
    badge: 'HOT • VILLA',
    title: 'Serenity Estate',
    location: '📍 Lonavala',
    desc: 'A breathtaking hillside villa with private pool, lush landscaped gardens, and panoramic valley views. Perfect as a holiday home or premium investment with high rental returns.',
    details: '🛏 5 Beds &nbsp;|&nbsp; 🚿 6 Baths &nbsp;|&nbsp; 📐 5200 sqft &nbsp;|&nbsp; 🏊 Private Pool',
    price: '₹4.9 Cr'
  },
  'skyline': {
    img: 'Skylines.jpg',
    badge: 'PREMIUM • PENTHOUSE',
    title: 'Skyline Tower',
    location: '📍 South Goa',
    desc: 'An ultra-luxury penthouse with 360 degree city and ocean views, private terrace, smart home automation, and premium Italian marble interiors. The pinnacle of luxury living.',
    details: '🛏 4 Beds &nbsp;|&nbsp; 🚿 4 Baths &nbsp;|&nbsp; 📐 3200 sqft &nbsp;|&nbsp; 🌅 360° View',
    price: '₹7.8 Cr'
  }
};

function openPropertyModal(key){
  const d = propertyData[key];
  if(!d) return;
  const imgEl = document.getElementById('modal-img');
  if(imgEl){ imgEl.src = d.img; imgEl.alt = d.title; }
  const badgeEl = document.getElementById('modal-badge');
  if(badgeEl) badgeEl.textContent = d.badge;
  const titleEl = document.getElementById('modal-title');
  if(titleEl) titleEl.textContent = d.title;
  const locEl = document.getElementById('modal-location');
  if(locEl) locEl.textContent = d.location;
  const descEl = document.getElementById('modal-desc');
  if(descEl) descEl.textContent = d.desc;
  const detailsEl = document.getElementById('modal-details');
  if(detailsEl) detailsEl.innerHTML = d.details;
  const priceEl = document.getElementById('modal-price');
  if(priceEl) priceEl.textContent = d.price;
  const overlay = document.getElementById('modal-overlay');
  const box = document.getElementById('modal-box');
  if(!overlay || !box) return;
  overlay.style.display = 'block';
  box.style.display = 'block';
  requestAnimationFrame(()=>{
    overlay.style.opacity = '1';
    box.style.opacity = '1';
    box.style.transform = 'translate(-50%,-50%) scale(1)';
  });
}
