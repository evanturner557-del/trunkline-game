// Trunkline Shell — Non-breaking NOC launch screen, Classroom Pack & Homelab partner wrapper
// Built on MIT-licensed Series of Tubes (Copyright Frederic Jung; LICENSE preserved).

(function initTrunklineShell() {
  const overlay = document.createElement('div');
  overlay.id = 'tl-overlay';
  overlay.innerHTML = `
    <div class="tl-wrap">
      <div class="tl-top">
        <div class="tl-brand">
          <svg width="28" height="28" viewBox="0 0 32 32" aria-hidden="true">
            <path d="M4 25 C 12 24, 15 18, 21 16" fill="none" stroke="#00D4AA" stroke-width="2.6" stroke-linecap="round"/>
            <path d="M4 7 C 12 8, 15 14, 21 16" fill="none" stroke="#F5B700" stroke-width="2.6" stroke-linecap="round"/>
            <polygon points="24,10 29,13 29,19 24,22 19,19 19,13" fill="#0F2133" stroke="#00D4AA" stroke-width="2"/>
            <circle cx="24" cy="16" r="2.2" fill="#ECF4FA"/>
          </svg>
          <span class="tl-wordmark">TRUNKLINE</span>
          <span class="tl-tag">BGP · Subsea · IXP Sim</span>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <a class="tl-btn tl-btn-outline" style="padding:8px 14px;font-size:0.82rem;" href="https://evanturner557-del.github.io/tearsheet/" target="_blank" rel="noopener">Tearsheet SEO ↗</a>
          <a class="tl-btn tl-btn-outline" style="padding:8px 14px;font-size:0.82rem;" href="https://evanturner557-del.github.io/kerf-cad/" target="_blank" rel="noopener">Kerf 3D CAD ↗</a>
          <button class="tl-btn tl-btn-primary" id="tlPlayTop" style="padding:8px 16px;font-size:0.84rem;" type="button">Play Free →</button>
        </div>
      </div>

      <div class="tl-hero">
        <div>
          <div class="tl-kicker">Interactive Internet Backbone Strategy Game · Free &amp; Ad-Free</div>
          <h1 class="tl-h1">Build the backbone of the internet. <span>Don’t let it go dark.</span></h1>
          <p class="tl-sub">Lay transoceanic fiber, negotiate IXP peering, bill on the 95th percentile, and survive shark bites, backhoes, and BGP route leaks—playable instantly in your browser on desktop or school Chromebooks.</p>
          <div class="tl-ctas">
            <button class="tl-btn tl-btn-primary" id="tlPlayMain" type="button">Play in Browser (Free) →</button>
            <a class="tl-btn tl-btn-outline" href="#tl-classroom">Explore £29 Classroom Pack</a>
          </div>
          <div style="margin-top:16px;font-family:'JetBrains Mono',monospace;font-size:0.74rem;color:#8BA7BF;">
            ✓ Zero student accounts &nbsp;·&nbsp; ✓ Zero analytics/telemetry &nbsp;·&nbsp; ✓ Works offline on Chromebooks
          </div>
        </div>

        <div class="tl-noc">
          <div class="tl-noc-head"><span>NOC TELEMETRY // LIVE SIM</span><span>STATUS: ONLINE</span></div>
          <div class="tl-metrics">
            <div class="tl-metric"><div class="tl-metric-val">99.99%</div><div class="tl-metric-lbl">Target Tier-1 SLA</div></div>
            <div class="tl-metric"><div class="tl-metric-val">0 ms</div><div class="tl-metric-lbl">Signup Friction</div></div>
            <div class="tl-metric"><div class="tl-metric-val">BGP / IXP</div><div class="tl-metric-lbl">Real Routing Mechanics</div></div>
            <div class="tl-metric"><div class="tl-metric-val">45 min</div><div class="tl-metric-lbl">Classroom Lab Ready</div></div>
          </div>
          <p class="tl-noc-note">Built for homelab engineers, network admins, and GCSE / A-Level / AP Computer Science classrooms. No installs, no paywalls on core gameplay.</p>
        </div>
      </div>

      <div class="tl-grid">
        <div class="tl-card">
          <div class="tl-card-code">MODULE 01 // ROUTING</div>
          <h3>BGP &amp; Autonomous Systems</h3>
          <p>See why route leaks cascade across the globe and how redundant paths keep eyeballs online.</p>
        </div>
        <div class="tl-card">
          <div class="tl-card-code">MODULE 02 // ECONOMICS</div>
          <h3>Peering vs. Paid Transit</h3>
          <p>Balance 95th-percentile transit bills against building direct dark fiber and joining IXPs.</p>
        </div>
        <div class="tl-card">
          <div class="tl-card-code">MODULE 03 // RESILIENCE</div>
          <h3>Sharks, Backhoes &amp; DDoS</h3>
          <p>Survive severed subsea cables and traffic spikes before customer churn bankrupts your ISP.</p>
        </div>
        <div class="tl-card">
          <div class="tl-card-code">MODULE 04 // SCHOOL-SAFE</div>
          <h3>Zero Telemetry &amp; Accounts</h3>
          <p>Stripped of external trackers and chat links so school IT filters allow it out of the box.</p>
        </div>
      </div>

      <div class="tl-monetize" id="tl-classroom">
        <div class="tl-pack">
          <div style="font-family:'JetBrains Mono',monospace;font-size:0.72rem;text-transform:uppercase;letter-spacing:0.08em;color:#F5B700;margin-bottom:6px;">For Schools &amp; IT Trainers · Whole-School Licence</div>
          <h3>Trunkline Classroom Pack — £29</h3>
          <p>Turn one browser tab into a ready-to-teach networking lab. Includes a 45-minute lesson plan mapped to GCSE / A-Level / AP CS networking syllabi, printable student worksheets, BGP/IXP glossary cards, and teacher answer keys.</p>
          <a class="tl-btn tl-btn-gold" href="mailto:evanturner557@gmail.com?subject=Trunkline%20Classroom%20Pack%20(%C2%A329)%20Order&body=Hi%2C%20I%27d%20like%20to%20order%20the%20Trunkline%20Classroom%20Pack%20(%C2%A329).%20Please%20send%20the%20Stripe%20checkout%20link.">Get £29 Classroom Pack →</a>
        </div>

        <div class="tl-aff">
          <div style="font-family:'JetBrains Mono',monospace;font-size:0.7rem;text-transform:uppercase;letter-spacing:0.08em;color:#8BA7BF;">Homelab &amp; Cloud Hosting Partners (Affiliate Slots)</div>
          <a class="tl-aff-link" href="https://www.hetzner.com/cloud" target="_blank" rel="noopener sponsored"><span><strong>Hetzner Cloud</strong> — High-bandwidth EU/US VPS</span><span>↗</span></a>
          <a class="tl-aff-link" href="https://www.digitalocean.com/" target="_blank" rel="noopener sponsored"><span><strong>DigitalOcean</strong> — Simple droplets for labs</span><span>↗</span></a>
          <a class="tl-aff-link" href="https://ui.com/" target="_blank" rel="noopener sponsored"><span><strong>Ubiquiti UniFi</strong> — Homelab switches &amp; fiber</span><span>↗</span></a>
        </div>
      </div>

      <div class="tl-footer">
        <div><strong>Trunkline</strong> · Independent UK Sole Trader Studio · Free, ad-free browser game.</div>
        <div>
          Built on MIT-licensed <a href="./LICENSE" target="_blank">Series of Tubes (Frederic Jung)</a> ·
          <a href="./privacy.html">Privacy</a>
        </div>
      </div>
    </div>
  `;

  const pill = document.createElement('div');
  pill.id = 'tl-pill';
  pill.innerHTML = `
    <span style="font-family:'Chakra Petch',sans-serif;font-weight:700;color:#00D4AA;padding-left:4px;">TRUNKLINE</span>
    <button type="button" id="tlShowHome">Overview</button>
    <button type="button" class="tl-pill-cta" id="tlShowPack">Classroom £29</button>
  `;

  document.body.appendChild(overlay);
  document.body.appendChild(pill);

  function enterGame() {
    overlay.classList.add('hidden');
    pill.classList.add('visible');
    window.dispatchEvent(new Event('resize'));
  }

  function showOverlay(scrollPack) {
    overlay.classList.remove('hidden');
    pill.classList.remove('visible');
    if (scrollPack) {
      setTimeout(() => {
        const el = document.getElementById('tl-classroom');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    }
  }

  overlay.querySelectorAll('#tlPlayTop, #tlPlayMain').forEach((b) => b.addEventListener('click', enterGame));
  pill.querySelector('#tlShowHome').addEventListener('click', () => showOverlay(false));
  pill.querySelector('#tlShowPack').addEventListener('click', () => showOverlay(true));
})();
