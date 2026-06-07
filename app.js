'use strict';

// ─── STATE ───────────────────────────────────────────────────────────────────
const STATE = {
  screen: 'loading',
  history: [],
  theme: localStorage.getItem('rw_theme') || 'dark',
  onboardingDone: sessionStorage.getItem('rw_onboarding') === 'done',
  auth: null,
  listings: [],
  saved: [],
  filter: 'All',
  sort: 'Newest',
  search: '',
  selectedListing: null,
  conversations: [],
  activeConv: null,
  matchListing: null,
};

// ─── INIT ─────────────────────────────────────────────────────────────────────
function init() {
  STATE.listings = [...LISTINGS_DATA];
  STATE.conversations = CONVERSATIONS_DATA.map(c => ({ ...c, messages: [...c.messages] }));
  applyTheme(STATE.theme);
  updateStatusTime();
  setInterval(updateStatusTime, 30000);
  injectNavIcons();
  navigate('loading');
  setTimeout(() => {
    const session = localStorage.getItem('rw_session');
    if (session) {
      const users = getUsers();
      const user = users[session];
      if (user) {
        STATE.auth = user;
        STATE.saved = user.savedItems || [];
      }
    }
    // Ensure a demo user exists so the demo credentials in the UI work out of the box.
    const users = getUsers();
    if (!users['maya.j']) {
      users['maya.j'] = {
        name: 'Maya J.', username: 'maya.j', location: 'Nepean, ON',
        swapScore: 4.8, reputation: 4.9, swapsMade: 23,
        waterSaved: 12000, co2Avoided: 15, savedItems: [],
        activeListings: [], completedSwaps: [], monthlyGoal: 4, monthlyProgress: 0,
        joinDate: 'May 2026', password: 'password'
      };
      saveUsers(users);
    }
    // Prefer showing the login screen first for unsigned users.
    // After login, onboarding will appear if required.
    if (!STATE.auth) {
      navigate('login');
    } else if (!STATE.onboardingDone) {
      navigate('onboarding');
    } else {
      navigate('home');
    }
  }, 2000);
}

// ─── USERS (localStorage) ────────────────────────────────────────────────────
function getUsers() {
  try { return JSON.parse(localStorage.getItem('rw_users') || '{}'); } catch { return {}; }
}
function saveUsers(users) { localStorage.setItem('rw_users', JSON.stringify(users)); }

function authSignup(name, username, password) {
  const users = getUsers();
  const key = username.toLowerCase().replace(/\s+/g, '.');
  if (users[key]) return { ok: false, msg: 'Username already taken.' };
  const user = {
    name, username: key, location: 'Nepean, ON',
    swapScore: 0, reputation: 0, swapsMade: 0,
    waterSaved: 0, co2Avoided: 0, savedItems: [],
    activeListings: [], completedSwaps: [],
    monthlyGoal: 4, monthlyProgress: 0,
    joinDate: new Date().toLocaleDateString('en-CA', { month: 'long', year: 'numeric' }),
    password
  };
  users[key] = user;
  saveUsers(users);
  localStorage.setItem('rw_session', key);
  STATE.auth = user;
  STATE.saved = [];
  return { ok: true };
}

function authLogin(username, password) {
  const users = getUsers();
  const key = username.toLowerCase().replace(/\s+/g, '.');
  const user = users[key];
  if (!user) return { ok: false, msg: 'Account not found.' };
  if (user.password !== password) return { ok: false, msg: 'Incorrect password.' };
  localStorage.setItem('rw_session', key);
  STATE.auth = user;
  STATE.saved = user.savedItems || [];
  return { ok: true };
}

function authLogout() {
  localStorage.removeItem('rw_session');
  STATE.auth = null;
  STATE.saved = [];
  STATE.history = [];
  navigate('login');
  showToast('Signed out successfully.');
}

