/* ==========================================================================
   ShramikSetu (श्रमिक सेतु) - Natural Voice & Clean UI
   ========================================================================== */

(function () {
  'use strict';

  // Global State
  const state = {
    lang: 'hi',
    currentRole: 'worker', // 'worker', 'contractor'
    currentCityId: 'delhi_ncr',
    selectedTrade: 'all',
    radarRadiusKm: 5,
    appliedSites: [],
    customSquad: {
      mason: 1,
      beldar: 2,
      painter: 0,
      carpenter: 0
    },
    complaints: [
      {
        id: 'GRV-784210',
        type: 'मजदूरी में अनुचित कटौती (Unfair Wage Cut)',
        site: 'शर्मा निवास निर्माण / आलोक शर्मा',
        desc: 'पूरे 8 घंटे काम करने के बाद 100 रुपये कम दिए गए।',
        status: '🔍 जांच जारी है (Under Review)',
        time: 'आज दोपहर 2:30 बजे',
        statusColor: '#F59E0B'
      }
    ],
    activeTab: 'ongoing_sites', // 'ongoing_sites', 'wage_matrix', 'safety_hub', 'file_complaint'
    mapInstance: null,
    mapMarkers: [],
    radarCircle: null,
    routeLine: null,
    isSpeaking: false
  };

  // Robust Voice Assistant Engine
  function speakText(text) {
    if (!text) return;

    // Clean any unwanted technical terms if present
    const cleanText = text.replace(/सेग्रिगेशन\s*\d*[:\-]?\s*/gi, '').replace(/segregation\s*\d*[:\-]?\s*/gi, '');

    // Live Visual Caption Bar
    showLiveCaption(cleanText);

    if (!('speechSynthesis' in window)) {
      showToast('Speech synthesis not supported on this browser.');
      return;
    }

    try {
      window.speechSynthesis.cancel(); // Stop any pending speech

      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.lang = state.lang === 'hi' ? 'hi-IN' : 'en-IN';
      utterance.rate = 0.90;
      utterance.pitch = 1.0;

      // Select natural Hindi voice if available
      const voices = window.speechSynthesis.getVoices();
      const preferredVoice = voices.find(v => (state.lang === 'hi' && v.lang.includes('hi')) || (state.lang === 'en' && (v.lang.includes('en-IN') || v.lang.includes('en-GB'))));
      if (preferredVoice) {
        utterance.voice = preferredVoice;
      }

      utterance.onstart = () => {
        state.isSpeaking = true;
        document.querySelectorAll('.voice-speak-btn').forEach(btn => btn.classList.add('speaking'));
      };

      utterance.onend = () => {
        state.isSpeaking = false;
        document.querySelectorAll('.voice-speak-btn').forEach(btn => btn.classList.remove('speaking'));
        setTimeout(hideLiveCaption, 2500);
      };

      utterance.onerror = (e) => {
        console.warn('SpeechSynthesis error:', e);
        state.isSpeaking = false;
        document.querySelectorAll('.voice-speak-btn').forEach(btn => btn.classList.remove('speaking'));
      };

      window.speechSynthesis.speak(utterance);
      showToast('🔊 बोलकर सुनाया जा रहा है');
    } catch (err) {
      console.error('Speech synthesis execution failed:', err);
    }
  }

  // Expose globally to window
  window.speakText = speakText;

  function showLiveCaption(text) {
    let captionEl = document.getElementById('voice-live-caption');
    if (!captionEl) {
      captionEl = document.createElement('div');
      captionEl.id = 'voice-live-caption';
      captionEl.className = 'voice-live-caption';
      document.body.appendChild(captionEl);
    }

    captionEl.innerHTML = `
      <div class="voice-caption-text">
        <span style="font-size: 1.3rem; animation: pulse-ring 1s infinite;">🔊</span>
        <div>
          <small style="color: var(--vibrant-amber); font-weight: 800;">आवाज़ सहायक (Voice Assistant):</small><br>
          <span style="font-size: 0.95rem; line-height: 1.4;">${text}</span>
        </div>
      </div>
      <button onclick="window.speechSynthesis.cancel(); document.getElementById('voice-live-caption').classList.remove('active');" style="background: rgba(255,255,255,0.15); border: none; color: #fff; padding: 4px 8px; border-radius: 4px; cursor: pointer; font-weight: bold;">
        ✕ बंद करें
      </button>
    `;
    captionEl.classList.add('active');
  }

  function hideLiveCaption() {
    const captionEl = document.getElementById('voice-live-caption');
    if (captionEl) captionEl.classList.remove('active');
  }

  // Preload browser voices
  if ('speechSynthesis' in window) {
    window.speechSynthesis.onvoiceschanged = () => {
      window.speechSynthesis.getVoices();
    };
  }

  // Initialize App
  function initApp() {
    renderVoiceMasterBar();
    renderHeader();
    renderHeroBanner();
    initMap();
    renderTabs();
    renderTabContent();
    setupEventListeners();
  }

  // 1. Top Voice Master Bar
  function renderVoiceMasterBar() {
    const barEl = document.getElementById('voice-master-bar');
    if (!barEl) return;

    barEl.innerHTML = `
      <div class="voice-master-info">
        <span class="voice-pulse-icon">📢</span>
        <span>${state.lang === 'hi' ? 'आवाज़ सहायता चालू है: किसी भी बटन पर "🔊 बोलकर सुनें" दबाएं।' : 'Voice Assistant Active: Tap "🔊 Listen" on any card.'}</span>
      </div>
      <div style="display: flex; gap: 0.5rem;">
        <button class="voice-speak-btn" onclick="window.shramikApp.speakPageSummary()">
          🔊 ${state.lang === 'hi' ? 'पूरा पेज बोलकर समझाएं' : 'Read Page Aloud'}
        </button>
      </div>
    `;
  }

  // 2. Navigation Header
  function renderHeader() {
    const headerEl = document.getElementById('app-header');
    if (!headerEl) return;

    const isWorker = state.currentRole === 'worker';

    headerEl.innerHTML = `
      <div class="header-container">
        <a href="#" class="brand">
          <div class="brand-icon">🏗️</div>
          <div class="brand-info">
            <h1>श्रमिक सेतु <span>ShramikSetu</span></h1>
            <span class="tagline">${state.lang === 'hi' ? 'डिजिटल लेबर चौक व उचित दिहाड़ी मंच' : 'India\'s Digital Labour Chowk'}</span>
          </div>
        </a>

        <!-- Role Switcher -->
        <div class="role-toggle-group">
          <button class="role-btn ${isWorker ? 'active' : ''}" onclick="window.shramikApp.setRole('worker')">
            🪓 ${state.lang === 'hi' ? 'मज़दूर / कारीगर' : 'Worker'}
          </button>
          <button class="role-btn ${!isWorker ? 'active' : ''}" onclick="window.shramikApp.setRole('contractor')">
            👷 ${state.lang === 'hi' ? 'ठेकेदार / मालिक' : 'Contractor'}
          </button>
        </div>

        <!-- City Switcher & Quick Auth -->
        <div style="display: flex; align-items: center; gap: 0.6rem; flex-wrap: wrap;">
          <select class="city-select" id="city-selector" onchange="window.shramikApp.changeCity(this.value)">
            <option value="delhi_ncr" ${state.currentCityId === 'delhi_ncr' ? 'selected' : ''}>📍 Delhi NCR (दिल्ली)</option>
            <option value="mumbai" ${state.currentCityId === 'mumbai' ? 'selected' : ''}>📍 Mumbai (मुंबई)</option>
            <option value="bengaluru" ${state.currentCityId === 'bengaluru' ? 'selected' : ''}>📍 Bengaluru (बेंगलुरु)</option>
          </select>

          <button class="btn btn-secondary btn-sm" onclick="window.shramikApp.toggleLanguage()">
            ${state.lang === 'hi' ? 'English' : 'हिन्दी'}
          </button>

          <button class="btn btn-primary btn-sm" onclick="window.shramikApp.openAuthModal()">
            📱 ${state.lang === 'hi' ? 'सत्यापन / लॉगिन' : 'Login / e-KYC'}
          </button>
        </div>
      </div>
    `;
  }

  // 3. Hero Section
  function renderHeroBanner() {
    const heroEl = document.getElementById('hero-section');
    if (!heroEl) return;

    const isWorker = state.currentRole === 'worker';
    const city = SHRAMIK_DATA.cities[state.currentCityId];

    heroEl.innerHTML = `
      <div class="hero-banner-vibrant">
        <div class="hero-content">
          <div style="display: flex; gap: 0.5rem; margin-bottom: 0.5rem; flex-wrap: wrap;">
            <span class="badge-tag badge-green">✓ ई-श्रम व आधार प्रमाणित</span>
            <span class="badge-tag badge-pink">🛡️ महिला सुरक्षा कवर्ड</span>
            <span class="badge-tag badge-saffron">📍 ${city.name}</span>
          </div>
          <h2>${isWorker ? 'आज के चल रहे निर्माण कार्य — तुरंत काम पाएं' : 'सत्यापित कारीगर व मजदूर सीधे ऑनलाइन बुक करें'}</h2>
          <p>${isWorker ? 'चौराहे पर खड़े होने की जरूरत नहीं। पसंदीदा निर्माण साइट्स पर दिहाड़ी देखें, काम स्वीकार करें और समय पर भुगतान पाएं।' : 'पारदर्शी सरकारी दरों पर राजमिस्त्री, बेलदार, पेंटर व बढ़ई बुक करें। सुबह की हाजिरी और आसान शाम का UPI भुगतान।'}</p>
        </div>

        <button class="voice-speak-btn" style="padding: 0.65rem 1.1rem; font-size: 0.9rem;" onclick="window.shramikApp.speakHero()">
          🔊 ${state.lang === 'hi' ? 'यहाँ क्या करना है? सुनें' : 'Listen Guide'}
        </button>
      </div>
    `;
  }

  // 4. Tab Navigation (Clean & Natural Hindi Labels)
  function renderTabs() {
    const tabNavEl = document.getElementById('tab-nav-container');
    if (!tabNavEl) return;

    const isWorker = state.currentRole === 'worker';

    if (isWorker) {
      tabNavEl.innerHTML = `
        <div class="tab-nav">
          <button class="tab-btn ${state.activeTab === 'ongoing_sites' ? 'active' : ''}" onclick="window.shramikApp.switchTab('ongoing_sites')">
            🏗️ चल रहे निर्माण कार्य
          </button>
          <button class="tab-btn ${state.activeTab === 'wage_matrix' ? 'active' : ''}" onclick="window.shramikApp.switchTab('wage_matrix')">
            📊 दैनिक मजदूरी दरें
          </button>
          <button class="tab-btn ${state.activeTab === 'safety_hub' ? 'active' : ''}" onclick="window.shramikApp.switchTab('safety_hub')">
            🛡️ महिला सुरक्षा व SOS
          </button>
          <button class="tab-btn ${state.activeTab === 'file_complaint' ? 'active' : ''}" onclick="window.shramikApp.switchTab('file_complaint')">
            📢 ऑनलाइन शिकायत दर्ज करें (${state.complaints.length})
          </button>
        </div>
      `;
    } else {
      tabNavEl.innerHTML = `
        <div class="tab-nav">
          <button class="tab-btn ${state.activeTab === 'hire_workers' ? 'active' : ''}" onclick="window.shramikApp.switchTab('hire_workers')">
            👷 उपलब्ध कारीगर
          </button>
          <button class="tab-btn ${state.activeTab === 'squad_builder' ? 'active' : ''}" onclick="window.shramikApp.switchTab('squad_builder')">
            🛠️ कस्टम टीम बनाएं
          </button>
          <button class="tab-btn ${state.activeTab === 'wage_matrix' ? 'active' : ''}" onclick="window.shramikApp.switchTab('wage_matrix')">
            📊 दिहाड़ी मैट्रिक्स
          </button>
          <button class="tab-btn ${state.activeTab === 'safety_hub' ? 'active' : ''}" onclick="window.shramikApp.switchTab('safety_hub')">
            🛡️ साइट सुरक्षा नियम
          </button>
        </div>
      `;
    }
  }

  // 5. Render Tab Content
  function renderTabContent() {
    const contentEl = document.getElementById('tab-content-area');
    if (!contentEl) return;

    if (state.currentRole === 'worker') {
      if (state.activeTab === 'ongoing_sites') renderOngoingSitesTab(contentEl);
      else if (state.activeTab === 'wage_matrix') renderWageMatrixTab(contentEl);
      else if (state.activeTab === 'safety_hub') renderSafetyHubTab(contentEl);
      else if (state.activeTab === 'file_complaint') renderFileComplaintTab(contentEl);
    } else {
      if (state.activeTab === 'hire_workers') renderHireWorkersForContractors(contentEl);
      else if (state.activeTab === 'squad_builder') renderSquadBuilder(contentEl);
      else if (state.activeTab === 'wage_matrix') renderWageMatrixTab(contentEl);
      else if (state.activeTab === 'safety_hub') renderSafetyHubTab(contentEl);
    }
  }

  // FEATURE 1: Ongoing Active Construction Sites
  function renderOngoingSitesTab(container) {
    const city = SHRAMIK_DATA.cities[state.currentCityId];
    const sites = city.ongoingSites || [];

    container.innerHTML = `
      <div class="card">
        <div class="card-header">
          <div class="card-title">
            <span>🏗️</span> <span>चल रहे निर्माण कार्य (Ongoing Construction Sites)</span>
          </div>
          <button class="voice-speak-btn" onclick="window.shramikApp.speakSitesOverview()">
            🔊 सभी चालू काम सुनें
          </button>
        </div>

        <p style="font-size: 0.85rem; color: var(--text-light); margin-bottom: 1rem;">
          अपनी पसंद और हुनर (राजमिस्त्री, बेलदार, पेंटर आदि) के अनुसार साइट चुनें और सीधे काम पर रिपोर्ट करें:
        </p>

        <!-- Trade Filter Bar -->
        <div style="display: flex; gap: 0.4rem; overflow-x: auto; padding-bottom: 0.5rem; margin-bottom: 0.85rem;">
          <button class="btn ${state.selectedTrade === 'all' ? 'btn-primary' : 'btn-secondary'} btn-sm" onclick="window.shramikApp.filterTrade('all')">
            🌟 सभी कार्य (All)
          </button>
          ${SHRAMIK_DATA.trades.map(t => `
            <button class="btn ${state.selectedTrade === t.id ? 'btn-primary' : 'btn-secondary'} btn-sm" onclick="window.shramikApp.filterTrade('${t.id}')">
              ${t.icon} ${t.nameHindi.split(' ')[0]}
            </button>
          `).join('')}
        </div>

        <div id="sites-list">
          ${sites.map(site => {
            const isApplied = state.appliedSites.includes(site.id);
            return `
              <div class="site-card" id="card-${site.id}">
                <div class="site-card-header">
                  <div>
                    <h3 class="site-title">${site.titleHindi}</h3>
                    <div style="font-size: 0.825rem; color: var(--text-light);">ठेकेदार: <strong>${site.contractorName}</strong></div>
                  </div>
                  <button class="voice-speak-btn" onclick="window.shramikApp.speakSite('${site.id}')">
                    🔊 बोलकर सुनें
                  </button>
                </div>

                <div class="site-landmark">
                  <span>📍 लैंडमार्क:</span> <strong>${site.reportingLandmarkHindi}</strong> (${site.distanceKm} KM दूर)
                </div>

                <!-- Trades Needed & Wages -->
                <div style="font-size: 0.8rem; font-weight: 800; margin-top: 0.5rem;">आवश्यक कारीगर व दिहाड़ी:</div>
                <div class="needs-pill-container">
                  ${site.needs.map(n => `
                    <div class="need-pill">
                      ${n.tradeName}: <strong>₹${n.wage}/दिन</strong> (${n.countNeeded} जगह खाली)
                    </div>
                  `).join('')}
                </div>

                <div style="font-size: 0.8rem; color: var(--text-light);">
                  ⏰ रिपोर्टिंग समय: <strong>${site.musterTime}</strong> • सुविधाएं: ${site.facilities.join(', ')}
                </div>

                <div class="site-actions-bar">
                  <button class="btn btn-secondary btn-sm" onclick="window.shramikApp.focusSiteOnMap('${site.id}')">
                    🗺️ नक्शे पर रास्ता देखें
                  </button>
                  <button class="btn ${isApplied ? 'btn-secondary' : 'btn-success'} btn-sm" onclick="window.shramikApp.applyForSite('${site.id}')">
                    ${isApplied ? '✓ काम स्वीकार कर लिया गया' : '✅ तुरंत काम स्वीकार करें'}
                  </button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  // FEATURE 2: Daily Wage Matrix
  function renderWageMatrixTab(container) {
    container.innerHTML = `
      <div class="card">
        <div class="card-header">
          <div class="card-title">
            <span>📊</span> <span>दैनिक मानक मजदूरी दरें (8 घंटे शिफ्ट)</span>
          </div>
          <button class="voice-speak-btn" onclick="window.shramikApp.speakWageMatrixFull()">
            🔊 पूरी दर तालिका सुनें
          </button>
        </div>

        <p style="font-size: 0.85rem; color: var(--text-light); margin-bottom: 1rem;">
          भारत सरकार के न्यूनतम वेतन अधिनियम व क्षेत्रीय बाज़ार दरों के अनुरूप तय की गई दरें:
        </p>

        <div class="wage-table-container">
          <table class="wage-table">
            <thead>
              <tr>
                <th>कार्य / श्रेणी</th>
                <th>कौशल स्तर</th>
                <th>मानक दिहाड़ी (8 घंटे)</th>
                <th>आधा दिन (Half-Day)</th>
                <th>ओवरटाइम / घंटा</th>
                <th>आवाज़</th>
              </tr>
            </thead>
            <tbody>
              ${SHRAMIK_DATA.trades.map(t => `
                <tr>
                  <td><strong>${t.icon} ${t.nameHindi}</strong></td>
                  <td><span class="badge-tag badge-blue">${t.tier}</span></td>
                  <td><strong style="color: var(--vibrant-saffron); font-size: 1.05rem;">₹${t.standardRate}</strong></td>
                  <td>₹${t.halfDayRate}</td>
                  <td>₹${t.otHourlyRate}/hr</td>
                  <td>
                    <button class="voice-speak-btn" style="padding: 0.25rem 0.65rem;" onclick="window.shramikApp.speakText('${t.voiceHindi}')">🔊 सुनें</button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  // FEATURE 3: Security & Mahila Safety Hub
  function renderSafetyHubTab(container) {
    container.innerHTML = `
      <div class="female-safety-box">
        <div class="card-header" style="border-color: #FBCFE8;">
          <div class="card-title" style="color: var(--vibrant-pink);">
            <span>🛡️</span> <span>महिला सुरक्षा, कल्याण एवं आपातकालीन SOS</span>
          </div>
          <button class="voice-speak-btn" onclick="window.shramikApp.speakSafetyRules()">
            🔊 सुरक्षा नियम सुनें
          </button>
        </div>

        <p style="font-size: 0.875rem; color: var(--text-medium);">
          महिला निर्माण श्रमिकों के लिए सुरक्षित, सम्मानित व सुविधायुक्त कार्य वातावरण सुनिश्चित करना हमारी सर्वोच्च प्राथमिकता है:
        </p>

        <div class="safety-features-grid">
          <div class="safety-feature-item">
            <span style="font-size: 1.5rem;">🚻</span>
            <div><strong>अलग स्वच्छ शौचालय</strong><br><small style="color: var(--text-light);">सभी साइट्स पर अनिवार्य</small></div>
          </div>
          <div class="safety-feature-item">
            <span style="font-size: 1.5rem;">☀️</span>
            <div><strong>केवल दिन की शिफ्ट</strong><br><small style="color: var(--text-light);">सुबह 8:30 से शाम 5:30 तक</small></div>
          </div>
          <div class="safety-feature-item">
            <span style="font-size: 1.5rem;">👥</span>
            <div><strong>जोड़ीदार दल तैनाती</strong><br><small style="color: var(--text-light);">कम से कम 2 महिला श्रमिक साथ</small></div>
          </div>
          <div class="safety-feature-item">
            <span style="font-size: 1.5rem;">🛡️</span>
            <div><strong>1090 वूमेन हेल्पलाइन</strong><br><small style="color: var(--text-light);">सीधी पुलिस सुरक्षा</small></div>
          </div>
        </div>

        <div style="background: #FFF7ED; border: 2px solid #FED7AA; border-radius: var(--radius-md); padding: 1rem; margin-top: 1rem; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.75rem;">
          <div>
            <strong style="color: var(--vibrant-rose); font-size: 1rem;">🚨 1-Tap SOS Emergency Alarm (आपातकालीन अलार्म)</strong>
            <div style="font-size: 0.8rem; color: var(--text-light);">दबाते ही नजदीकी PCR वैन को आपकी लोकेशन भेज दी जाएगी।</div>
          </div>
          <button class="btn btn-danger" onclick="window.shramikApp.triggerSOSModal()">
            🚨 SOS अलार्म बजाएं
          </button>
        </div>

        <h4 style="font-size: 0.95rem; margin: 1.25rem 0 0.65rem 0;">☎️ 24x7 आपातकालीन हेल्पलाइन स्पीड डायल:</h4>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 0.75rem;">
          ${SHRAMIK_DATA.emergencyHelplines.map(h => `
            <a href="tel:${h.number}" class="btn btn-secondary" style="justify-content: flex-start; text-decoration: none; padding: 0.65rem 1rem;">
              <span style="font-size: 1.3rem;">${h.icon}</span>
              <div>
                <div style="font-size: 0.78rem; color: var(--text-light);">${h.name}</div>
                <strong style="color: var(--vibrant-saffron); font-size: 1rem;">${h.number}</strong>
              </div>
            </a>
          `).join('')}
        </div>
      </div>
    `;
  }

  // FEATURE 4: File a Complaint & Grievance Tracker
  function renderFileComplaintTab(container) {
    container.innerHTML = `
      <div class="grievance-box">
        <div class="card-header" style="border-color: #FECACA;">
          <div class="card-title" style="color: var(--vibrant-rose);">
            <span>📢</span> <span>त्वरित सहायता व ऑनलाइन शिकायत दर्ज करें (File a Complaint)</span>
          </div>
          <button class="voice-speak-btn" onclick="window.shramikApp.speakComplaintGuide()">
            🔊 शिकायत कैसे दर्ज करें?
          </button>
        </div>

        <p style="font-size: 0.85rem; color: var(--text-medium); margin-bottom: 1rem;">
          यदि मजदूरी में कटौती हुई है, भुगतान में देरी हुई है, पीने का पानी उपलब्ध नहीं है, या किसी ने दुर्व्यवहार किया है, तो नीचे तुरंत शिकायत दर्ज करें:
        </p>

        <!-- Complaint Form -->
        <form id="grievance-form" onsubmit="window.shramikApp.handleGrievanceSubmit(event)">
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
            <div class="form-group">
              <label class="form-label">शिकायत का प्रकार (Grievance Type)</label>
              <select class="form-select" id="grievance-type" required>
                ${SHRAMIK_DATA.grievanceCategories.map(c => `
                  <option value="${c.label}">${c.label}</option>
                `).join('')}
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">साइट या ठेकेदार का नाम</label>
              <input type="text" class="form-input" id="grievance-site" placeholder="उदा. शर्मा निवास / विकास ठेकेदार" required />
            </div>
          </div>

          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
            <div class="form-group">
              <label class="form-label">आपका नाम व मोबाइल नंबर</label>
              <input type="text" class="form-input" id="grievance-worker" value="रामेश्वर प्रसाद (+91 98712-XXXXX)" required />
            </div>
            <div class="form-group">
              <label class="form-label">आवाज़ से शिकायत नोट (Voice Note)</label>
              <button type="button" class="btn btn-secondary" style="width: 100%;" onclick="window.shramikApp.simulateVoiceRecord()">
                🎤 बोलकर शिकायत रिकॉर्ड करें
              </button>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">समस्या का पूरा विवरण (Problem Description)</label>
            <textarea class="form-textarea" id="grievance-desc" rows="3" placeholder="यहाँ अपनी समस्या विस्तार से लिखें..." required></textarea>
          </div>

          <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.5rem;">
            <span style="font-size: 0.78rem; color: var(--text-light);">🔒 सुरक्षित एवं लेबर यूनियन सेल द्वारा संरक्षित (2 घंटे में समाधान)</span>
            <button type="submit" class="btn btn-danger">
              🚀 तुरंत शिकायत दर्ज करें (File Complaint)
            </button>
          </div>
        </form>

        <!-- Live Submitted Complaints History -->
        <div style="margin-top: 1.5rem; border-top: 1.5px solid var(--border-color); padding-top: 1rem;">
          <h4 style="font-size: 0.95rem; color: var(--text-dark); margin-bottom: 0.75rem;">
            📋 आपकी दर्ज की गई शिकायतें (Live Complaints Tracker):
          </h4>
          <div id="complaints-history-list">
            ${state.complaints.map(c => `
              <div class="complaint-ticket-card">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.35rem;">
                  <strong style="color: var(--vibrant-rose); font-size: 0.95rem;">${c.id} • ${c.type}</strong>
                  <span class="badge-tag" style="background: #FEF3C7; color: #92400E; font-weight: bold;">${c.status}</span>
                </div>
                <div style="font-size: 0.85rem; color: var(--text-dark); margin-bottom: 0.25rem;">
                  <strong>साइट:</strong> ${c.site} • <small style="color: var(--text-light);">${c.time}</small>
                </div>
                <div style="font-size: 0.825rem; color: var(--text-medium); background: #F8FAFC; padding: 0.5rem; border-radius: var(--radius-sm);">
                  "${c.desc}"
                </div>
                <div style="margin-top: 0.5rem; text-align: right;">
                  <button class="voice-speak-btn" style="padding: 0.25rem 0.5rem; font-size: 0.75rem;" onclick="window.shramikApp.speakText('शिकायत आईडी ${c.id}। साइट ${c.site}। स्थिति: ${c.status}।')">
                    🔊 स्थिति सुनें
                  </button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  // CONTRACTOR TAB 1: Hire Workers
  function renderHireWorkersForContractors(container) {
    container.innerHTML = `
      <div class="card">
        <div class="card-header">
          <div class="card-title">
            <span>👷</span> <span>उपलब्ध सत्यापित कारीगर व मजदूर</span>
          </div>
          <button class="voice-speak-btn" onclick="window.shramikApp.speakWorkersOverview()">
            🔊 सूची सुनें
          </button>
        </div>

        <div id="contractor-workers-list">
          ${SHRAMIK_DATA.workers.map(w => {
            const trade = SHRAMIK_DATA.trades.find(t => t.id === w.tradeId);
            return `
              <div class="worker-card">
                <div>
                  <div style="font-weight: 800; font-size: 1rem; color: var(--text-dark);">
                    ${w.name} ${w.isFemale ? '<span class="badge-tag badge-pink">महिला</span>' : ''}
                  </div>
                  <div style="font-size: 0.825rem; color: var(--text-light);">
                    ${trade.icon} ${trade.nameHindi} • ⭐ ${w.rating} (${w.experienceYears} वर्ष अनुभव)
                  </div>
                  <div style="font-size: 0.78rem; color: var(--vibrant-saffron); margin-top: 0.2rem;">
                    📍 ${w.reportedNaka} (${w.distanceKm} KM) • <span class="badge-tag badge-green">✓ ${w.eShramNumber}</span>
                  </div>
                </div>
                <div style="text-align: right;">
                  <div style="font-weight: 900; color: var(--vibrant-saffron); font-size: 1.15rem;">
                    ₹${trade.standardRate}<span style="font-size: 0.75rem; color: var(--text-light);">/दिन</span>
                  </div>
                  <div style="display: flex; gap: 0.4rem; margin-top: 0.35rem;">
                    <button class="voice-speak-btn" onclick="window.shramikApp.speakWorker('${w.id}')">🔊</button>
                    <button class="btn btn-primary btn-sm" onclick="window.shramikApp.bookWorkerModal('${w.id}')">बुक करें</button>
                  </div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  // CONTRACTOR TAB 2: Squad Builder
  function renderSquadBuilder(container) {
    let totalWorkers = 0;
    let totalEstimatedWage = 0;

    Object.entries(state.customSquad).forEach(([tradeId, count]) => {
      if (count > 0) {
        totalWorkers += count;
        const trade = SHRAMIK_DATA.trades.find(t => t.id === tradeId);
        if (trade) totalEstimatedWage += (trade.standardRate * count);
      }
    });

    const conveyance = totalWorkers * 50;
    const chaiAllowance = totalWorkers * 40;
    const grandTotal = totalEstimatedWage + conveyance + chaiAllowance;

    container.innerHTML = `
      <div class="card">
        <div class="card-header">
          <div class="card-title">
            <span>🛠️</span> <span>कस्टम टीम (सॉड) बिल्डर</span>
          </div>
          <button class="voice-speak-btn" onclick="window.shramikApp.speakText('कस्टम टीम बनाएं। मिस्त्री और बेलदार जोड़ें। कुल खर्च तुरंत देखें।')">🔊 सुनें</button>
        </div>

        <p style="font-size: 0.85rem; color: var(--text-light); margin-bottom: 0.85rem;">
          अपनी साइट के लिए जरूरत के मुताबिक मिस्त्री और बेलदार जोड़ें:
        </p>

        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem; margin-bottom: 1rem;">
          ${SHRAMIK_DATA.trades.slice(0, 4).map(trade => {
            const count = state.customSquad[trade.id] || 0;
            return `
              <div style="background: var(--bg-card-subtle); border: 1.5px solid var(--border-color); padding: 0.75rem; border-radius: var(--radius-md); display: flex; justify-content: space-between; align-items: center;">
                <div>
                  <div style="font-weight: 800; font-size: 0.875rem;">${trade.icon} ${trade.nameHindi.split(' ')[0]}</div>
                  <div style="font-size: 0.78rem; color: var(--vibrant-saffron); font-weight: 700;">₹${trade.standardRate}/दिन</div>
                </div>
                <div style="display: flex; align-items: center; gap: 0.4rem;">
                  <button class="btn btn-secondary btn-sm" onclick="window.shramikApp.adjustSquad('${trade.id}', -1)">-</button>
                  <strong style="min-width: 18px; text-align: center; font-size: 1rem;">${count}</strong>
                  <button class="btn btn-secondary btn-sm" onclick="window.shramikApp.adjustSquad('${trade.id}', 1)">+</button>
                </div>
              </div>
            `;
          }).join('')}
        </div>

        <div style="background: var(--saffron-soft); border: 2px solid #FED7AA; border-radius: var(--radius-md); padding: 1rem; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.5rem;">
          <div>
            <div style="font-size: 0.9rem;">कुल दल संख्या: <strong>${totalWorkers} जन</strong></div>
            <div style="font-size: 0.78rem; color: var(--text-light);">किराया व चाय भत्ता शामिल</div>
          </div>
          <div style="text-align: right;">
            <div style="font-size: 1.3rem; font-weight: 900; color: var(--vibrant-saffron);">₹${grandTotal}/दिन</div>
            <button class="btn btn-success btn-sm" onclick="showToast('पूरा दल बुक कर लिया गया है!');" ${totalWorkers === 0 ? 'disabled' : ''}>
              दल तैनात करें
            </button>
          </div>
        </div>
      </div>
    `;
  }

  // Interactive Leaflet Map
  function initMap() {
    const mapEl = document.getElementById('leaflet-map');
    if (!mapEl) return;

    const city = SHRAMIK_DATA.cities[state.currentCityId];
    state.mapInstance = L.map('leaflet-map').setView(city.center, 12);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap',
      maxZoom: 18
    }).addTo(state.mapInstance);

    populateMap();
  }

  function populateMap() {
    if (!state.mapInstance) return;

    state.mapMarkers.forEach(m => state.mapInstance.removeLayer(m));
    state.mapMarkers = [];

    const city = SHRAMIK_DATA.cities[state.currentCityId];

    city.nakas.forEach(naka => {
      const icon = L.divIcon({
        className: 'custom-naka-pin',
        html: `<span>📍</span>`,
        iconSize: [34, 34],
        iconAnchor: [17, 17]
      });

      const marker = L.marker(naka.coords, { icon }).addTo(state.mapInstance);
      marker.bindPopup(`
        <div style="font-family: sans-serif; font-size: 12px; color: #0F172A;">
          <h4 style="margin: 0; color: #FF6B00;">${naka.name}</h4>
          <p style="margin: 4px 0;"><strong>लैंडमार्क:</strong> ${naka.landmarkHindi}</p>
          <div style="color: #64748B;">👥 ${naka.activeWorkersCount} मजदूर उपलब्ध</div>
          <button onclick="window.shramikApp.speakText('${naka.voiceHindi}')" style="margin-top: 4px; background: #FEF3C7; border: 1px solid #FCD34D; padding: 3px 8px; border-radius: 4px; cursor: pointer; font-weight: bold;">🔊 बोलकर सुनें</button>
        </div>
      `);
      state.mapMarkers.push(marker);
    });

    city.ongoingSites.forEach(site => {
      const icon = L.divIcon({
        className: 'custom-site-pin',
        html: `<span>🏗️</span>`,
        iconSize: [34, 34],
        iconAnchor: [17, 17]
      });

      const marker = L.marker(site.coords, { icon }).addTo(state.mapInstance);
      marker.bindPopup(`
        <div style="font-family: sans-serif; font-size: 12px; color: #0F172A;">
          <h4 style="margin: 0; color: #10B981;">🏗️ ${site.titleHindi}</h4>
          <p style="margin: 4px 0;"><strong>साइट लैंडमार्क:</strong> ${site.reportingLandmarkHindi}</p>
          <div style="color: #64748B;">⏰ समय: ${site.musterTime} • ठेकेदार: ${site.contractorName}</div>
          <button onclick="window.shramikApp.applyForSite('${site.id}')" style="margin-top: 6px; background: #10B981; color: #fff; border: none; padding: 5px 8px; border-radius: 4px; font-weight: bold; cursor: pointer; width: 100%;">
            ✅ काम स्वीकार करें
          </button>
        </div>
      `);
      state.mapMarkers.push(marker);
    });

    if (state.radarCircle) state.mapInstance.removeLayer(state.radarCircle);
    state.radarCircle = L.circle(city.nakas[0].coords, {
      color: '#FF6B00',
      fillColor: '#FF6B00',
      fillOpacity: 0.1,
      radius: state.radarRadiusKm * 1000
    }).addTo(state.mapInstance);
  }

  function setupEventListeners() {
    const slider = document.getElementById('radar-slider');
    if (slider) {
      slider.addEventListener('input', (e) => {
        state.radarRadiusKm = parseFloat(e.target.value);
        const label = document.getElementById('radius-val-display');
        if (label) label.textContent = `${state.radarRadiusKm} KM`;
        if (state.radarCircle) state.radarCircle.setRadius(state.radarRadiusKm * 1000);
      });
    }
  }

  function showToast(message) {
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span>🔔</span> <span>${message}</span>`;
    container.appendChild(toast);

    setTimeout(() => toast.remove(), 3500);
  }

  // Global App Controller
  window.shramikApp = {
    speakText: speakText,

    setRole: (role) => {
      state.currentRole = role;
      state.activeTab = role === 'worker' ? 'ongoing_sites' : 'hire_workers';
      renderHeader();
      renderHeroBanner();
      renderTabs();
      renderTabContent();
      speakText(role === 'worker' ? 'मज़दूर मोड चालू है। आज के चल रहे निर्माण कार्य देखें।' : 'ठेकेदार मोड चालू है। कारीगर खोजें व बुक करें।');
    },

    changeCity: (cityId) => {
      state.currentCityId = cityId;
      const city = SHRAMIK_DATA.cities[cityId];
      if (state.mapInstance) {
        state.mapInstance.setView(city.center, 12);
        populateMap();
      }
      renderHeroBanner();
      renderTabs();
      renderTabContent();
      speakText(`${city.name} के लेबर नाके और निर्माण कार्य लोड किए गए हैं।`);
    },

    toggleLanguage: () => {
      state.lang = state.lang === 'hi' ? 'en' : 'hi';
      renderVoiceMasterBar();
      renderHeader();
      renderHeroBanner();
      renderTabs();
      renderTabContent();
    },

    switchTab: (tabId) => {
      state.activeTab = tabId;
      renderTabs();
      renderTabContent();
      if (tabId === 'ongoing_sites') speakText('चल रहे निर्माण कार्य। यहाँ आप आज की खुली साइट्स पर काम स्वीकार कर सकते हैं।');
      else if (tabId === 'wage_matrix') speakText('दैनिक मानक मजदूरी दरें। यहाँ सभी कारीगरों की सरकारी व बाज़ार दरें देखें।');
      else if (tabId === 'safety_hub') speakText('महिला सुरक्षा एवं आपातकालीन सहायता। अलग शौचालय, दिन की शिफ्ट और 1090 हेल्पलाइन।');
      else if (tabId === 'file_complaint') speakText('ऑनलाइन शिकायत दर्ज करें। मजदूरी कटौती या किसी भी समस्या की तुरंत शिकायत करें।');
    },

    filterTrade: (tradeId) => {
      state.selectedTrade = tradeId;
      renderOngoingSitesTab(document.getElementById('tab-content-area'));
      const trade = SHRAMIK_DATA.trades.find(t => t.id === tradeId);
      if (trade) speakText(`${trade.nameHindi} के लिए उपलब्ध कार्य। मानक मजदूरी ₹${trade.standardRate}।`);
      else speakText('सभी प्रकार के कार्य दिखाए जा रहे हैं।');
    },

    speakPageSummary: () => {
      const city = SHRAMIK_DATA.cities[state.currentCityId];
      if (state.currentRole === 'worker') {
        speakText(`श्रमिक सेतु में आपका स्वागत है। यहाँ आप आज के चल रहे काम देख सकते हैं, तय सरकारी दिहाड़ी जांच सकते हैं, महिला सुरक्षा सहायता पा सकते हैं और किसी भी परेशानी की तुरंत शिकायत दर्ज कर सकते हैं।`);
      } else {
        speakText(`ठेकेदार पोर्टल। उपलब्ध कारीगर देखें, कस्टम टीम बनाएं या तुरंत मिस्त्री बुक करें।`);
      }
    },

    speakHero: () => {
      speakText(`अब आपको चौराहे पर खड़े होने की जरूरत नहीं है। अपनी पसंद का काम चुनें, पक्की दिहाड़ी पाएं, और समय पर नकद या यूपीआई भुगतान प्राप्त करें।`);
    },

    speakSitesOverview: () => {
      const city = SHRAMIK_DATA.cities[state.currentCityId];
      speakText(`${city.name} में आज ${city.ongoingSites.length} साइट्स पर काम उपलब्ध है। पहली साइट ${city.ongoingSites[0].titleHindi}।`);
    },

    speakSite: (siteId) => {
      const city = SHRAMIK_DATA.cities[state.currentCityId];
      const site = city.ongoingSites.find(s => s.id === siteId);
      if (site) speakText(site.voiceHindi);
    },

    speakWageMatrixFull: () => {
      speakText(`दैनिक न्यूनतम मजदूरी दरें 8 घंटे शिफ्ट के लिए: राजमिस्त्री ₹1050, बेलदार ₹650, पेंटर ₹950, बढ़ई ₹1100, प्लंबर ₹1000, बिजली मिस्त्री ₹1050, सरिया मिस्त्री ₹1000 और टाइल मिस्त्री ₹1100।`);
    },

    speakSafetyRules: () => {
      speakText(`सुरक्षा नियम: सभी साइट्स पर अलग साफ शौचालय अनिवार्य है। काम केवल सुबह 8:30 से शाम 5:30 तक होगा। किसी भी आपातकाल में 1090 या 112 मिलाएं।`);
    },

    speakComplaintGuide: () => {
      speakText(`शिकायत दर्ज करने के लिए शिकायत का प्रकार चुनें, साइट या ठेकेदार का नाम लिखें और विवरण दर्ज करें। आपकी शिकायत 2 घंटे में लेबर सेल द्वारा देखी जाएगी।`);
    },

    simulateVoiceRecord: () => {
      showToast('🎤 आवाज़ रिकॉर्ड हो रही है... (Recording Voice Complaint)');
      speakText('अपनी शिकायत बोलें। रिकॉर्डिंग शुरू हो गई है।');
      setTimeout(() => {
        const textarea = document.getElementById('grievance-desc');
        if (textarea) {
          textarea.value = "आज की दिहाड़ी में 100 रुपये बिना कारण काट लिए गए और दोपहर में पीने का पानी उपलब्ध नहीं था।";
        }
        showToast('✓ वॉइस नोट टेक्स्ट में बदल गया है!');
        speakText('वॉइस नोट रिकॉर्ड हो गया है: आज की दिहाड़ी में 100 रुपये बिना कारण काट लिए गए।');
      }, 3000);
    },

    speakWorker: (workerId) => {
      const worker = SHRAMIK_DATA.workers.find(w => w.id === workerId);
      if (worker) speakText(worker.voiceHindi);
    },

    focusSiteOnMap: (siteId) => {
      const city = SHRAMIK_DATA.cities[state.currentCityId];
      const site = city.ongoingSites.find(s => s.id === siteId);
      if (!site || !state.mapInstance) return;

      state.mapInstance.flyTo(site.coords, 14);
      const display = document.getElementById('landmark-route-display');
      if (display) {
        display.innerHTML = `
          <strong style="color: var(--vibrant-emerald);">📍 साइट रिपोर्टिंग मार्ग: ${site.titleHindi}</strong><br>
          <div style="font-size: 0.85rem; margin-top: 0.35rem;">
            <strong>पक्का लैंडमार्क:</strong> ${site.reportingLandmarkHindi}<br>
            <strong>ठेकेदार फोन:</strong> ${site.contactPhone} • ⏰ समय: ${site.musterTime}
          </div>
        `;
      }
      speakText(`साइट लैंडमार्क: ${site.reportingLandmarkHindi}। सुबह ${site.musterTime} पहुंचे।`);
    },

    applyForSite: (siteId) => {
      const city = SHRAMIK_DATA.cities[state.currentCityId];
      const site = city.ongoingSites.find(s => s.id === siteId);
      if (!site) return;

      if (!state.appliedSites.includes(siteId)) {
        state.appliedSites.push(siteId);
      }

      renderTabContent();
      const modal = document.getElementById('app-modal');
      if (modal) {
        modal.classList.add('active');
        modal.innerHTML = `
          <div class="modal-card">
            <button class="modal-close" onclick="document.getElementById('app-modal').classList.remove('active')">&times;</button>
            <div style="text-align: center; margin-bottom: 1rem;">
              <div style="font-size: 2.5rem; color: #10B981;">🎉</div>
              <h3 style="font-size: 1.3rem; color: var(--text-dark);">बधाई! आपका काम पक्का हो गया है</h3>
              <p style="font-size: 0.85rem; color: var(--text-light);">${site.titleHindi}</p>
            </div>

            <div style="background: var(--amber-soft); border: 2px solid #FCD34D; border-radius: var(--radius-md); padding: 1rem; margin-bottom: 1rem; font-size: 0.875rem;">
              <strong>हाजिरी कोड (Muster OTP):</strong> <span style="font-size: 1.3rem; color: #92400E; font-weight: 900;">4821</span><br>
              <strong>पहुंचने का स्थान:</strong> ${site.reportingLandmarkHindi}<br>
              <strong>रिपोर्टिंग समय:</strong> ${site.musterTime}<br>
              <strong>ठेकेदार का नंबर:</strong> <a href="tel:${site.contactPhone}" style="color: var(--vibrant-saffron); font-weight: 800;">${site.contactPhone}</a>
            </div>

            <button class="btn btn-success" style="width: 100%;" onclick="window.shramikApp.speakText('काम पक्का हो गया है। आपका हाजिरी कोड 4821 है। ${site.reportingLandmarkHindi} पर सुबह पहुंचे।'); document.getElementById('app-modal').classList.remove('active');">
              ✓ समझ गया (SMS भेज दिया गया है)
            </button>
          </div>
        `;
      }

      speakText(`बधाई! आपका काम पक्का हो गया है। आपका हाजिरी कोड 4821 है। सुबह ${site.musterTime} पर ${site.reportingLandmarkHindi} पहुंचें।`);
    },

    handleGrievanceSubmit: (e) => {
      e.preventDefault();
      const type = document.getElementById('grievance-type').value;
      const site = document.getElementById('grievance-site').value;
      const desc = document.getElementById('grievance-desc').value;
      const trackingId = 'GRV-' + Math.floor(100000 + Math.random() * 900000);

      // Add to state complaints
      state.complaints.unshift({
        id: trackingId,
        type: type,
        site: site,
        desc: desc,
        status: '🔍 जांच शुरू हो गई (Investigating)',
        time: 'अभी-अभी (Just now)',
        statusColor: '#EF4444'
      });

      renderFileComplaintTab(document.getElementById('tab-content-area'));
      showToast(`शिकायत दर्ज हो गई है! ट्रैकिंग आईडी: ${trackingId}`);
      speakText(`आपकी शिकायत सफलतापूर्वक दर्ज हो गई है। आपकी ट्रैकिंग आईडी ${trackingId} है। 2 घंटे में लेबर सेल द्वारा सहायता की जाएगी।`);
    },

    adjustSquad: (tradeId, delta) => {
      const current = state.customSquad[tradeId] || 0;
      state.customSquad[tradeId] = Math.max(0, current + delta);
      renderSquadBuilder(document.getElementById('tab-content-area'));
    },

    bookWorkerModal: (workerId) => {
      const worker = SHRAMIK_DATA.workers.find(w => w.id === workerId);
      if (!worker) return;

      const modal = document.getElementById('app-modal');
      if (modal) {
        modal.classList.add('active');
        modal.innerHTML = `
          <div class="modal-card">
            <button class="modal-close" onclick="document.getElementById('app-modal').classList.remove('active')">&times;</button>
            <h3 style="font-size: 1.25rem; margin-bottom: 0.5rem;">⚡ कारीगर दैनिक बुकिंग</h3>
            <p style="font-size: 0.85rem; color: var(--text-light);">${worker.name} • ${worker.badge}</p>

            <div style="background: var(--bg-card-subtle); border: 1.5px solid var(--border-color); padding: 1rem; border-radius: var(--radius-md); margin: 1rem 0;">
              <div>दैनिक मानक मजदूरी (8 घंटे): <strong>₹1050</strong></div>
              <div>चाय व यात्रा भत्ता: <strong>₹100</strong></div>
              <div style="border-top: 2px solid #CBD5E1; padding-top: 0.5rem; margin-top: 0.5rem; font-weight: 900; color: var(--vibrant-saffron); font-size: 1.15rem;">
                कुल शाम का भुगतान: ₹1150
              </div>
            </div>

            <button class="btn btn-primary" style="width: 100%;" onclick="showToast('कारीगर को SMS व लोकेशन भेज दी गई है!'); document.getElementById('app-modal').classList.remove('active');">
              पुष्टि करें व OTP भेजें
            </button>
          </div>
        `;
      }
    },

    triggerSOSModal: () => {
      const modal = document.getElementById('app-modal');
      if (modal) {
        modal.classList.add('active');
        modal.innerHTML = `
          <div class="modal-card" style="border-color: var(--vibrant-rose);">
            <button class="modal-close" onclick="document.getElementById('app-modal').classList.remove('active')">&times;</button>
            <h3 style="font-size: 1.3rem; color: var(--vibrant-rose); margin-bottom: 0.5rem;">🚨 आपातकालीन SOS अलार्म चालू</h3>
            <p style="font-size: 0.85rem; color: var(--text-medium); margin-bottom: 1rem;">
              नजदीकी पुलिस PCR वैन एवं 1090 महिला सुरक्षा हेल्पलाइन को आपकी जीपीएस लोकेशन भेजी जा रही है।
            </p>

            <div style="background: var(--rose-soft); border: 1.5px solid #FECACA; border-radius: var(--radius-md); padding: 1rem; text-align: center; margin-bottom: 1rem;">
              <div style="font-size: 2.2rem; margin-bottom: 0.35rem;">📡</div>
              <strong>लोकेशन: आनंद विहार / प्रीत विहार</strong><br>
              <small style="color: var(--vibrant-rose);">निकटतम सुरक्षा वैन: ~3 मिनट दूर</small>
            </div>

            <div style="display: flex; gap: 0.5rem;">
              <a href="tel:112" class="btn btn-danger" style="flex: 1; text-decoration: none;">📞 डायल 112</a>
              <a href="tel:1090" class="btn btn-pink" style="flex: 1; text-decoration: none;">🛡️ डायल 1090</a>
            </div>
          </div>
        `;
      }
      speakText('आपातकालीन एसओएस सक्रिय। पुलिस व 1090 को लोकेशन भेजी जा रही है।');
    },

    openAuthModal: () => {
      const modal = document.getElementById('app-modal');
      if (modal) {
        modal.classList.add('active');
        modal.innerHTML = `
          <div class="modal-card">
            <button class="modal-close" onclick="document.getElementById('app-modal').classList.remove('active')">&times;</button>
            <h3 style="font-size: 1.25rem; margin-bottom: 0.5rem;">📱 त्वरित लॉगिन एवं 24 घंटे सत्यापन</h3>
            <p style="font-size: 0.85rem; color: var(--text-light); margin-bottom: 1rem;">
              मोबाइल नंबर डालें। तुरंत 24-घंटे की ग्रेस अवधि के साथ काम स्वीकार करना शुरू करें।
            </p>

            <div style="background: var(--amber-soft); border: 1px solid #FCD34D; border-radius: var(--radius-md); padding: 0.75rem; font-size: 0.825rem; margin-bottom: 1rem;">
              ⏳ <strong>24-Hour Provisional Window:</strong> बैकग्राउंड में आधार/ई-श्रम जांच पूरी होने तक तुरंत काम करें।
            </div>

            <div class="form-group">
              <label class="form-label">मोबाइल नंबर</label>
              <input type="tel" class="form-input" value="98712-34567" />
            </div>

            <button class="btn btn-primary" style="width: 100%;" onclick="showToast('OTP 8841 सत्यापित! प्रोफाइल सक्रिय है।'); document.getElementById('app-modal').classList.remove('active');">
              OTP (8841) से सत्यापित करें
            </button>
          </div>
        `;
      }
    }
  };

  window.onload = initApp;

})();
