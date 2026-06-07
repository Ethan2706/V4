'use strict';

// ─── SVG SYSTEM ──────────────────────────────────────────────────────────────

const SVG = {
  // ── Provided SVGs (real files from SVGS/) ──────────────────────────────────

  // Logo mark — used standalone in loading screen and avatar contexts
  logoMark: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none" width="32" height="32" style="color:var(--green)"><rect x="10" y="12" width="44" height="40" rx="12" stroke="currentColor" stroke-width="2.5"/><path d="M22 26c4-6 16-6 20 0" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><path d="M20 28c4 6 20 6 24 0" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><path d="M26 20v24" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><path d="M38 20v24" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><path d="M32 14v10" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg>`,

  // Logo full — wordmark with icon, used in loading screen and auth
  logoFull: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 272 64" fill="none">
    <rect x="2" y="4" width="56" height="56" rx="14" stroke="#5BE89A" stroke-width="2.5"/>
    <path d="M14 38c4-6 16-6 20 0" stroke="#5BE89A" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M12 40c4 6 20 6 24 0" stroke="#5BE89A" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M18 28v24" stroke="#5BE89A" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M30 28v24" stroke="#5BE89A" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M24 12v16" stroke="#5BE89A" stroke-width="2.5" stroke-linecap="round"/>
    <text x="70" y="46" font-family="'Instrument Serif', Georgia, serif" font-size="38" fill="#ffffff" letter-spacing="-1">Re:</text>
    <text x="148" y="46" font-family="'DM Sans', system-ui, sans-serif" font-size="36" font-weight="700" fill="#ffffff" letter-spacing="-0.5">Wear</text>
  </svg>`,

  // Logo small — compact wordmark for top bar
  logoSmall: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 186 40" fill="none">
    <rect x="1" y="1" width="34" height="38" rx="9" stroke="#5BE89A" stroke-width="2"/>
    <path d="M9 26c2.5-4 10-4 12.5 0" stroke="#5BE89A" stroke-width="2" stroke-linecap="round"/>
    <path d="M8 28c2.5 3.5 13 3.5 15 0" stroke="#5BE89A" stroke-width="2" stroke-linecap="round"/>
    <path d="M13 17v14" stroke="#5BE89A" stroke-width="2" stroke-linecap="round"/>
    <path d="M21 17v14" stroke="#5BE89A" stroke-width="2" stroke-linecap="round"/>
    <path d="M17 8v9" stroke="#5BE89A" stroke-width="2" stroke-linecap="round"/>
    <text x="44" y="28" font-family="'Instrument Serif', Georgia, serif" font-size="22" fill="#ffffff">Re:</text>
    <text x="90" y="28" font-family="'DM Sans', system-ui, sans-serif" font-size="21" font-weight="700" fill="#ffffff">Wear</text>
  </svg>`,

  // Nav icons — from provided SVG files
  home: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="22" height="22"><path d="M4 11.5L12 5l8 6.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 10.75V20h12v-9.25" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  search: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="22" height="22"><circle cx="11" cy="11" r="5.5" stroke="currentColor" stroke-width="2"/><path d="M15.5 15.5L20 20" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  messages: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="22" height="22"><path d="M5 6.5h14A2.5 2.5 0 0 1 21.5 9v5A2.5 2.5 0 0 1 19 16.5H12l-4.5 4v-4H5A2.5 2.5 0 0 1 2.5 14V9A2.5 2.5 0 0 1 5 6.5Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>`,
  profile: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="22" height="22"><circle cx="12" cy="8" r="3.5" stroke="currentColor" stroke-width="2"/><path d="M5 20c1.5-3.2 4.2-5 7-5s5.5 1.8 7 5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  swap: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="26" height="26"><path d="M7 7h11l-2.5-2.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M17 17H6l2.5 2.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,

  // UI icons — from provided SVG files
  star: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="14" height="14"><path d="M12 3.5l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.7 6.4 20.7l1.1-6.2L3 10.1l6.2-.9L12 3.5Z"/></svg>`,
  starEmpty: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="14" height="14"><path d="M12 3.5l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.7 6.4 20.7l1.1-6.2L3 10.1l6.2-.9L12 3.5Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>`,
  heart: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="20" height="20"><path d="M12 20s-7-4.6-9.2-8.8C.8 7.7 3 4.5 6.4 4.5c1.8 0 3.4.9 4.1 2.2.7-1.3 2.3-2.2 4.1-2.2 3.4 0 5.6 3.2 3.6 6.7C19 15.4 12 20 12 20Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>`,
  heartFilled: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M12 20s-7-4.6-9.2-8.8C.8 7.7 3 4.5 6.4 4.5c1.8 0 3.4.9 4.1 2.2.7-1.3 2.3-2.2 4.1-2.2 3.4 0 5.6 3.2 3.6 6.7C19 15.4 12 20 12 20Z"/></svg>`,
  camera: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="36" height="36"><rect x="3" y="7" width="18" height="12" rx="3" stroke="currentColor" stroke-width="2"/><path d="M8 7l1.5-2h5L16 7" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="12" cy="13" r="3.2" stroke="currentColor" stroke-width="2"/></svg>`,
  water: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="18" height="18"><path d="M12 3s5 5.2 5 9.3A5 5 0 1 1 7 12.3C7 8.2 12 3 12 3Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>`,
  carbon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="18" height="18"><path d="M4 16h16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M6 16c0-4 3-7 6-7s6 3 6 7" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M8 16c0-2.2 1.8-4 4-4s4 1.8 4 4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  reputation: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" width="18" height="18"><path d="M12 4l2.2 4.5 4.9.7-3.5 3.4.8 4.9-4.4-2.3-4.4 2.3.8-4.9L5 9.2l4.9-.7L12 4Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>`,
  spinner: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none" width="44" height="44" class="spin" style="color:#5BE89A"><circle cx="32" cy="32" r="22" stroke="rgba(255,255,255,0.1)" stroke-width="6" stroke-linecap="round" stroke-dasharray="90 34"/><circle cx="32" cy="32" r="22" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-dasharray="30 110" stroke-dashoffset="0"/></svg>`,

  // Utility icons
  back: `<svg width="22" height="22" viewBox="0 0 22 22" fill="none"><path d="M14 18l-6-7 6-7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  close: `<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M5 5l10 10M15 5L5 15" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  send: `<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M17.5 2.5L2 9l7 2 2 7 6.5-15.5z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M9 11l8.5-8.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  sun: `<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="4" stroke="currentColor" stroke-width="1.8"/><path d="M10 1v2M10 17v2M1 10h2M17 10h2M3.5 3.5l1.4 1.4M15.1 15.1l1.4 1.4M3.5 16.5l1.4-1.4M15.1 4.9l1.4-1.4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  moon: `<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M16.5 11A7 7 0 0 1 9 3.5 7 7 0 1 0 16.5 11z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>`,
  location: `<svg width="13" height="13" viewBox="0 0 13 13" fill="none"><path d="M6.5 1.5a4 4 0 0 1 4 4c0 3-4 7-4 7s-4-4-4-7a4 4 0 0 1 4-4z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><circle cx="6.5" cy="5.5" r="1.5" fill="currentColor"/></svg>`,
  check: `<svg width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M3 9l5 5 8-8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  hanger: `<svg width="40" height="38" viewBox="0 0 40 38" fill="none" opacity="0.35"><path d="M20 10a4 4 0 1 0 0-8 4 4 0 0 0 0 8z" stroke="currentColor" stroke-width="1.6"/><path d="M20 10v4c-7 0-17 6-18 16h36C37 20 27 14 20 14z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>`,
};