function saveUserData() {
  if (!STATE.auth) return;
  STATE.auth.savedItems = STATE.saved;
  const users = getUsers();
  users[STATE.auth.username] = STATE.auth;
  saveUsers(users);
}

// ─── NAVIGATION ──────────────────────────────────────────────────────────────
const NO_NAV_SCREENS = ['loading','onboarding','login','signup','match'];
// Screens that should NOT push to history (so back doesn't loop)
const NO_HISTORY_SCREENS = ['loading','onboarding','login','signup'];

function navigate(screen, opts = {}) {
  const prev = STATE.screen;

  // Push previous screen to history unless it's a system screen or we're going back
  if (!opts.back && !NO_HISTORY_SCREENS.includes(prev) && prev !== screen) {
    STATE.history.push(prev);
    if (STATE.history.length > 20) STATE.history.shift(); // cap history
  }

  STATE.screen = screen;
  if (opts.listing) STATE.selectedListing = opts.listing;
  if (opts.conv)    STATE.activeConv = opts.conv;
  if (opts.match)   STATE.matchListing = opts.match;

  const wrap = document.getElementById('screens-wrap');
  const nav  = document.getElementById('bottom-nav');

  // Exit current screen
  const current = wrap.querySelector('.screen.active');
  if (current) {
    current.classList.remove('active');
    current.classList.add(opts.back ? '' : 'exit-left');
    setTimeout(() => { if (current.parentNode) current.remove(); }, 300);
  }

  // Build new screen
  const div = document.createElement('div');
  div.className = 'screen';
  div.innerHTML = renderScreen(screen);
  wrap.appendChild(div);
  requestAnimationFrame(() => requestAnimationFrame(() => div.classList.add('active')));

  // Nav bar
  if (NO_NAV_SCREENS.includes(screen)) {
    nav.classList.add('hidden');
  } else {
    nav.classList.remove('hidden');
    updateNavActive(screen);
  }

  bindScreen(screen, div);
  updateThemeToggle();
}

function navigateBack() {
  // Pop the last real screen from history
  let target = STATE.history.pop();
  // Skip over screens that shouldn't be back-navigated to
  while (target && NO_HISTORY_SCREENS.includes(target)) {
    target = STATE.history.pop();
  }
  // Safe fallback
  if (!target) target = 'home';
  navigate(target, { back: true });
}

function renderScreen(screen) {
  const u = STATE.auth;
  switch (screen) {
    case 'loading':   return buildLoadingScreen();
    case 'onboarding': return buildOnboardingScreen();
    case 'login':     return buildAuthScreen('login');
    case 'signup':    return buildAuthScreen('signup');
    case 'home':      return buildHomeScreen(STATE.listings.slice(0,8), u);
    case 'browse':    return buildBrowseScreen(STATE.listings, STATE.saved, STATE.filter, STATE.sort, STATE.search);
    case 'detail':    return STATE.selectedListing ? buildDetailScreen(STATE.selectedListing, STATE.saved) : buildBrowseScreen(STATE.listings, STATE.saved);
    case 'add':       return buildAddScreen();
    case 'messages':  return buildMessagesScreen(STATE.conversations);
    case 'chat':      return STATE.activeConv ? buildChatScreen(STATE.activeConv) : buildMessagesScreen(STATE.conversations);
    case 'match':     return buildMatchScreen(STATE.matchListing || STATE.listings[0], STATE.activeConv ? STATE.activeConv.withName : 'Sam W.');
    case 'profile':   return buildProfileScreen(u);
    case 'about':     return buildAboutScreen();
    default:          return buildHomeScreen(STATE.listings, u);
  }
}

function updateNavActive(screen) {
  const map = { home:'home', browse:'browse', add:'add', messages:'messages', profile:'profile' };
  document.querySelectorAll('.nav-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.tab === (map[screen] || screen));
  });
  const badge = document.getElementById('msg-badge');
  const unread = STATE.conversations.reduce((s,c) => s + (c.unread||0), 0);
  if (badge) { badge.textContent = unread; badge.classList.toggle('hidden', unread === 0); }
}

