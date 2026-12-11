window.DC_LOGIC=(function(DCLogic){

const STUBS = {"loans": {"section": "Funding & Lending", "title": "Loan products", "items": ["List each HAC loan fund with what it can pay for and who can borrow", "Explain how HAC’s below-market loans fit alongside other financing", "Connect borrowers with HAC’s lending staff"], "link": "https://ruralhome.org/our-work/lending/impact-and-stories/", "linkLabel": "See HAC lending on ruralhome.org"}, "apply": {"section": "Funding & Lending", "title": "How to apply for a HAC loan", "items": ["Walk through the steps from first call to closing", "Spell out eligibility and what documents to have ready", "Offer a contact form that goes straight to the lending team"], "link": "", "linkLabel": ""}, "lendingImpact": {"section": "Funding & Lending", "title": "Lending impact and stories", "items": ["Show the homes and projects HAC loans helped build", "Let visitors browse stories by state and type of project", "Link each story to related loan products"], "link": "https://ruralhome.org/our-work/lending/impact-and-stories/", "linkLabel": "Lending impact and stories on ruralhome.org"}, "ta": {"section": "Get Expert Support", "title": "Technical assistance", "items": ["Explain HAC’s one-on-one technical assistance and formal trainings", "Include a request form that goes to the right staff", "Show related training and resources"], "link": "https://ruralhome.org/our-work/technical-assistance/", "linkLabel": "Technical assistance on ruralhome.org"}, "onerural": {"section": "Get Expert Support", "title": "OneRural", "items": ["Describe HAC’s customized, one-on-one support for rural organizations", "Explain who can take part and how to apply", "Share stories from participating organizations"], "link": "https://ruralhome.org/category/about-hac/impact/success-stories/", "linkLabel": "HAC success stories on ruralhome.org"}, "preservation": {"section": "Get Expert Support", "title": "Center for Rural Multifamily Housing Preservation", "items": ["Explain the Center’s work on keeping rural rental housing affordable", "Gather preservation tools, research and trainings in one place", "Connect owners and nonprofits with HAC staff"], "link": "https://ruralhome.org/our-work/center-rural-multi-family-housing-preservation/", "linkLabel": "The Center on ruralhome.org"}, "disaster": {"section": "Get Expert Support", "title": "Rural Resilience in the Face of Disaster", "items": ["Explain HAC’s disaster resilience work with rural communities", "Collect recovery resources and research", "Point communities to help after a disaster"], "link": "https://ruralhome.org/rural-resilience-in-face-of-disaster/", "linkLabel": "Rural Resilience on ruralhome.org"}, "housingHelp": {"section": "Get Expert Support", "title": "Find housing help", "items": ["Explain plainly that HAC works with organizations, not individual households", "Point people to local help in their state, like USDA Rural Development offices, housing agencies and local nonprofits", "Keep the referral list in the content system so staff can update it"], "link": "", "linkLabel": ""}, "ruralVoices": {"section": "Research & Resources", "title": "Rural Voices magazine", "items": ["Show every issue of HAC’s quarterly magazine", "Give each article its own readable page, not just a PDF", "Let readers browse issues by topic"], "link": "https://ruralhome.org/information-center/", "linkLabel": "HAC’s Information Center"}, "events": {"section": "Training & Events", "title": "Training and events calendar", "items": ["List upcoming trainings, webinars and conferences", "Register through the tool HAC already uses", "Keep recordings and slides from past sessions, sorted by topic"], "link": "", "linkLabel": ""}, "symposium": {"section": "Training & Events", "title": "2026 National Rural Veterans Housing Symposium", "items": ["Give the date, time and agenda (December 16, 10:00 am to 4:00 pm EST)", "Link to registration", "Share recordings and materials afterward"], "link": "", "linkLabel": ""}, "webinarSeries": {"section": "Training & Events", "title": "Preserving Rural Rental Housing webinar series", "items": ["List every session in the series with dates", "Post recordings and slides after each one", "Link to related preservation resources"], "link": "", "linkLabel": ""}, "conference": {"section": "Training & Events", "title": "National Rural Housing Conference", "items": ["Introduce HAC’s national conference", "Send visitors to registration and the full program"], "link": "https://buildrural.org/", "linkLabel": "buildrural.org"}, "recordings": {"section": "Training & Events", "title": "Recordings and materials", "items": ["Collect recordings and slides from past HAC webinars", "Let people search and filter by topic", "Add captions and transcripts to every recording"], "link": "", "linkLabel": ""}, "about": {"section": "About HAC", "title": "Our story", "items": ["Tell HAC’s history since 1971", "Explain the mission and how HAC works", "Link to leadership and annual reports"], "link": "https://ruralhome.org/about-hac/history/", "linkLabel": "HAC’s history on ruralhome.org"}, "board": {"section": "About HAC", "title": "Board of directors", "items": ["Introduce each board member", "Explain how the board works"], "link": "", "linkLabel": ""}, "staff": {"section": "About HAC", "title": "Staff", "items": ["Introduce the HACsters by team", "Make it easy to find the right contact"], "link": "", "linkLabel": ""}, "careers": {"section": "About HAC", "title": "Careers", "items": ["List open positions", "Describe what it’s like to work at HAC", "Link to applications"], "link": "", "linkLabel": ""}, "impact": {"section": "About HAC", "title": "Our impact", "items": ["Show HAC’s published impact figures", "Tell the stories behind them", "Link to annual reports"], "link": "https://ruralhome.org/impact/", "linkLabel": "HAC’s impact page"}, "annual": {"section": "About HAC", "title": "Annual reports", "items": ["Keep every annual report in one place", "Give each one a short summary page, not just a PDF"], "link": "https://ruralhome.org/category/about-hac/abt-hac-rpts/", "linkLabel": "Annual reports on ruralhome.org"}, "financials": {"section": "About HAC", "title": "Financial information", "items": ["Share audited financials and tax filings", "Explain how HAC is funded"], "link": "", "linkLabel": ""}, "donate": {"section": "Support HAC", "title": "Donate", "items": ["Take gifts through HAC’s secure donation provider", "Explain ways to give and what gifts support"], "link": "", "linkLabel": ""}, "partner": {"section": "Support HAC", "title": "Partner with HAC", "items": ["Explain how funders, lenders and companies partner with HAC", "Share partnership stories", "Offer a contact form for partnership inquiries"], "link": "", "linkLabel": ""}, "policy": {"section": "Policy", "title": "Policy and advocacy", "items": ["Share HAC’s policy priorities", "Post statements, testimony and comment letters", "Track rural housing legislation as it moves"], "link": "https://ruralhome.org/category/policy/", "linkLabel": "HAC policy on ruralhome.org"}, "news": {"section": "News", "title": "All news", "items": ["List HAC news, statements and research releases", "Let visitors filter by type and topic", "Link to the HAC News newsletter archive"], "link": "https://ruralhome.org/category/news/", "linkLabel": "HAC news on ruralhome.org"}, "farmBill": {"section": "News", "title": "HAC statement on the new bicameral, bipartisan Farm Bill", "items": ["Publish the full statement as a readable article", "Link to related policy updates"], "link": "https://ruralhome.org/category/policy/", "linkLabel": "HAC policy on ruralhome.org"}, "roadAct": {"section": "Policy", "title": "Tracking rural provisions in the 21st Century ROAD to Housing Act", "items": ["Track each rural provision and its implementation status", "Let staff update the tracker without a developer"], "link": "https://ruralhome.org/category/policy/", "linkLabel": "HAC policy on ruralhome.org"}, "stories": {"section": "Stories", "title": "Full story pages", "items": ["Tell each story in full, with photos approved by HAC and its partners", "Link to the loans, help and research involved"], "link": "https://ruralhome.org/category/about-hac/impact/success-stories/", "linkLabel": "HAC success stories on ruralhome.org"}, "accessibility": {"section": "Website", "title": "Accessibility statement", "items": ["State HAC’s commitment to WCAG 2.2 Level AA", "Explain how to report a problem or ask for another format"], "link": "", "linkLabel": ""}, "privacy": {"section": "Website", "title": "Privacy policy", "items": ["Carry over HAC’s current privacy policy", "Explain what the site collects, including analytics and forms"], "link": "", "linkLabel": ""}, "civilRights": {"section": "Website", "title": "Civil rights", "items": ["Carry over HAC’s civil rights and equal opportunity notices"], "link": "", "linkLabel": ""}, "terms": {"section": "Website", "title": "Terms of use", "items": ["Set out the terms for using the website"], "link": "", "linkLabel": ""}};
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = {
      stub: null, toast: "",
      openMenu: null, mobileOpen: false, searchOpen: false, videoOpen: false,
      navSolid: false, navHidden: false, motionPaused: false, ready: false, reduced: false,
      chapter: 0, story: 0, query: "", topic: null, type: "all", submitted: false,
      email: "", signupMsg: "", msgClass: "", emailInvalid: "false", statP: 1
    };
    this.root = null; this.mask = null;
  }

  componentDidMount() {
    const pself = this;
    this.pageFile = "index.html";
    if (!window.location.hash) this.pageTop();
    this.onProtoClick = function (e) {
      const el = e.target && e.target.closest ? e.target.closest("a,button") : null; if (!el) return;
      const g = function (k) { return el.getAttribute(k) || ""; };
      if (pself.inPage && pself.inPage(e, el, g)) return;
      try {
        if (g("data-ld")) { window.localStorage.removeItem("hac.libraryQuery"); window.localStorage.setItem("hac.libraryDetail", g("data-ld")); }
        if (g("data-lq")) { window.localStorage.removeItem("hac.libraryDetail"); window.localStorage.setItem("hac.libraryQuery", g("data-lq") === "*" ? "" : g("data-lq")); }
      } catch (x) {}
      if (g("data-co")) {
        if (pself.openConsultFromLink) { e.preventDefault(); e.stopPropagation(); pself.setState({ openMenu: null, mobileOpen: false }); pself.openConsultFromLink(g("data-co")); return; }
        try { window.localStorage.setItem("hac.consultOpen", g("data-co")); } catch (x) {}
      }
      if (g("data-stub")) { e.preventDefault(); e.stopPropagation(); pself.stubFocus = el; pself.setState({ stub: g("data-stub"), openMenu: null, mobileOpen: false, searchOpen: false }); }
      else if (g("data-toast")) { e.preventDefault(); e.stopPropagation(); pself.showToast(g("data-toast")); }
    };
    document.addEventListener("click", this.onProtoClick, true);

    const self = this;
    this.reduced = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    this.onScroll = function () {
      if (self.raf) return;
      self.raf = requestAnimationFrame(function () { self.raf = null; self.tick(); });
    };
    window.addEventListener("scroll", this.onScroll, { passive: true });
    window.addEventListener("resize", this.onScroll, { passive: true });
    this.onDocDown = function (e) {
      if (self.state.openMenu && self.nav && !self.nav.contains(e.target)) self.setState({ openMenu: null });
    };
    document.addEventListener("pointerdown", this.onDocDown);
    setTimeout(function () { self.setupReveal(); self.tick(); }, 30);
  }

  componentWillUnmount() {
    window.removeEventListener("scroll", this.onScroll);
    window.removeEventListener("resize", this.onScroll);
    document.removeEventListener("pointerdown", this.onDocDown);
    if (this.io) this.io.disconnect();
    if (this.countRaf) cancelAnimationFrame(this.countRaf);
  }

  componentDidUpdate(prevProps, prevState) {
    const pprev = arguments[1] || {};
    if (this.state.stub && !pprev.stub && this.stubClose) this.stubClose.focus();
    if (!this.state.stub && pprev.stub && this.stubFocus && this.stubFocus.focus) { try { this.stubFocus.focus(); } catch (x) {} }

    if (this.state.searchOpen && !prevState.searchOpen && this.searchInput) this.searchInput.focus();
    if (this.state.videoOpen && !prevState.videoOpen) {
      if (this.videoEl) {
        const v = this.videoEl; v.currentTime = 0;
        const p = v.play && v.play();
        if (p && p.catch) p.catch(function () { v.muted = true; v.play(); });
        v.focus();
      } else if (this.videoClose) this.videoClose.focus();
    }
    if (this.state.mobileOpen !== prevState.mobileOpen) {
      document.documentElement.style.overflow = this.state.mobileOpen ? "hidden" : "";
    }
    if ((!this.state.searchOpen && prevState.searchOpen) || (!this.state.videoOpen && prevState.videoOpen)) {
      if (this.lastFocus && this.lastFocus.focus) this.lastFocus.focus();
    }
  }

  motionOff() { return this.reduced || this.props.staticPreview === true; }

  setupReveal() {
    const root = this.root; if (!root) return;
    const self = this;
    if (this.motionOff()) { this.setState({ ready: false, statP: 1 }); return; }
    this.setState({ ready: true, statP: 0 });
    const els = root.querySelectorAll("[data-reveal]");
    if (!("IntersectionObserver" in window)) { els.forEach(function (el) { el.classList.add("is-in"); }); this.setState({ statP: 1 }); return; }
    this.io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("is-in");
          if (en.target.getAttribute("data-count") === "stats") self.countUp();
          self.io.unobserve(en.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    els.forEach(function (el) { self.io.observe(el); });
    setTimeout(function () {
      els.forEach(function (el) { el.classList.add("is-in"); });
      if (self.state.statP < 1 && !self.counting) self.setState({ statP: 1 });
    }, 6000);
  }

  countUp() {
    const self = this; const t0 = performance.now(); const dur = 1800;
    this.counting = true;
    const step = function (t) {
      const k = Math.min(1, (t - t0) / dur);
      const e = 1 - Math.pow(1 - k, 3);
      self.setState({ statP: e });
      if (k < 1) self.countRaf = requestAnimationFrame(step); else self.counting = false;
    };
    this.countRaf = requestAnimationFrame(step);
  }

  tick() {
    const root = this.root; if (!root) return;
    const y = window.scrollY || 0; const vh = window.innerHeight || 800;
    if (!this.motionOff() && !this.state.motionPaused) root.style.setProperty("--sy", String(Math.round(y)));
    const solid = y > 72;
    if (solid !== this.state.navSolid) this.setState({ navSolid: solid });
    const last = this.lastY || 0; let hide = this.state.navHidden;
    if (y > 240 && y > last + 6 && !this.state.openMenu && !this.state.mobileOpen) hide = true;
    else if (y < last - 6 || y <= 240) hide = false;
    this.lastY = y;
    if (hide !== this.state.navHidden) this.setState({ navHidden: hide });
    if (this.mask) {
      let p = 1;
      if (!this.motionOff()) {
        const r = this.mask.getBoundingClientRect();
        p = (vh * 0.95 - r.top) / (r.height * 0.85);
        p = Math.max(0, Math.min(1, p));
      }
      this.mask.style.setProperty("--p", p.toFixed(3));
    }
    if (!this.lockChapter) {
      const chs = root.querySelectorAll("[data-chapter]");
      let best = this.state.chapter, bd = 1e9; const mid = vh * 0.5;
      chs.forEach(function (el, i) {
        const r = el.getBoundingClientRect();
        if (r.height === 0) return;
        const d = Math.abs(r.top + r.height / 2 - mid);
        if (d < bd) { bd = d; best = i; }
      });
      if (best !== this.state.chapter) this.setState({ chapter: best });
    }
  }

  goChapter(i) {
    const self = this; const n = Math.max(0, Math.min(3, i));
    this.setState({ chapter: n });
    this.lockChapter = true;
    clearTimeout(this.lockT);
    this.lockT = setTimeout(function () { self.lockChapter = false; }, 1100);
    const el = this.root && this.root.querySelectorAll("[data-chapter]")[n];
    if (el && el.scrollIntoView) el.scrollIntoView({ behavior: this.motionOff() ? "auto" : "smooth", block: "center" });
  }


  showToast(msg) {
    const self = this; clearTimeout(this.toastT);
    this.setState({ toast: msg });
    this.toastT = setTimeout(function () { self.setState({ toast: "" }); }, msg.length > 70 ? 6500 : 4200);
  }

  stubVals() {
    const self = this; const k = this.state.stub; const st = k ? STUBS[k] : null;
    return {
      stubOpen: !!st,
      stubData: st ? { section: st.section, title: st.title, items: st.items, link: st.link || "#", linkLabel: st.linkLabel, hasLink: !!st.link } : { items: [] },
      closeStub: function () { self.setState({ stub: null }); },
      onStubKey: function (e) { if (e.key === "Escape") { e.stopPropagation(); self.setState({ stub: null }); } },
      setStubClose: function (el) { self.stubClose = el; },
      toast: this.state.toast || "", toastOn: !!this.state.toast
    };
  }

  navVals() {
    const self = this;
    return { setPageRoot: function (el) { self.pageRoot = el; } };
  }

  pr() { return this.pageRoot || this.root || document; }

  scroller() {
    const root = this.pr(); if (!root || root === document) return null;
    const rw = root.getBoundingClientRect().width;
    let n = root.parentElement;
    while (n && n !== document.body && n !== document.documentElement) {
      const cs = window.getComputedStyle(n);
      if (/(auto|scroll)/.test(cs.overflowY) && n.scrollHeight > n.clientHeight + 4) {
        const w = n.getBoundingClientRect().width;
        return Math.abs(w - rw) < 48 ? n : null;
      }
      n = n.parentElement;
    }
    return null;
  }

  pageTop() {
    const self = this;
    const run = function () {
      try { window.scrollTo(0, 0); } catch (x) {}
      try { document.documentElement.scrollTop = 0; document.body.scrollTop = 0; } catch (x) {}
      const sc = self.scroller(); if (sc) sc.scrollTop = 0;
    };
    run(); requestAnimationFrame(run); setTimeout(run, 160);
  }

  goTo(id, focus) {
    if (!id || id === "top") { this.pageTop(); return; }
    const root = this.pr();
    let el = null; try { el = root.querySelector("#" + id); } catch (x) {}
    if (!el) return;
    const reduced = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    if (el.scrollIntoView) el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
    if (focus) {
      if (!el.hasAttribute("tabindex") && !/^(A|BUTTON|INPUT|SELECT|TEXTAREA)$/.test(el.tagName)) el.setAttribute("tabindex", "-1");
      try { el.focus({ preventScroll: true }); } catch (x) {}
    }
  }

  inPage(e, el, g) {
    if (el.tagName !== "A") return false;
    if (g("data-stub") || g("data-toast") || g("data-co")) return false;
    const self = this; const href = g("href"); const here = this.pageFile;
    const local = href === here || href === "#" || href.charAt(0) === "#";
    if (!local) return false;
    const close = { openMenu: null, mobileOpen: false, searchOpen: false };
    if (g("data-ld") && this.openDetail) { e.preventDefault(); e.stopPropagation(); this.setState(close); this.openDetail(g("data-ld")); return true; }
    if (g("data-lq") && this.applyQuery) { e.preventDefault(); e.stopPropagation(); this.setState(close); this.applyQuery(g("data-lq") === "*" ? "" : g("data-lq")); return true; }
    if (href === "#") return false;
    e.preventDefault(); e.stopPropagation();
    const id = href === here ? "" : href.slice(1);
    const wasDetail = !!this.state.detailId && this.closesDetailOnJump;
    const patch = Object.assign({}, close); if (wasDetail) { patch.detailId = null; this.skipResultsJump = true; }
    this.setState(patch);
    setTimeout(function () { self.goTo(id, !!id); }, wasDetail ? 90 : 40);
    return true;
  }

  renderVals() {
    const s = this.state; const self = this;
    const navData = [{"id": "fund", "label": "Funding & Lending", "links": [{"t": "Loan products", "d": "Below-market financing for rural housing developers", "href": "#", "stub": "loans", "ld": "", "lq": "", "co": ""}, {"t": "How to apply", "d": "Eligibility, requirements and next steps", "href": "#", "stub": "apply", "ld": "", "lq": "", "co": ""}, {"t": "Impact & stories", "d": "Homes and projects HAC loans helped build", "href": "#", "stub": "lendingImpact", "ld": "", "lq": "", "co": ""}]}, {"id": "support", "label": "Get Expert Support", "links": [{"t": "Technical assistance", "d": "Guidance for rural housing organizations", "href": "#", "stub": "ta", "ld": "", "lq": "", "co": ""}, {"t": "OneRural capacity building", "d": "Customized, one-on-one organizational support", "href": "#", "stub": "onerural", "ld": "", "lq": "", "co": ""}, {"t": "Multifamily housing preservation", "d": "Center for Rural Multifamily Housing Preservation", "href": "#", "stub": "preservation", "ld": "", "lq": "", "co": ""}, {"t": "Disaster resilience", "d": "Rural Resilience in the Face of Disaster", "href": "#", "stub": "disaster", "ld": "", "lq": "", "co": ""}, {"t": "Looking for housing help?", "d": "Find local resources for your household", "href": "#", "stub": "housingHelp", "ld": "", "lq": "", "co": ""}]}, {"id": "research", "label": "Research & Resources", "current": false, "links": [{"t": "Research & Resource Library", "d": "Search reports, briefs and toolkits", "href": "library.html", "stub": "", "ld": "", "lq": "*", "co": ""}, {"t": "Taking Stock", "d": "HAC’s once-a-decade look at rural housing", "href": "library.html", "stub": "", "ld": "taking-stock-2023", "lq": "", "co": ""}, {"t": "Rural Voices magazine", "d": "HAC’s quarterly magazine", "href": "#", "stub": "ruralVoices", "ld": "", "lq": "", "co": ""}, {"t": "Data tools", "d": "Rural, Veterans and Heirs’ Property Central", "href": "library.html", "stub": "", "ld": "", "lq": "*", "co": ""}]}, {"id": "training", "label": "Training & Events", "links": [{"t": "Upcoming training & webinars", "d": "See what’s coming up and register", "href": "#training", "stub": "", "ld": "", "lq": "", "co": ""}, {"t": "National Rural Housing Conference", "d": "HAC’s national conference", "href": "#", "stub": "conference", "ld": "", "lq": "", "co": ""}, {"t": "Recordings & materials", "d": "Slides and recordings from past webinars", "href": "#", "stub": "recordings", "ld": "", "lq": "", "co": ""}]}, {"id": "consult", "label": "Consulting", "current": false, "links": [{"t": "Consulting Products Hub", "d": "Consulting services for rural housing organizations", "href": "consulting.html", "stub": "", "ld": "", "lq": "", "co": ""}, {"t": "Request a consultation", "d": "Tell us about your project", "href": "consulting.html", "stub": "", "ld": "", "lq": "", "co": "1"}]}, {"id": "about", "label": "About HAC", "links": [{"t": "Our story", "d": "Working in rural America since 1971", "href": "#", "stub": "about", "ld": "", "lq": "", "co": ""}, {"t": "Impact & annual reports", "d": "Impact, annual reports and financials", "href": "#", "stub": "impact", "ld": "", "lq": "", "co": ""}, {"t": "Board & staff", "d": "HACsters and the board of directors", "href": "#", "stub": "staff", "ld": "", "lq": "", "co": ""}, {"t": "Careers", "d": "Work at HAC", "href": "#", "stub": "careers", "ld": "", "lq": "", "co": ""}, {"t": "Contact", "d": "Washington, D.C. · (202) 842-8600", "href": "#footer", "stub": "", "ld": "", "lq": "", "co": ""}]}];
    const navItems = navData.map(function (n) {
      const open = s.openMenu === n.id;
      return { label: n.label, panelId: "menu-" + n.id, open: open, expanded: open ? "true" : "false",
        toggle: function () { self.setState({ openMenu: open ? null : n.id }); },
        links: n.links };
    });

    const accents = ["#F0B526", "#ADD16B", "#9FD3E4", "#F6F3EB"];
    const labels = ["Lending", "Assistance", "Research", "Policy"];
    const ch = s.chapter;
    const chapterNav = labels.map(function (l, i) {
      return { n: "0" + (i + 1), label: l, current: i === ch ? "step" : "false", go: function () { self.goChapter(i); } };
    });

    const stories = [
      { place: "Bowling Green, Florida", title: "Keeping rental homes affordable in Bowling Green.",
        intro: "In this small Florida town, affordable rental housing is scarce and the community depends on it. When the Azalea Apartments faced an uncertain future, Florida Non-Profit Housing, Inc. turned to HAC to help preserve the property.",
        challenge: "Scarce affordable rentals at risk of being lost.",
        role: "Predevelopment financing from HAC’s loan fund, alongside support for a local nonprofit.",
        result: "A local nonprofit working to keep Azalea Apartments affordable.", href: "#" },
      { place: "Tupelo, Mississippi", title: "From vacant milk plant to homes for seniors.",
        intro: "A vacant Carnation milk plant in Tupelo is being turned into homes for seniors. A $325,000 HAC loan, plus two six-month extensions, carried the developer through rising construction costs and unexpected funding gaps.",
        challenge: "Cost increases and funding gaps during predevelopment.",
        role: "A $325,000 loan, and the patience to extend it twice.",
        result: "Homes for seniors in a building the town already knows.", href: "#" },
      { place: "New Waverly, Texas · pop. 914", title: "Young builders, new homes in New Waverly.",
        intro: "For nearly 25 years, Walker Montgomery Community Development Corporation has built affordable housing across several Gulf Coast counties. Through YouthBuild, young people learn professional skills while completing an average of two new homes a year.",
        challenge: "Building affordable homes with limited local resources.",
        role: "A long-time HAC partner.",
        result: "New homes, and young people learning a trade.", href: "#" }
    ];
    const st = s.story;
    const storyDots = stories.map(function (x, i) {
      return { label: "Story " + (i + 1) + ": " + x.place, current: i === st ? "true" : "false", go: function () { self.setState({ story: i }); } };
    });

    const allPubs = [
      { lid: "section-515-brief", series: "Rural Research Brief", title: "USDA’s Section 515 Multifamily Housing Portfolio Continues to Shrink", date: "2026", type: "Research brief", tags: "preservation rental section 515 usda policy multifamily", bg: "#063B4D", fg: "#F6F3EB", acc: "#F0B526" },
      { lid: "home-heating-brief", series: "Rural Research Brief", title: "It’s Cold Out There! Home Heating (and the Lack of) in Rural America", date: "Feb 2026", type: "Research brief", tags: "housing conditions energy heating", bg: "#9FD3E4", fg: "#063B4D", acc: "#063B4D" },
      { lid: "rural-voices-capital", series: "Rural Voices", title: "You Can Do This Because You Are Small: Finding Capital for Affordable Rural Housing", date: "Feb 2026", type: "Magazine", tags: "financing capital lending", bg: "#F0B526", fg: "#182B30", acc: "#063B4D" },
      { lid: "time-to-build", series: "HAC Report", title: "Time to Build: How Do We Develop More (Affordable) Housing in Rural America?", date: "Oct 2025", type: "Report", tags: "development production policy", bg: "#ADD16B", fg: "#182B30", acc: "#063B4D" },
      { lid: "farmworker-brief", series: "Rural Research Brief", title: "Creating a Better Understanding of Farmworker Communities and Their Housing Conditions", date: "Apr 2024", type: "Research brief", tags: "farmworker housing conditions", bg: "#064760", fg: "#F6F3EB", acc: "#ADD16B" },
      { lid: "taking-stock-2023", series: "Taking Stock", title: "Taking Stock of Rural America (2023 edition)", date: "2023", type: "Data", tags: "data demographics poverty housing conditions", bg: "#182B30", fg: "#F6F3EB", acc: "#F0B526" }
    ];
    const chipDefs = [
      { label: "Housing preservation", q: "preservation" }, { label: "Farmworker housing", q: "farmworker" },
      { label: "Rural policy", q: "policy" }, { label: "Financing & capital", q: "capital" },
      { label: "Housing conditions", q: "conditions" }, { label: "Rural veterans", q: "veterans" }
    ];
    const q = (s.query || "").trim().toLowerCase();
    const filtered = allPubs.filter(function (p) {
      const hay = (p.title + " " + p.series + " " + p.tags).toLowerCase();
      const okQ = !q || q.split(/\s+/).every(function (w) { return hay.indexOf(w) >= 0; });
      const okT = s.type === "all" || p.type === s.type;
      return okQ && okT;
    });
    const filtering = !!q || s.type !== "all";
    const pubs = (filtering ? filtered : allPubs.slice(0, 4)).map(function (p) {
      return Object.assign({}, p, { go: function () { try { window.localStorage.removeItem("hac.libraryQuery"); window.localStorage.setItem("hac.libraryDetail", p.lid); } catch (e) {} } });
    });
    let searchStatus = "Showing 4 featured publications from a library of 120+ reports, guides and analyses.";
    if (filtering) searchStatus = filtered.length + (filtered.length === 1 ? " featured publication matches" : " featured publications match") + (q ? " “" + s.query.trim() + "”." : ".");
    if (s.submitted) searchStatus += " Press Search to open these results in the library at";
    const route = "/resources?q=" + encodeURIComponent(s.query.trim()) + (s.type !== "all" ? "&type=" + encodeURIComponent(s.type) : "");
    const chips = chipDefs.map(function (c) {
      const on = q === c.q;
      return { label: c.label, pressed: on ? "true" : "false",
        toggle: function () { self.setState({ query: on ? "" : c.q, submitted: false }); },
        toggleAndGo: function () { self.setState({ query: c.q, searchOpen: false, submitted: true }); self.scrollTo("research"); } };
    });

    const statDefs = [
      { n: 340, pre: "$", suf: "M+", full: "More than $340 million", label: "invested in organizations building affordable homes in rural communities" },
      { n: 70000, pre: "", suf: "+", full: "More than 70,000 homes", label: "created across rural America with HAC’s help" },
      { n: 200000, pre: "", suf: "+", full: "More than 200,000 hours", label: "of training for people working to improve rural communities" },
      { n: 120, pre: "", suf: "+", full: "More than 120 publications", label: "reports, guides and analyses published by HAC" }
    ];
    const stats = statDefs.map(function (d) {
      const v = Math.round(d.n * s.statP);
      return { display: d.pre + v.toLocaleString("en-US") + d.suf, full: d.full + " " + d.label, label: d.label };
    });

    const paused = s.motionPaused;
    const rootClass = [s.ready ? "motion-ready" : "", paused ? "motion-paused" : "", this.props.staticPreview === true ? "motion-static" : ""].join(" ");

    return Object.assign(this.stubVals(), this.navVals(), {
      rootClass: rootClass,
      setRoot: function (el) { self.root = el; },
      setNav: function (el) { self.nav = el; },
      setMask: function (el) { self.mask = el; },
      setSearchInput: function (el) { self.searchInput = el; },
      setVideoClose: function (el) { self.videoClose = el; },
      setVideo: function (el) { self.videoEl = el; },
      navClass: (s.navSolid ? "is-solid " : "") + (s.navHidden ? "is-hidden " : "") + (s.mobileOpen ? "is-open" : ""),
      navItems: navItems,
      closeMenus: function () { self.setState({ openMenu: null, mobileOpen: false }); },
      mobileOpen: s.mobileOpen, mobileClosed: !s.mobileOpen, mobileExpanded: s.mobileOpen ? "true" : "false",
      toggleMobile: function () { self.setState({ mobileOpen: !s.mobileOpen, openMenu: null }); },
      openSearch: function () { self.lastFocus = document.activeElement; self.setState({ searchOpen: true, openMenu: null, mobileOpen: false }); },
      closeSearch: function () { self.setState({ searchOpen: false }); },
      searchOpen: s.searchOpen,
      openVideo: function () { self.lastFocus = document.activeElement; self.setState({ videoOpen: true }); },
      closeVideo: function () { self.setState({ videoOpen: false }); },
      videoOpen: s.videoOpen,
      onKey: function (e) {
        if (e.key === "Escape") {
          if (s.searchOpen || s.videoOpen || s.openMenu || s.mobileOpen) {
            e.stopPropagation();
            self.setState({ searchOpen: false, videoOpen: false, openMenu: null, mobileOpen: false });
          }
        }
      },
      maskStart: "1",
      ch0: ch === 0 ? "is-active" : "", ch1: ch === 1 ? "is-active" : "", ch2: ch === 2 ? "is-active" : "", ch3: ch === 3 ? "is-active" : "",
      accent: accents[ch], accentW: ((ch + 1) * 25) + "%", chapterNum: "0" + (ch + 1),
      chapterNav: chapterNav,
      prevChapter: function () { self.goChapter(ch - 1); }, nextChapter: function () { self.goChapter(ch + 1); },
      prevDisabled: ch === 0, nextDisabled: ch === 3,
      stats: stats,
      story: stories[st], storyCount: "0" + (st + 1) + " / 0" + stories.length, storyDots: storyDots,
      s0: st === 0 ? "is-active" : "", s1: st === 1 ? "is-active" : "", s2: st === 2 ? "is-active" : "",
      prevStory: function () { self.setState({ story: (st + stories.length - 1) % stories.length }); },
      nextStory: function () { self.setState({ story: (st + 1) % stories.length }); },
      query: s.query, type: s.type,
      onQuery: function (e) { self.setState({ query: e.target.value, submitted: false }); },
      onType: function (e) { self.setState({ type: e.target.value, submitted: false }); },
      onSearch: function (e) { e.preventDefault(); self.setState({ submitted: true }); },
      handoff: function () { try { window.localStorage.removeItem("hac.libraryDetail"); window.localStorage.setItem("hac.libraryQuery", (self.state.query || "").trim()); } catch (e) {} },
      clearHandoff: function () { try { window.localStorage.removeItem("hac.libraryDetail"); window.localStorage.removeItem("hac.libraryQuery"); } catch (e) {} },
      onSearchOverlay: function (e) { e.preventDefault(); self.setState({ searchOpen: false, submitted: true }); self.scrollTo("research"); },
      chips: chips, pubs: pubs, noResults: pubs.length === 0, searchStatus: searchStatus, showRoute: s.submitted, route: route,
      email: s.email, emailInvalid: s.emailInvalid, signupMsg: s.signupMsg, msgClass: s.msgClass,
      onEmail: function (e) { self.setState({ email: e.target.value }); },
      onSignup: function (e) {
        e.preventDefault();
        const v = (s.email || "").trim();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) {
          self.setState({ emailInvalid: "true", msgClass: "err", signupMsg: "Please enter a valid email address, like name@organization.org." });
        } else {
          self.setState({ emailInvalid: "false", msgClass: "ok", signupMsg: "Thanks for signing up. (This is a demo, so nothing was actually sent.)", email: "" });
        }
      }
    });
  }

  scrollTo(id) {
    const self = this;
    setTimeout(function () {
      const el = self.root && self.root.querySelector("#" + id);
      if (el && el.scrollIntoView) el.scrollIntoView({ behavior: self.motionOff() ? "auto" : "smooth", block: "start" });
    }, 60);
  }
}

return Component;
})(window.DCLogic);