// ─── HELPERS ─────────────────────────────────────────────────────────────────

function stars(score, max = 5) {
  let html = '<span class="stars">';
  for (let i = 1; i <= max; i++) {
    html += `<span class="star-icon ${i <= Math.round(score) ? 'filled' : ''}">${i <= Math.round(score) ? SVG.star : SVG.starEmpty}</span>`;
  }
  return html + `<span class="star-val">${score.toFixed(1)}</span></span>`;
}

function conditionDots(index) {
  return CONDITIONS.map((c, i) =>
    `<span class="cond-dot ${i === index ? 'active' : ''}" title="${c}"></span>`
  ).join('');
}

function imgPlaceholder(label = 'Photo', iconSize = 'md', extraClass = '') {
  const sz = iconSize === 'lg' ? 'style="width:48px;height:48px"' : '';
  return `<div class="img-placeholder ${extraClass}">
    <span class="ph-icon" ${sz}>${SVG.hanger}</span>
    <span class="ph-label">${label}</span>
  </div>`;
}

function avatarPlaceholder(name = '?', size = 'sm') {
  const initial = name.charAt(0).toUpperCase();
  return `<div class="avatar-ph avatar-${size}">${initial}</div>`;
}

function reputationBar(score, max = 5) {
  const pct = (score / max) * 100;
  return `<div class="rep-bar-wrap">
    <span class="rep-icon">${SVG.reputation}</span>
    <div class="rep-bar"><div class="rep-fill" style="width:${pct}%"></div></div>
    <span class="rep-val">${score.toFixed(1)}</span>
  </div>`;
}

// ─── SCREEN BUILDERS ─────────────────────────────────────────────────────────

function buildLoadingScreen() {
  return `<div class="screen-inner loading-screen">
    <div class="loading-logo">${SVG.logoFull}</div>
    <div class="loading-spinner">${SVG.spinner}</div>
    <p class="loading-text">Loading your wardrobe...</p>
  </div>`;
}