// ─── THEME ────────────────────────────────────────────────────────────────────
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  STATE.theme = theme;
  localStorage.setItem('rw_theme', theme);
}
function toggleTheme() {
  applyTheme(STATE.theme === 'dark' ? 'light' : 'dark');
  updateThemeToggle();
}
function updateThemeToggle() {
  document.querySelectorAll('#theme-toggle').forEach(btn => {
    btn.innerHTML = STATE.theme === 'dark' ? SVG.sun : SVG.moon;
  });
}

// ─── INJECT NAV ICONS ────────────────────────────────────────────────────────
function injectNavIcons() {
  const map = { home: SVG.home, browse: SVG.search, add: SVG.swap, messages: SVG.messages, profile: SVG.profile };
  Object.entries(map).forEach(([tab, icon]) => {
    const el = document.querySelector(`[data-tab="${tab}"] .nav-icon`);
    if (el) el.innerHTML = icon;
  });
}

// ─── STATUS TIME ─────────────────────────────────────────────────────────────
function updateStatusTime() {
  const el = document.getElementById('status-time');
  if (!el) return;
  const now = new Date();
  el.textContent = now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true }).replace(' AM','').replace(' PM','');
}

// ─── TOAST ────────────────────────────────────────────────────────────────────
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg; t.classList.remove('hidden');
  requestAnimationFrame(() => { t.classList.add('show'); });
  setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.classList.add('hidden'), 300); }, 2400);
}

// ─── MODAL ────────────────────────────────────────────────────────────────────
function openModal(html) {
  const overlay = document.getElementById('modal-overlay');
  const content = document.getElementById('modal-content');
  content.innerHTML = html;
  overlay.classList.remove('hidden');
  requestAnimationFrame(() => overlay.classList.add('active'));
  bindModal(content);
}
function closeModal() {
  const overlay = document.getElementById('modal-overlay');
  overlay.classList.remove('active');
  setTimeout(() => overlay.classList.add('hidden'), 300);
}
function bindModal(content) {
  content.querySelector('#modal-close')?.addEventListener('click', closeModal);
  document.getElementById('modal-overlay').addEventListener('click', e => {
    if (e.target === document.getElementById('modal-overlay')) closeModal();
  });
  // Log swap submit
  content.querySelector('#log-swap-submit')?.addEventListener('click', () => {
    const gave     = content.querySelector('#log-gave')?.value.trim();
    const received = content.querySelector('#log-received')?.value.trim();
    const with_    = content.querySelector('#log-with')?.value.trim();
    if (!gave || !received) { showToast('Fill in both items.'); return; }
    if (STATE.auth) {
      STATE.auth.swapsMade = (STATE.auth.swapsMade || 0) + 1;
      STATE.auth.monthlyProgress = (STATE.auth.monthlyProgress || 0) + 1;
      const env = ENV_SAVINGS['Tops'];
      STATE.auth.waterSaved = (STATE.auth.waterSaved || 0) + env.water;
      STATE.auth.co2Avoided = (STATE.auth.co2Avoided || 0) + env.co2;
      STATE.auth.completedSwaps = STATE.auth.completedSwaps || [];
      STATE.auth.completedSwaps.unshift({ item: gave, with: with_ || 'Someone', date: 'Today' });
      saveUserData();
    }
    closeModal();
    showToast('Swap logged! Nice work 🌿');
    if (STATE.screen === 'profile') navigate('profile');
  });
  // Rate stars
  const rateStars = content.querySelectorAll('.rate-star');
  let rateVal = 0;
  rateStars.forEach(btn => {
    btn.addEventListener('click', () => {
      rateVal = parseInt(btn.dataset.val);
      rateStars.forEach((s,i) => { s.classList.toggle('active', i < rateVal); s.innerHTML = i < rateVal ? SVG.star : SVG.starEmpty; });
    });
  });
  content.querySelector('#rate-submit')?.addEventListener('click', () => {
    closeModal(); showToast('Review submitted. Thanks!');
  });
}

// ─── SCREEN BINDINGS ─────────────────────────────────────────────────────────
function bindScreen(screen, el) {
  // Global: theme toggle, back btn, nav data-nav links
  el.querySelectorAll('#theme-toggle').forEach(b => b.addEventListener('click', toggleTheme));
  el.querySelector('#back-btn')?.addEventListener('click', () => navigateBack());
  el.querySelectorAll('[data-nav]').forEach(b => b.addEventListener('click', () => navigate(b.dataset.nav)));

  switch(screen) {
    case 'onboarding':  bindOnboarding(el);  break;
    case 'login':
    case 'signup':      bindAuth(el, screen); break;
    case 'home':        bindHome(el);         break;
    case 'browse':      bindBrowse(el);       break;
    case 'detail':      bindDetail(el);       break;
    case 'add':         bindAdd(el);          break;
    case 'messages':    bindMessages(el);     break;
    case 'chat':        bindChat(el);         break;
    case 'match':       bindMatch(el);        break;
    case 'profile':     bindProfile(el);      break;
  }
}

// ─── ONBOARDING ───────────────────────────────────────────────────────────────
function bindOnboarding(el) {
  let idx = 0;
  const slides = el.querySelectorAll('.ob-slide');
  const dots   = el.querySelectorAll('.ob-dot');
  const nextBtn = el.querySelector('#ob-next');

  function goTo(i) {
    const prevIdx = idx;
    slides[prevIdx].classList.remove('active');
    slides[prevIdx].classList.add('exit-left');
    dots[prevIdx].classList.remove('active');
    idx = i;
    slides[idx].classList.add('active');
    dots[idx].classList.add('active');
    nextBtn.textContent = idx === slides.length - 1 ? 'Get Started' : 'Next';
    setTimeout(() => slides[prevIdx].classList.remove('exit-left'), 350);
  }

  nextBtn.addEventListener('click', () => {
    if (idx < slides.length - 1) { goTo(idx + 1); }
    else { finishOnboarding(); }
  });
  el.querySelector('#ob-skip')?.addEventListener('click', finishOnboarding);
  dots.forEach((d,i) => d.addEventListener('click', () => goTo(i)));
}

function finishOnboarding() {
  sessionStorage.setItem('rw_onboarding', 'done');
  STATE.onboardingDone = true;
  STATE.history = [];
  navigate(STATE.auth ? 'home' : 'login');
}

// ─── AUTH ─────────────────────────────────────────────────────────────────────
function bindAuth(el, mode) {
  el.querySelector('#auth-submit')?.addEventListener('click', () => {
    const userEl = el.querySelector('#auth-user');
    const passEl = el.querySelector('#auth-pass');
    const nameEl = el.querySelector('#auth-name');
    const errEl  = el.querySelector('#auth-error');
    const user = userEl?.value.trim();
    const pass = passEl?.value;
    const name = nameEl?.value.trim();
    errEl.classList.add('hidden');
    if (!user || !pass) { errEl.textContent = 'Please fill in all fields.'; errEl.classList.remove('hidden'); return; }
    const result = mode === 'signup' ? authSignup(name || user, user, pass) : authLogin(user, pass);
    if (!result.ok) { errEl.textContent = result.msg; errEl.classList.remove('hidden'); return; }
    navigate('home');
    showToast(mode === 'signup' ? `Welcome to Re:Wear, ${STATE.auth.name}! 🌿` : `Welcome back, ${STATE.auth.name}!`);
  });
  el.querySelector('#auth-toggle')?.addEventListener('click', () => navigate(mode === 'login' ? 'signup' : 'login'));
  el.querySelectorAll('.form-input').forEach(inp => inp.addEventListener('keydown', e => { if (e.key === 'Enter') el.querySelector('#auth-submit')?.click(); }));
}