function buildOnboardingScreen() {
  const slides = ONBOARDING_DATA.map((d, i) => `
    <div class="ob-slide ${i === 0 ? 'active' : ''}" data-index="${i}">
      ${imgPlaceholder(`Slide ${i+1} Photo`, 'lg', 'ob-img')}
      <div class="ob-stat">${d.stat}</div>
      <div class="ob-label">${d.label}</div>
      <p class="ob-context">${d.context}</p>
      <span class="source-chip">Source: ${d.source}</span>
    </div>`).join('');
  const dots = ONBOARDING_DATA.map((_, i) =>
    `<span class="ob-dot ${i === 0 ? 'active' : ''}" data-i="${i}"></span>`).join('');
  return `<div class="screen-inner ob-wrap">
    <button class="ob-skip" id="ob-skip">Skip</button>
    <div class="ob-slides" id="ob-slides">${slides}</div>
    <div class="ob-footer">
      <div class="ob-dots" id="ob-dots">${dots}</div>
      <button class="btn-primary" id="ob-next">Next</button>
    </div>
  </div>`;
}

function buildAuthScreen(mode = 'login') {
  const isLogin = mode === 'login';
  return `<div class="screen-inner auth-wrap">
    <div class="auth-logo">${SVG.logoFull}</div>
    <div class="auth-card glass-card">
      <h2 class="auth-title">${isLogin ? 'Welcome back' : 'Join Re:Wear'}</h2>
      <p class="auth-sub">${isLogin ? 'Sign in to your account' : 'Create your free account'}</p>
  ${isLogin ? `<div class="demo-hint">Demo: try <strong>maya.j</strong> / <strong>password</strong></div>` : ''}
      ${!isLogin ? `<div class="form-group">
        <label class="form-label">Your Name</label>
        <input class="form-input" id="auth-name" type="text" placeholder="e.g. Maya" autocomplete="name"/>
      </div>` : ''}
      <div class="form-group">
        <label class="form-label">${isLogin ? 'Name or Email' : 'Username'}</label>
        <input class="form-input" id="auth-user" type="text" placeholder="${isLogin ? 'your name' : 'e.g. maya.j'}" autocomplete="username"/>
      </div>
      <div class="form-group">
        <label class="form-label">Password</label>
        <input class="form-input" id="auth-pass" type="password" placeholder="••••••••" autocomplete="current-password"/>
      </div>
      <div class="auth-error hidden" id="auth-error"></div>
      <button class="btn-primary btn-full" id="auth-submit">${isLogin ? 'Sign In' : 'Create Account'}</button>
      <p class="auth-switch">${isLogin ? "Don't have an account?" : 'Already have an account?'}
        <button class="link-btn" id="auth-toggle">${isLogin ? 'Sign up' : 'Sign in'}</button>
      </p>
      <p class="auth-note">Demo account system — data stored locally in your browser.</p>
    </div>
  </div>`;
}

function buildHomeScreen(listings, _user) {
  const featured = listings.slice(0, 4);
  const impactItems = [
    { val: COMMUNITY_STATS.totalSwaps.toLocaleString(), label: 'Total Swaps', icon: SVG.swap },
    { val: (COMMUNITY_STATS.waterSaved / 1000000).toFixed(1) + 'M L', label: 'Water Saved', icon: SVG.water },
    { val: COMMUNITY_STATS.co2Avoided.toLocaleString() + ' kg', label: 'CO₂ Avoided', icon: SVG.carbon },
  ];
  const whyCards = WHY_SWAP.map(w => `
    <div class="why-card glass-card">
      <span class="why-icon">${w.icon}</span>
      <div><strong class="why-title">${w.title}</strong><p class="why-text">${w.text}</p></div>
    </div>`).join('');
  return `<div class="screen-inner">
    <header class="top-bar">
      <div class="top-logo">${SVG.logoSmall}</div>
      <div class="top-actions">
        <button class="icon-btn" id="theme-toggle" aria-label="Toggle theme"></button>
        <button class="icon-btn notif-btn" aria-label="Notifications">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M10 2a6 6 0 0 1 6 6v3l2 3H2l2-3V8a6 6 0 0 1 6-6z" stroke="currentColor" stroke-width="1.7"/><path d="M8 16a2 2 0 0 0 4 0" stroke="currentColor" stroke-width="1.7"/></svg>
        </button>
      </div>
    </header>
    <section class="impact-banner">
      ${impactItems.map(it => `<div class="impact-stat"><span class="impact-icon">${it.icon}</span><strong class="impact-val" data-count>${it.val}</strong><span class="impact-label">${it.label}</span></div>`).join('')}
    </section>
    <section class="hero-section">
      <div class="hero-card glass-card">
        <div class="sdg-badge"><span class="sdg-num">12</span><span class="sdg-txt">Responsible Consumption &amp; Production</span></div>
        <div class="hero-text">
          <h1 class="hero-heading">Swap. Don't Shop.</h1>
          <p class="hero-sub">Peer-to-peer clothing exchange that keeps fashion circular and landfills empty.</p>
        </div>
      </div>
    </section>
    <section class="section">
      <div class="section-header"><h2 class="section-title">Featured Swaps</h2><button class="link-btn" data-nav="browse">See all</button></div>
      <div class="listing-grid">${featured.map(l => buildListingCard(l)).join('')}</div>
    </section>
    <section class="section">
      <div class="section-header">
        <h2 class="section-title">Near You</h2>
        <span class="location-chip">${SVG.location} Nepean, ON</span>
      </div>
      <div class="listing-grid">${listings.slice(4).map(l => buildListingCard(l)).join('')}</div>
    </section>
    <section class="section why-section">
      <h2 class="section-title">Why Swap?</h2>
      <div class="why-list">${whyCards}</div>
    </section>
  </div>`;
}