// ─── HOME ─────────────────────────────────────────────────────────────────────
function bindHome(el) {
  bindListingCards(el);
  animateCounters(el);
}

// ─── BROWSE ───────────────────────────────────────────────────────────────────
function bindBrowse(el) {
  bindListingCards(el);

  el.querySelector('#search-input')?.addEventListener('input', e => {
    STATE.search = e.target.value;
    refreshBrowseGrid(el);
  });
  el.querySelector('#clear-search')?.addEventListener('click', () => {
    STATE.search = '';
    navigate('browse');
  });
  el.querySelectorAll('.filter-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      STATE.filter = chip.dataset.filter;
      navigate('browse');
    });
  });
  el.querySelector('#sort-select')?.addEventListener('change', e => {
    STATE.sort = e.target.value;
    navigate('browse');
  });
}

function refreshBrowseGrid(el) {
  const grid = el.querySelector('#listings-grid');
  if (!grid) return;
  let shown = STATE.filter === 'All' ? STATE.listings : STATE.listings.filter(l => l.category === STATE.filter);
  if (STATE.search) shown = shown.filter(l => l.name.toLowerCase().includes(STATE.search.toLowerCase()) || l.brand.toLowerCase().includes(STATE.search.toLowerCase()));
  if (STATE.sort === 'Most Wanted') shown = [...shown].sort((a,b) => b.swapScore - a.swapScore);
  grid.innerHTML = shown.length ? shown.map(l => buildListingCard(l, STATE.saved)).join('') : `<div class="empty-state"><p>No items found.</p></div>`;
  bindListingCards(el);
}

// ─── LISTING CARDS (shared) ───────────────────────────────────────────────────
function bindListingCards(el) {
  el.querySelectorAll('.listing-card').forEach(card => {
    card.addEventListener('click', e => {
      if (e.target.closest('.save-btn')) return;
      const id = parseInt(card.dataset.id);
      const listing = STATE.listings.find(l => l.id === id);
      if (listing) navigate('detail', { listing });
    });
  });
  el.querySelectorAll('.save-btn').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const id = parseInt(btn.dataset.id);
      toggleSave(id);
      btn.classList.toggle('saved', STATE.saved.includes(id));
      btn.innerHTML = STATE.saved.includes(id) ? SVG.heartFilled : SVG.heart;
    });
  });
  el.querySelectorAll('.similar-card').forEach(card => {
    card.addEventListener('click', () => {
      const id = parseInt(card.dataset.id);
      const listing = STATE.listings.find(l => l.id === id);
      if (listing) navigate('detail', { listing });
    });
  });
}

function toggleSave(id) {
  const idx = STATE.saved.indexOf(id);
  if (idx === -1) { STATE.saved.push(id); showToast('Saved to watchlist ♥'); }
  else { STATE.saved.splice(idx, 1); showToast('Removed from watchlist'); }
  saveUserData();
}

// ─── DETAIL ───────────────────────────────────────────────────────────────────
function bindDetail(el) {
  bindListingCards(el);
  el.querySelectorAll('.save-btn, .btn-save-later').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = parseInt(btn.dataset.id);
      toggleSave(id);
      el.querySelectorAll('.save-btn,.btn-save-later').forEach(b => {
        if (parseInt(b.dataset.id) === id) {
          b.classList.toggle('saved', STATE.saved.includes(id));
          if (b.classList.contains('save-btn')) b.innerHTML = STATE.saved.includes(id) ? SVG.heartFilled : SVG.heart;
        }
      });
    });
  });
  el.querySelector('.btn-request-swap')?.addEventListener('click', () => {
    const id = parseInt(el.querySelector('.btn-request-swap').dataset.id);
    const listing = STATE.listings.find(l => l.id === id);
    // Find or create conversation
    let conv = STATE.conversations.find(c => c.aboutItemId === id);
    if (!conv) {
      conv = {
        id: 'conv_' + Date.now(), withUser: listing.lister, withName: listing.listerName,
        withBio: `${listing.swapCount} swaps completed`, aboutItemId: id,
        state: 'inquiry', unread: 0, lastMessage: '', time: 'Just now', messages: []
      };
      STATE.conversations.unshift(conv);
    }
    STATE.activeConv = conv;
    navigate('match', { match: listing });
  });
}

// ─── ADD LISTING ──────────────────────────────────────────────────────────────
function bindAdd(el) {
  const previewEl = el.querySelector('#add-preview');
  const fields = { category: '', brand: '', name: '', size: '', condition: '', tags: [] };

  function updatePreview() {
    if (!fields.name && !fields.brand) { previewEl.innerHTML = '<p style="color:var(--text3);font-size:13px">Fill in details to preview.</p>'; return; }
    const mockListing = {
      id: 0, name: fields.name || 'Item Name', brand: fields.brand || 'Brand',
      category: fields.category || 'Tops', size: fields.size || '—',
      condition: CONDITIONS[parseInt(fields.condition)] || 'Good', conditionIndex: parseInt(fields.condition) || 2,
      lister: STATE.auth?.username || 'you', listerName: STATE.auth?.name || 'You',
      swapScore: 0, reputation: 0, swapCount: 0,
      styleTags: fields.tags, swapNote: el.querySelector('#add-note')?.value || '',
      added: new Date().toISOString().split('T')[0]
    };
    previewEl.innerHTML = buildListingCard(mockListing, []);
  }

  ['#add-category','#add-brand','#add-name','#add-size','#add-condition'].forEach(sel => {
    el.querySelector(sel)?.addEventListener('input', e => {
      const key = sel.replace('#add-','');
      fields[key] = e.target.value;
      updatePreview();
    });
  });
  el.querySelector('#add-note')?.addEventListener('input', updatePreview);
  el.querySelectorAll('.tag-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      chip.classList.toggle('active');
      const tag = chip.dataset.tag;
      const idx = fields.tags.indexOf(tag);
      if (idx === -1) fields.tags.push(tag); else fields.tags.splice(idx, 1);
      updatePreview();
    });
  });
  el.querySelector('#add-submit')?.addEventListener('click', () => {
    const name = el.querySelector('#add-name')?.value.trim();
    const brand = el.querySelector('#add-brand')?.value.trim();
    const category = el.querySelector('#add-category')?.value;
    const size = el.querySelector('#add-size')?.value.trim();
    const condIdx = parseInt(el.querySelector('#add-condition')?.value);
    if (!name || !brand || !category || !size || isNaN(condIdx)) {
      showToast('Please fill in all fields.'); return;
    }
    const newListing = {
      id: Date.now(), name, brand, category, size,
      condition: CONDITIONS[condIdx], conditionIndex: condIdx,
      lister: STATE.auth?.username || 'you', listerName: STATE.auth?.name || 'You',
      swapScore: 0, reputation: 0, swapCount: 0,
      styleTags: [...fields.tags],
      swapNote: el.querySelector('#add-note')?.value || '',
      added: new Date().toISOString().split('T')[0]
    };
    STATE.listings.unshift(newListing);
    if (STATE.auth) {
      STATE.auth.activeListings = STATE.auth.activeListings || [];
      STATE.auth.activeListings.unshift(newListing);
      saveUserData();
    }
    showToast('Listing added. Nice one. 🌿');
    setTimeout(() => navigate('browse'), 600);
  });
}