function buildAddScreen() {
  const categories = ['Tops','Bottoms','Outerwear','Dresses','Shoes','Accessories'];
  const conditions = CONDITIONS;
  const styleTags = ['Vintage','Minimal','Streetwear','Classic','Casual','Editorial','Cozy','Feminine','Outdoors'];
  return `<div class="screen-inner">
    <header class="top-bar top-bar-plain">
      <h1 class="screen-title">Add Listing</h1>
      <div class="top-actions"><button class="icon-btn" id="theme-toggle" aria-label="Toggle theme"></button></div>
    </header>
    <div class="add-wrap">
      <div class="add-upload-area img-placeholder" id="upload-area">
        <span class="upload-icon">${SVG.camera}</span>
        <span class="ph-label">Tap to add photo</span>
        <span class="ph-sublabel">Photo Placeholder</span>
      </div>
      <div class="add-form">
        <div class="form-group">
          <label class="form-label">Category</label>
          <select class="form-input form-select" id="add-category">
            <option value="">Select category…</option>
            ${categories.map(c=>`<option value="${c}">${c}</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Brand</label>
          <input class="form-input" id="add-brand" type="text" placeholder="e.g. Levi's, COS, Zara"/>
        </div>
        <div class="form-group">
          <label class="form-label">Item Name</label>
          <input class="form-input" id="add-name" type="text" placeholder="e.g. Denim Jacket"/>
        </div>
        <div class="form-group">
          <label class="form-label">Size</label>
          <input class="form-input" id="add-size" type="text" placeholder="e.g. M, 28, 8"/>
        </div>
        <div class="form-group">
          <label class="form-label">Condition</label>
          <select class="form-input form-select" id="add-condition">
            <option value="">Select condition…</option>
            ${conditions.map((c,i)=>`<option value="${i}">${c}</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Style Tags</label>
          <div class="style-tags-wrap" id="style-tags">
            ${styleTags.map(t=>`<button class="tag-chip" data-tag="${t}">${t}</button>`).join('')}
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Swap Preference Note</label>
          <textarea class="form-input form-textarea" id="add-note" placeholder="What would you like in return?"></textarea>
        </div>
        <div class="add-preview-wrap" id="add-preview-wrap">
          <p class="preview-label">Live Preview</p>
          <div id="add-preview"></div>
        </div>
        <button class="btn-primary btn-full" id="add-submit">List Item</button>
      </div>
    </div>
  </div>`;
}

function buildMessagesScreen(conversations) {
  const stateLabel = { inquiry:'Inquiry', offer:'Offer Made', agreed:'Agreed', confirmed:'Confirmed', completed:'Completed' };
  const stateClass = { inquiry:'state-inquiry', offer:'state-offer', agreed:'state-agreed', confirmed:'state-confirmed', completed:'state-completed' };
  const convHtml = conversations.map(c => {
    const item = LISTINGS_DATA.find(l => l.id === c.aboutItemId);
    return `<div class="conv-item" data-conv-id="${c.id}">
      ${avatarPlaceholder(c.withName, 'md')}
      <div class="conv-body">
        <div class="conv-top">
          <span class="conv-name">${c.withName}</span>
          <span class="conv-time">${c.time}</span>
        </div>
        <div class="conv-item-row">
          <span class="conv-item-tag">${item ? item.name : 'Item'}</span>
          <span class="conv-state-badge ${stateClass[c.state]||''}">${stateLabel[c.state]||c.state}</span>
        </div>
        <p class="conv-last">${c.lastMessage}</p>
      </div>
      ${c.unread > 0 ? `<span class="unread-badge">${c.unread}</span>` : ''}
    </div>`;
  }).join('');
  return `<div class="screen-inner">
    <header class="top-bar top-bar-plain">
      <h1 class="screen-title">Messages</h1>
      <div class="top-actions"><button class="icon-btn" id="theme-toggle" aria-label="Toggle theme"></button></div>
    </header>
    <div class="conv-list">${convHtml || '<div class="empty-state">No conversations yet.</div>'}</div>
  </div>`;
}

function buildChatScreen(conv) {
  const item = LISTINGS_DATA.find(l => l.id === conv.aboutItemId);
  const stateSteps = ['inquiry','offer','agreed','confirmed','completed'];
  const curIdx = stateSteps.indexOf(conv.state);
  const stepHtml = stateSteps.map((s,i) =>
    `<div class="trade-step ${i<=curIdx?'done':''} ${i===curIdx?'current':''}">${s}</div>`).join('');
  const msgsHtml = conv.messages.map(m => {
    const isMe = m.from === 'me';
    if (m.type === 'completed') return `<div class="msg-completed">${SVG.check} Swap Complete!</div>`;
    return `<div class="msg-row ${isMe?'msg-me':'msg-them'}">
      ${!isMe ? avatarPlaceholder(conv.withName, 'xs') : ''}
      <div class="msg-bubble ${isMe?'bubble-me':'bubble-them'}">${m.text}<span class="msg-time">${m.time}</span></div>
    </div>`;
  }).join('');
  const quickReplies = QUICK_REPLIES.map(r =>
    `<button class="qr-chip" data-reply="${r}">${r}</button>`).join('');
  return `<div class="screen-inner chat-screen-inner">
    <header class="top-bar top-bar-chat">
      <button class="icon-btn back-btn" id="back-btn">${SVG.back}</button>
      <div class="chat-header-info">
        ${avatarPlaceholder(conv.withName, 'sm')}
        <div><strong class="chat-name">${conv.withName}</strong><span class="chat-sub">${conv.withBio}</span></div>
      </div>
    </header>
    ${item ? `<div class="chat-item-ctx glass-card">
      ${imgPlaceholder('Item','xs','chat-item-img')}
      <div class="chat-item-info"><strong>${item.name}</strong><span>${item.brand} · Size ${item.size}</span></div>
    </div>` : ''}
    <div class="trade-progress">${stepHtml}</div>
    <div class="chat-messages" id="chat-messages">${msgsHtml}</div>
    <div class="quick-replies">${quickReplies}</div>
    <div class="chat-input-bar">
      <input class="chat-input" id="chat-input" type="text" placeholder="Message…"/>
      <button class="send-btn" id="send-btn">${SVG.send}</button>
    </div>
  </div>`;
}

function buildMatchScreen(listing, matchUser) {
  return `<div class="screen-inner match-screen">
    <div class="match-glow"></div>
    <div class="match-cards-wrap">
      <div class="match-card match-card-left">${imgPlaceholder('Your Item','md','match-img')}</div>
      <div class="match-ring">${SVG.swap}</div>
      <div class="match-card match-card-right">${imgPlaceholder('Their Item','md','match-img')}</div>
    </div>
    <h2 class="match-headline">It's a Match!</h2>
    <p class="match-sub">You and <strong>${matchUser}</strong> both want each other's items.</p>
    <div class="match-items-label">
      <span>${listing.name}</span><span class="match-x">⇄</span><span>Their item</span>
    </div>
    <div class="match-actions">
      <button class="btn-primary" id="match-dm">Arrange Swap</button>
      <button class="btn-ghost" id="match-back">Keep Browsing</button>
    </div>
    <div class="match-quick-replies">
      ${QUICK_REPLIES.slice(0,3).map(r=>`<button class="qr-chip" data-reply="${r}">${r}</button>`).join('')}
    </div>
  </div>`;
}

function buildListingCard(l, saved = []) {
  const isSaved = saved.includes(l.id);
  // env data used indirectly via ENV_SAVINGS lookup in detail screen
  return `<div class="listing-card" data-id="${l.id}">
    <div class="listing-img-wrap">
      ${imgPlaceholder('Photo', 'sm', 'listing-img')}
      <button class="save-btn ${isSaved ? 'saved' : ''}" data-id="${l.id}" aria-label="Save item">
        ${isSaved ? SVG.heartFilled : SVG.heart}
      </button>
      <span class="cond-badge cond-${l.conditionIndex}">${l.condition}</span>
    </div>
    <div class="listing-info">
      <p class="listing-name">${l.name}</p>
      <p class="listing-brand">${l.brand}</p>
      <div class="listing-meta-row">
        <span class="size-badge">Size ${l.size}</span>
        <span class="lister-tag">@${l.lister}</span>
      </div>
      <div class="listing-score-row">
        ${SVG.star}<span class="score-val">${l.swapScore.toFixed(1)}</span>
      </div>
    </div>
  </div>`;
}

function buildBrowseScreen(listings, saved = [], filter = 'All', sort = 'Newest', search = '') {
  const filters = ['All','Tops','Bottoms','Outerwear','Dresses','Shoes','Accessories'];
  let shown = filter === 'All' ? listings : listings.filter(l => l.category === filter);
  if (search) shown = shown.filter(l =>
    l.name.toLowerCase().includes(search.toLowerCase()) ||
    l.brand.toLowerCase().includes(search.toLowerCase()) ||
    l.lister.toLowerCase().includes(search.toLowerCase())
  );
  if (sort === 'Most Wanted') shown = [...shown].sort((a,b) => b.swapScore - a.swapScore);
  else if (sort === 'Closest') shown = [...shown].sort(() => Math.random() - 0.5);
  const chips = filters.map(f =>
    `<button class="filter-chip ${f===filter?'active':''}" data-filter="${f}">${f}</button>`).join('');
  const grid = shown.length
    ? shown.map(l => buildListingCard(l, saved)).join('')
    : `<div class="empty-state"><p>No items found for "${search}".</p><button class="btn-ghost" id="clear-search">Clear search</button></div>`;
  return `<div class="screen-inner">
    <header class="top-bar top-bar-plain">
      <h1 class="screen-title">Browse</h1>
      <div class="top-actions">
        <button class="icon-btn" id="theme-toggle" aria-label="Toggle theme"></button>
      </div>
    </header>
    <div class="browse-sticky">
      <div class="search-wrap">
        <span class="search-icon">${SVG.search}</span>
        <input class="search-input" id="search-input" type="text" placeholder="Search items, brands…" value="${search}"/>
        ${search ? `<button class="search-clear" id="clear-search">${SVG.close}</button>` : ''}
      </div>
      <div class="filter-row" id="filter-row">${chips}</div>
      <div class="sort-row">
        <span class="sort-label">Sort:</span>
        <select class="sort-select" id="sort-select">
          ${['Newest','Closest','Most Wanted'].map(s => `<option ${s===sort?'selected':''}>${s}</option>`).join('')}
        </select>
      </div>
    </div>
    <div class="listing-grid listing-grid-browse" id="listings-grid">${grid}</div>
  </div>`;
}

function buildDetailScreen(l, saved = []) {
  const isSaved = saved.includes(l.id);
  const env = ENV_SAVINGS[l.category] || ENV_SAVINGS['Tops'];
  const reviews = REVIEWS_DATA[l.lister] || [];
  // avgRep displayed via reputationBar helper using l.reputation
  const condScale = CONDITIONS.map((c,i) =>
    `<div class="cond-step ${i===l.conditionIndex?'active':''}"><span class="cond-step-dot"></span><span class="cond-step-label">${c}</span></div>`).join('');
  const reviewHtml = reviews.slice(0,2).map(r =>
    `<div class="review-item"><div class="review-top">${stars(r.rating)}<span class="review-by">${r.anon?'Anonymous':r.reviewer}</span></div><p class="review-text">"${r.text}"</p></div>`).join('');
  const similar = LISTINGS_DATA.filter(x => x.id !== l.id && x.category === l.category).slice(0,4);
  return `<div class="screen-inner">
    <header class="top-bar top-bar-detail">
      <button class="icon-btn back-btn" id="back-btn">${SVG.back}</button>
      <h1 class="screen-title">${l.category}</h1>
      <button class="save-btn detail-save ${isSaved?'saved':''}" data-id="${l.id}">${isSaved?SVG.heartFilled:SVG.heart}</button>
    </header>
    <div class="detail-img-wrap">${imgPlaceholder('Item Photo', 'lg', 'detail-img')}</div>
    <div class="detail-body">
      <h2 class="detail-name">${l.name}</h2>
      <div class="detail-chips">
        <span class="chip chip-brand">${l.brand}</span>
        <span class="chip">${l.category}</span>
        <span class="chip">Size ${l.size}</span>
      </div>
      <div class="cond-scale">${condScale}</div>
      <div class="env-card glass-card">
        <p class="env-title">Swapping saves:</p>
        <div class="env-stats">
          <div class="env-stat env-water">
            <span class="env-icon">${SVG.water}</span>
            <strong class="env-val">${env.water.toLocaleString()} L</strong>
            <span class="env-ctx">${env.waterCtx}</span>
            <span class="env-label">Water</span>
          </div>
          <div class="env-divider"></div>
          <div class="env-stat env-co2">
            <span class="env-icon">${SVG.carbon}</span>
            <strong class="env-val">${env.co2} kg CO₂</strong>
            <span class="env-ctx">${env.co2Ctx}</span>
            <span class="env-label">Carbon</span>
          </div>
        </div>
        <p class="env-note">Compared to buying this item new. Sources: WRI, UNEP.</p>
      </div>
      <div class="lister-chip glass-card">
        ${avatarPlaceholder(l.listerName)}
        <div class="lister-info">
          <strong class="lister-name">${l.listerName}</strong>
          <span class="lister-handle">@${l.lister} · ${l.swapCount} swaps</span>
          ${reputationBar(l.reputation)}
        </div>
      </div>
      ${reviewHtml ? `<div class="reviews-section"><h3 class="sub-title">Reviews</h3>${reviewHtml}</div>` : ''}
      ${similar.length ? `<div class="similar-section"><h3 class="sub-title">Similar Items</h3>
        <div class="similar-row">${similar.map(s=>`<div class="similar-card" data-id="${s.id}">${imgPlaceholder('Photo','sm','similar-img')}<p class="similar-name">${s.name}</p></div>`).join('')}</div></div>` : ''}
      <div class="detail-note-card glass-card"><p class="detail-note-label">Swap preference</p><p class="detail-note-text">${l.swapNote}</p></div>
    </div>
    <div class="detail-cta-bar">
      <button class="btn-ghost btn-save-later" data-id="${l.id}">${SVG.heart} Save for Later</button>
      <button class="btn-primary btn-request-swap" data-id="${l.id}">Request Swap</button>
    </div>
  </div>`;
}

function buildProfileScreen(user) {
  const u = user || DEMO_PROFILE;
  const isDemo = !user;
  const progressPct = Math.min(100, Math.round((u.monthlyProgress / u.monthlyGoal) * 100));
  const completedHtml = (u.completedSwaps || []).slice(0,3).map(s =>
    `<div class="timeline-item"><span class="timeline-dot"></span><div class="timeline-text"><strong>${s.item}</strong><span>Swapped with ${s.with} · ${s.date}</span></div></div>`
  ).join('') || `<div class="timeline-empty">No swaps yet — start browsing!</div>`;
  const activeHtml = (u.activeListings || []).slice(0,4).map(l =>
    `<div class="active-listing-card">${imgPlaceholder('Photo','sm','active-img')}<p class="active-name">${l.name}</p></div>`
  ).join('') || `<div class="active-empty">No active listings.</div>`;
  return `<div class="screen-inner">
    <header class="top-bar top-bar-plain">
      <h1 class="screen-title">Profile</h1>
      <div class="top-actions">
        <button class="icon-btn" id="theme-toggle" aria-label="Toggle theme"></button>
        <button class="icon-btn" id="open-about" aria-label="About">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none"><circle cx="10" cy="10" r="8" stroke="currentColor" stroke-width="1.7"/><path d="M10 9v5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="10" cy="6.5" r="1" fill="currentColor"/></svg>
        </button>
      </div>
    </header>
    <div class="profile-hero glass-card">
      ${avatarPlaceholder(u.name, 'xl')}
      <div class="profile-hero-info">
        <h2 class="profile-name">${u.name}</h2>
        <span class="profile-location">${SVG.location} ${u.location}</span>
        <span class="profile-joined">Joined ${u.joinDate || 'June 2026'}</span>
      </div>
    </div>
    <div class="stats-row">
      <div class="stat-box"><strong class="stat-val" data-count>${u.swapsMade}</strong><span class="stat-label">Swaps Made</span></div>
      <div class="stat-box stat-box-green"><strong class="stat-val" data-count>${u.waterSaved.toLocaleString()}L</strong><span class="stat-label">Water Saved</span></div>
      <div class="stat-box"><strong class="stat-val" data-count>${u.co2Avoided}kg</strong><span class="stat-label">CO₂ Avoided</span></div>
    </div>
    <div class="profile-section glass-card">
      <div class="section-row">
        <span class="section-row-label">Swap Score</span>
        <span class="score-chip">${stars(u.swapScore || 0)}</span>
      </div>
      <div class="section-row">
        <span class="section-row-label">Reputation</span>
        ${reputationBar(u.reputation || 0)}
      </div>
      <div class="section-row">
        <span class="section-row-label">Saved Items</span>
        <span class="count-chip">${(u.savedItems||[]).length}</span>
      </div>
    </div>
    <div class="profile-section">
      <div class="goal-header"><span class="sub-title">Monthly Goal</span><span class="goal-val">${u.monthlyProgress} / ${u.monthlyGoal} swaps</span></div>
      <div class="goal-bar-wrap"><div class="goal-bar"><div class="goal-fill" style="width:${progressPct}%"></div></div></div>
    </div>
    <div class="profile-section">
      <h3 class="sub-title">Active Listings</h3>
      <div class="active-listings-grid">${activeHtml}</div>
    </div>
    <div class="profile-section">
      <h3 class="sub-title">Swap Timeline</h3>
      <div class="timeline">${completedHtml}</div>
    </div>
    <div class="profile-actions">
      <button class="btn-primary" id="log-swap-btn">Log a Swap</button>
      ${isDemo
        ? `<button class="btn-ghost btn-full" data-nav="login">Sign In / Create Account</button>`
        : `<button class="btn-ghost btn-danger" id="logout-btn">Log Out</button>`}
    </div>
  </div>`;
}

function buildAboutScreen() {
  const sources = [
    { id: 1, authors: "UNEP", title: "Putting the Brakes on Fast Fashion", year: "2022" },
    { id: 2, authors: "Ellen MacArthur Foundation", title: "A New Textiles Economy", year: "2017" },
    { id: 3, authors: "Fashion Revolution", title: "Fashion Transparency Index", year: "2023" },
    { id: 4, authors: "World Resources Institute", title: "Apparel Industry Footprint", year: "2023" },
    { id: 5, authors: "Clean Clothes Campaign", title: "Living Wages in the Fashion Industry", year: "2022" },
    { id: 6, authors: "Statistics Canada", title: "Household Spending on Clothing", year: "2022" },
  ];
  return `<div class="screen-inner">
    <header class="top-bar top-bar-plain">
      <button class="icon-btn back-btn" id="back-btn">${SVG.back}</button>
      <h1 class="screen-title">About Re:Wear</h1>
    </header>
    <div class="about-wrap">
      <div class="sdg-hero">
        <div class="sdg-badge sdg-large"><span class="sdg-num">12</span><span class="sdg-txt">Responsible Consumption &amp; Production</span></div>
        <div class="sdg-desc"><p>Re:Wear is built in direct response to SDG 12: to promote sustainable consumption and production patterns, particularly in the fashion industry.</p></div>
      </div>
      <div class="about-section glass-card">
        <h2 class="about-section-title">Our Mission</h2>
        <p>Re:Wear is a peer-to-peer clothing swap platform for students. No money changes hands. Clothes stay in circulation. Landfill waste drops. It's fashion on a circular loop — not a linear throwaway.</p>
      </div>
      <div class="about-section glass-card">
        <h2 class="about-section-title">How Re:Wear Addresses the Issue</h2>
        <div class="essentials">
          <div class="essential-item">
            <span class="essential-num">1</span>
            <div><strong>Addressing real needs.</strong> Students are price-sensitive and trend-driven — two forces that make fast fashion appealing. Re:Wear gives students access to fresh pieces without spending money, removing the economic incentive to buy cheap, disposable clothing.</div>
          </div>
          <div class="essential-item">
            <span class="essential-num">2</span>
            <div><strong>Intended impact.</strong> Every swap reduces demand for new garment production, extending the life of clothing already in existence. At scale, this directly reduces the 92 million tonnes of textile waste generated globally each year.</div>
          </div>
          <div class="essential-item">
            <span class="essential-num">3</span>
            <div><strong>Ethical and appropriate.</strong> Unlike Depop or Vinted, Re:Wear is money-free — eliminating commercial pressure, resale exploitation, and the profit motive that drives overconsumption. It fills a gap those platforms leave open.</div>
          </div>
        </div>
      </div>
      <div class="about-section glass-card">
        <h2 class="about-section-title">Why Re:Wear is Different</h2>
        <p>Depop and Vinted are resale platforms — they still monetize clothing and can fuel trend cycles. Re:Wear operates on pure exchange: value for value, garment for garment. No pricing pressure. No profit motive. Just circulation.</p>
      </div>
      <div class="about-section">
        <h2 class="about-section-title">Works Cited</h2>
        <ol class="works-cited">
          ${sources.map(s=>`<li><span class="cite-authors">${s.authors}.</span> <em>${s.title}</em>. ${s.year}.</li>`).join('')}
        </ol>
      </div>
    </div>
  </div>`;
}

function buildLogSwapModal(_user) {
  return `<div class="modal-inner">
    <div class="modal-header"><h3>Log a Swap</h3><button class="icon-btn modal-close" id="modal-close">${SVG.close}</button></div>
    <div class="form-group"><label class="form-label">Item You Gave</label><input class="form-input" id="log-gave" placeholder="e.g. Denim Jacket"/></div>
    <div class="form-group"><label class="form-label">Item You Received</label><input class="form-input" id="log-received" placeholder="e.g. Ribbed Sweater"/></div>
    <div class="form-group"><label class="form-label">Swapped With</label><input class="form-input" id="log-with" placeholder="@username"/></div>
    <button class="btn-primary btn-full" id="log-swap-submit">Confirm Swap</button>
  </div>`;
}

function buildRateModal(username) {
  return `<div class="modal-inner">
    <div class="modal-header"><h3>Rate Your Swap</h3><button class="icon-btn modal-close" id="modal-close">${SVG.close}</button></div>
    <p class="modal-sub">How was your swap with <strong>${username}</strong>?</p>
    <div class="rate-stars" id="rate-stars">
      ${[1,2,3,4,5].map(i=>`<button class="rate-star" data-val="${i}">${SVG.starEmpty}</button>`).join('')}
    </div>
    <div class="form-group"><label class="form-label">Leave a comment (optional)</label><textarea class="form-input form-textarea" id="rate-comment" placeholder="Quick responder, item as described…"></textarea></div>
    <label class="check-label"><input type="checkbox" id="rate-anon"/> Post anonymously</label>
    <button class="btn-primary btn-full" id="rate-submit">Submit Review</button>
  </div>`;
}