// ─── MESSAGES ─────────────────────────────────────────────────────────────────
function bindMessages(el) {
  el.querySelectorAll('.conv-item').forEach(item => {
    item.addEventListener('click', () => {
      const id = item.dataset.convId;
      const conv = STATE.conversations.find(c => c.id === id);
      if (!conv) return;
      conv.unread = 0;
      STATE.activeConv = conv;
      navigate('chat');
    });
  });
}

// ─── CHAT ─────────────────────────────────────────────────────────────────────
function bindChat(el) {
  const conv = STATE.activeConv;
  if (!conv) return;
  const messagesEl = el.querySelector('#chat-messages');
  if (messagesEl) messagesEl.scrollTop = messagesEl.scrollHeight;

  function sendMessage(text) {
    if (!text.trim()) return;
    conv.messages.push({ from: 'me', text, time: 'Just now' });
    conv.lastMessage = text;
    conv.time = 'Just now';
    const msgDiv = document.createElement('div');
    msgDiv.className = 'msg-row msg-me anim-up';
    msgDiv.innerHTML = `<div class="msg-bubble bubble-me">${text}<span class="msg-time">Just now</span></div>`;
    messagesEl?.appendChild(msgDiv);
    if (messagesEl) messagesEl.scrollTop = messagesEl.scrollHeight;
    const inp = el.querySelector('#chat-input');
    if (inp) inp.value = '';
    // Simulate reply after 1.2s
    setTimeout(() => simulateReply(conv, messagesEl), 1200);
  }

  el.querySelector('#send-btn')?.addEventListener('click', () => {
    sendMessage(el.querySelector('#chat-input')?.value || '');
  });
  el.querySelector('#chat-input')?.addEventListener('keydown', e => {
    if (e.key === 'Enter') sendMessage(e.target.value);
  });
  el.querySelectorAll('.qr-chip').forEach(chip => {
    chip.addEventListener('click', () => sendMessage(chip.dataset.reply));
  });
}

function simulateReply(conv, messagesEl) {
  // Pick a reply based on what the user last said
  const lastMsg = (conv.messages.filter(m => m.from === 'me').slice(-1)[0]?.text || '').toLowerCase();

  let text;
  if (lastMsg.includes('condition') || lastMsg.includes('worn') || lastMsg.includes('damage')) {
    text = "It's in great shape — I'd say a solid 8/10. No visible wear, only tried on a couple of times.";
  } else if (lastMsg.includes('available') || lastMsg.includes('still')) {
    text = "Yes, still available! Are you interested in a swap?";
  } else if (lastMsg.includes('size') || lastMsg.includes('fit') || lastMsg.includes('measurements')) {
    text = "It fits true to size — I'd say standard sizing. What size are you usually?";
  } else if (lastMsg.includes('swap') || lastMsg.includes('trade') || lastMsg.includes('exchange') || lastMsg.includes('interested')) {
    text = "I'm open to it! What did you have in mind to swap?";
  } else if (lastMsg.includes('meet') || lastMsg.includes('where') || lastMsg.includes('nepean') || lastMsg.includes('location')) {
    text = "I'm in Nepean too! The library on Centrepointe works for me, or the Sportsplex. What's easier for you?";
  } else if (lastMsg.includes('when') || lastMsg.includes('time') || lastMsg.includes('saturday') || lastMsg.includes('thursday') || lastMsg.includes('weekend')) {
    text = "Weekend works best for me — Saturday afternoon?";
  } else if (lastMsg.includes('confirm') || lastMsg.includes('deal') || lastMsg.includes('perfect') || lastMsg.includes('sounds good')) {
    text = "Swap confirmed! 🤝 See you then — really glad we could make this work.";
    conv.state = 'confirmed';
  } else if (lastMsg.includes('photo') || lastMsg.includes('picture') || lastMsg.includes('pic')) {
    text = "I don't have photos uploaded yet but I can describe it — honestly it's in really good shape.";
  } else if (lastMsg.includes('brand') || lastMsg.includes('make') || lastMsg.includes('label')) {
    text = `It's from ${conv.withBio.includes('swaps') ? 'a solid brand' : 'a great label'} — good quality, holds up well.`;
  } else {
    // Fallback progression based on conversation state
    const fallbacks = {
      inquiry:   "Thanks for reaching out! Still available — what were you thinking of swapping?",
      offer:     "That sounds like a fair trade to me. Want to figure out a meetup?",
      agreed:    "Great! Let's sort out a time and place to exchange.",
      confirmed: "All set — looking forward to it! 🌿",
      completed: "Swap complete! Hope you enjoy it as much as I did."
    };
    text = fallbacks[conv.state] || "Sounds good!";
  }

  conv.messages.push({ from: 'them', text, time: 'Just now' });
  conv.lastMessage = text;

  if (messagesEl) {
    const msgDiv = document.createElement('div');
    msgDiv.className = 'msg-row msg-them anim-up';
    msgDiv.innerHTML = `${avatarPlaceholder(conv.withName,'xs')}<div class="msg-bubble bubble-them">${text}<span class="msg-time">Just now</span></div>`;
    messagesEl.appendChild(msgDiv);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  // Advance trade state only on agreement keywords
  const steps = ['inquiry','offer','agreed','confirmed','completed'];
  const idx = steps.indexOf(conv.state);
  if (idx < steps.length - 1 &&
      (lastMsg.includes('sounds good') || lastMsg.includes('deal') || lastMsg.includes('confirm') || lastMsg.includes('perfect') || lastMsg.includes('swap confirmed'))) {
    conv.state = steps[idx + 1];
  }
}

// ─── MATCH ────────────────────────────────────────────────────────────────────
function bindMatch(el) {
  el.querySelector('#match-dm')?.addEventListener('click', () => {
    if (STATE.activeConv) navigate('chat');
    else navigate('messages');
  });
  el.querySelector('#match-back')?.addEventListener('click', () => navigate('browse'));
  el.querySelectorAll('.qr-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      if (STATE.activeConv) {
        STATE.activeConv.messages.push({ from: 'me', text: chip.dataset.reply, time: 'Just now' });
      }
      navigate('chat');
    });
  });
}

// ─── PROFILE ──────────────────────────────────────────────────────────────────
function bindProfile(el) {
  el.querySelector('#log-swap-btn')?.addEventListener('click', () => openModal(buildLogSwapModal(STATE.auth)));
  el.querySelector('#logout-btn')?.addEventListener('click', authLogout);
  el.querySelector('#open-about')?.addEventListener('click', () => navigate('about'));
  animateCounters(el);
  animateBars(el);
}

// ─── ANIMATE COUNTERS ─────────────────────────────────────────────────────────
function animateCounters(el) {
  el.querySelectorAll('[data-count]').forEach(el => {
    const raw = el.textContent.replace(/[^\d.]/g,'');
    const num = parseFloat(raw);
    if (!num || isNaN(num)) return;
    const dur = 900; const startTime = performance.now();
    const suffix = el.textContent.replace(/[\d.,]/g,'');
    function step(now) {
      const p = Math.min((now - startTime) / dur, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      const val = num * ease;
      el.textContent = (Number.isInteger(num) ? Math.round(val).toLocaleString() : val.toFixed(1)) + suffix;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });
}

function animateBars(el) {
  el.querySelectorAll('.rep-fill, .goal-fill').forEach(bar => {
    const target = bar.style.width;
    bar.style.width = '0%';
    requestAnimationFrame(() => requestAnimationFrame(() => { bar.style.width = target; }));
  });
}

// ─── NAV CLICK HANDLERS (delegated — runs after DOMContentLoaded) ────────────
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('bottom-nav')?.addEventListener('click', e => {
    const btn = e.target.closest('.nav-btn');
    if (btn && btn.dataset.tab) navigate(btn.dataset.tab);
  });
});

document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// ─── START ────────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', init);



