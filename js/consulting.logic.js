window.DC_LOGIC=(function(DCLogic){

const CMS_KEY = "hac.cms.v1";
let CMS_RAW = null, CMS_VAL = {};
function cmsRead() { let raw = null; try { raw = window.localStorage.getItem(CMS_KEY); } catch (e) {} if (raw !== CMS_RAW) { CMS_RAW = raw; try { CMS_VAL = JSON.parse(raw || "null") || {}; } catch (e) { CMS_VAL = {}; } } return CMS_VAL; }
const STUBS = {"loans": {"section": "Funding & Lending", "title": "Loan products", "items": ["List each HAC loan fund with what it can pay for and who can borrow", "Explain how HAC’s below-market loans fit alongside other financing", "Connect borrowers with HAC’s lending staff"], "link": "https://ruralhome.org/our-work/lending/impact-and-stories/", "linkLabel": "See HAC lending on ruralhome.org"}, "apply": {"section": "Funding & Lending", "title": "How to apply for a HAC loan", "items": ["Walk through the steps from first call to closing", "Spell out eligibility and what documents to have ready", "Offer a contact form that goes straight to the lending team"], "link": "", "linkLabel": ""}, "lendingImpact": {"section": "Funding & Lending", "title": "Lending impact and stories", "items": ["Show the homes and projects HAC loans helped build", "Let visitors browse stories by state and type of project", "Link each story to related loan products"], "link": "https://ruralhome.org/our-work/lending/impact-and-stories/", "linkLabel": "Lending impact and stories on ruralhome.org"}, "ta": {"section": "Get Expert Support", "title": "Technical assistance", "items": ["Explain HAC’s one-on-one technical assistance and formal trainings", "Include a request form that goes to the right staff", "Show related training and resources"], "link": "https://ruralhome.org/our-work/technical-assistance/", "linkLabel": "Technical assistance on ruralhome.org"}, "onerural": {"section": "Get Expert Support", "title": "OneRural", "items": ["Describe HAC’s customized, one-on-one support for rural organizations", "Explain who can take part and how to apply", "Share stories from participating organizations"], "link": "https://ruralhome.org/category/about-hac/impact/success-stories/", "linkLabel": "HAC success stories on ruralhome.org"}, "preservation": {"section": "Get Expert Support", "title": "Center for Rural Multifamily Housing Preservation", "items": ["Explain the Center’s work on keeping rural rental housing affordable", "Gather preservation tools, research and trainings in one place", "Connect owners and nonprofits with HAC staff"], "link": "https://ruralhome.org/our-work/center-rural-multi-family-housing-preservation/", "linkLabel": "The Center on ruralhome.org"}, "disaster": {"section": "Get Expert Support", "title": "Rural Resilience in the Face of Disaster", "items": ["Explain HAC’s disaster resilience work with rural communities", "Collect recovery resources and research", "Point communities to help after a disaster"], "link": "https://ruralhome.org/rural-resilience-in-face-of-disaster/", "linkLabel": "Rural Resilience on ruralhome.org"}, "housingHelp": {"section": "Get Expert Support", "title": "Find housing help", "items": ["Explain plainly that HAC works with organizations, not individual households", "Point people to local help in their state, like USDA Rural Development offices, housing agencies and local nonprofits", "Keep the referral list in the content system so staff can update it"], "link": "", "linkLabel": ""}, "ruralVoices": {"section": "Research & Resources", "title": "Rural Voices magazine", "items": ["Show every issue of HAC’s quarterly magazine", "Give each article its own readable page, not just a PDF", "Let readers browse issues by topic"], "link": "https://ruralhome.org/information-center/", "linkLabel": "HAC’s Information Center"}, "events": {"section": "Training & Events", "title": "Training and events calendar", "items": ["List upcoming trainings, webinars and conferences", "Register through the tool HAC already uses", "Keep recordings and slides from past sessions, sorted by topic"], "link": "", "linkLabel": ""}, "symposium": {"section": "Training & Events", "title": "2026 National Rural Veterans Housing Symposium", "items": ["Give the date, time and agenda (December 16, 10:00 am to 4:00 pm EST)", "Link to registration", "Share recordings and materials afterward"], "link": "", "linkLabel": ""}, "webinarSeries": {"section": "Training & Events", "title": "Preserving Rural Rental Housing webinar series", "items": ["List every session in the series with dates", "Post recordings and slides after each one", "Link to related preservation resources"], "link": "", "linkLabel": ""}, "conference": {"section": "Training & Events", "title": "National Rural Housing Conference", "items": ["Introduce HAC’s national conference", "Send visitors to registration and the full program"], "link": "https://buildrural.org/", "linkLabel": "buildrural.org"}, "recordings": {"section": "Training & Events", "title": "Recordings and materials", "items": ["Collect recordings and slides from past HAC webinars", "Let people search and filter by topic", "Add captions and transcripts to every recording"], "link": "", "linkLabel": ""}, "about": {"section": "About HAC", "title": "Our story", "items": ["Tell HAC’s history since 1971", "Explain the mission and how HAC works", "Link to leadership and annual reports"], "link": "https://ruralhome.org/about-hac/history/", "linkLabel": "HAC’s history on ruralhome.org"}, "board": {"section": "About HAC", "title": "Board of directors", "items": ["Introduce each board member", "Explain how the board works"], "link": "", "linkLabel": ""}, "staff": {"section": "About HAC", "title": "Staff", "items": ["Introduce the HACsters by team", "Make it easy to find the right contact"], "link": "", "linkLabel": ""}, "careers": {"section": "About HAC", "title": "Careers", "items": ["List open positions", "Describe what it’s like to work at HAC", "Link to applications"], "link": "", "linkLabel": ""}, "impact": {"section": "About HAC", "title": "Our impact", "items": ["Show HAC’s published impact figures", "Tell the stories behind them", "Link to annual reports"], "link": "https://ruralhome.org/impact/", "linkLabel": "HAC’s impact page"}, "annual": {"section": "About HAC", "title": "Annual reports", "items": ["Keep every annual report in one place", "Give each one a short summary page, not just a PDF"], "link": "https://ruralhome.org/category/about-hac/abt-hac-rpts/", "linkLabel": "Annual reports on ruralhome.org"}, "financials": {"section": "About HAC", "title": "Financial information", "items": ["Share audited financials and tax filings", "Explain how HAC is funded"], "link": "", "linkLabel": ""}, "donate": {"section": "Support HAC", "title": "Donate", "items": ["Take gifts through HAC’s secure donation provider", "Explain ways to give and what gifts support"], "link": "", "linkLabel": ""}, "partner": {"section": "Support HAC", "title": "Partner with HAC", "items": ["Explain how funders, lenders and companies partner with HAC", "Share partnership stories", "Offer a contact form for partnership inquiries"], "link": "", "linkLabel": ""}, "policy": {"section": "Policy", "title": "Policy and advocacy", "items": ["Share HAC’s policy priorities", "Post statements, testimony and comment letters", "Track rural housing legislation as it moves"], "link": "https://ruralhome.org/category/policy/", "linkLabel": "HAC policy on ruralhome.org"}, "news": {"section": "News", "title": "All news", "items": ["List HAC news, statements and research releases", "Let visitors filter by type and topic", "Link to the HAC News newsletter archive"], "link": "https://ruralhome.org/category/news/", "linkLabel": "HAC news on ruralhome.org"}, "farmBill": {"section": "News", "title": "HAC statement on the new bicameral, bipartisan Farm Bill", "items": ["Publish the full statement as a readable article", "Link to related policy updates"], "link": "https://ruralhome.org/category/policy/", "linkLabel": "HAC policy on ruralhome.org"}, "roadAct": {"section": "Policy", "title": "Tracking rural provisions in the 21st Century ROAD to Housing Act", "items": ["Track each rural provision and its implementation status", "Let staff update the tracker without a developer"], "link": "https://ruralhome.org/category/policy/", "linkLabel": "HAC policy on ruralhome.org"}, "stories": {"section": "Stories", "title": "Full story pages", "items": ["Tell each story in full, with photos approved by HAC and its partners", "Link to the loans, help and research involved"], "link": "https://ruralhome.org/category/about-hac/impact/success-stories/", "linkLabel": "HAC success stories on ruralhome.org"}, "accessibility": {"section": "Website", "title": "Accessibility statement", "items": ["State HAC’s commitment to WCAG 2.2 Level AA", "Explain how to report a problem or ask for another format"], "link": "", "linkLabel": ""}, "privacy": {"section": "Website", "title": "Privacy policy", "items": ["Carry over HAC’s current privacy policy", "Explain what the site collects, including analytics and forms"], "link": "", "linkLabel": ""}, "civilRights": {"section": "Website", "title": "Civil rights", "items": ["Carry over HAC’s civil rights and equal opportunity notices"], "link": "", "linkLabel": ""}, "terms": {"section": "Website", "title": "Terms of use", "items": ["Set out the terms for using the website"], "link": "", "linkLabel": ""}};
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = {
      stub: null, toast: "",
      openMenu: null, mobileOpen: false, navHidden: false,
      query: "", area: "all", need: "all", detailId: null,
      formOpen: false, formDone: false, submitted: false, doneName: "", doneArea: "",
      f: { name: "", org: "", email: "", type: "", state: "", area: "", needs: "" },
      anim: 0
    };
  }

  // Structured catalog. Each record is one illustrative service area, shaped so
  // staff could later create and edit these in the content system.
  services() {
    const base = this.baseServices(); const ov = cmsRead().consult || {};
    const fill = { whoFor: [], challenges: [], support: [], program: "", resources: [], training: [], keywords: "", needs: [], acc: "#F0B526", pos: "50% 50%" };
    const out = base.map(function (b) { return ov[b.id] ? Object.assign({}, b, { title: ov[b.id].title, category: ov[b.id].category, summary: ov[b.id].summary, overview: ov[b.id].overview, img: ov[b.id].img, alt: ov[b.id].alt, needs: ov[b.id].needs || b.needs, status: ov[b.id].status }) : b; });
    Object.keys(ov).forEach(function (id) { if (!base.some(function (b) { return b.id === id; })) out.push(Object.assign({}, fill, ov[id])); });
    return out.filter(function (c) { return c.status !== "draft"; });
  }

  baseServices() {
    return [
      { id: "housing-development", category: "Housing Development", title: "Planning and developing affordable homes", acc: "#F0B526",
        summary: "Support for organizations exploring the planning and development of affordable housing.",
        overview: "For groups thinking about building, from a first idea for a few homes to a larger rental or homeownership project. Support could cover how to scope a project, line up partners and plan the steps before construction.",
        needs: ["develop", "finance", "community"], keywords: "construction new homes rental homeownership self-help predevelopment site planning partners",
        img: "/assets/pillar-lending.754b423c.jpg", pos: "40% 40%", alt: "Builders raise the wood frame of a new home, with finished houses and wooded hills behind them.",
        whoFor: ["Nonprofit housing developers taking on a first or larger project", "Community organizations adding housing to their work", "Groups in high-need rural places with few local developers"],
        challenges: ["Knowing where to start and in what order", "Finding partners, sites and funding at the same time", "Rising construction costs and funding gaps"],
        support: ["Talking through project scope and early planning", "Pointing to relevant funding sources and HAC’s loan fund", "Connecting with peer organizations that have done similar work"],
        program: "HAC’s loan fund provides seed money and low-cost financing to rural housing developers.",
        resources: [{ label: "Time to Build: How Do We Develop More (Affordable) Housing in Rural America?", kind: "Research report", detail: "time-to-build" }, { label: "Finding Capital for Affordable Rural Housing", kind: "Rural Voices", detail: "rural-voices-capital" }],
        training: [{ label: "Upcoming HAC training and webinars", kind: "Training & Events", stub: "events" }] },
      { id: "housing-preservation", category: "Housing Preservation", title: "Keeping existing homes affordable", acc: "#ADD16B",
        summary: "Guidance for organizations working to preserve existing affordable housing.",
        overview: "For owners and nonprofits trying to keep existing affordable homes, especially rural rental properties, in good shape and affordable for the people who live there.",
        needs: ["preserve", "finance"], keywords: "preservation rental section 515 multifamily repair rehabilitation transfer",
        img: "/assets/story-azalea.68804a80.jpg", pos: "60% 50%", alt: "Two-story apartment buildings with porches, palm trees and a shaded walkway.",
        whoFor: ["Nonprofits that own or want to acquire rural rental housing", "Organizations working with aging USDA-financed properties", "Groups planning major repairs"],
        challenges: ["Older properties that need repairs", "Rental properties at risk of leaving affordable programs", "Complicated transfers and financing"],
        support: ["Understanding preservation options", "Thinking through repair and transfer plans", "Finding related research, training and financing"],
        program: "HAC runs the Center for Rural Multifamily Housing Preservation.",
        resources: [{ label: "USDA’s Section 515 Multifamily Housing Portfolio Continues to Shrink", kind: "Rural Research Brief", detail: "section-515-brief" }, { label: "Search the library for preservation", kind: "Library search", query: "preservation" }],
        training: [{ label: "Preserving Rural Rental Housing webinar series", kind: "Webinar series", stub: "webinarSeries" }] },
      { id: "organizational-capacity", category: "Organizational Capacity", title: "Strengthening your organization", acc: "#9FD3E4",
        summary: "Support for strengthening organizational capabilities, planning, and operations.",
        overview: "HAC’s technical assistance focuses on building the capacity of local leaders in nonprofit organizations so they can help their own communities. This area could cover planning, operations and growing a team.",
        needs: ["capacity", "community"], keywords: "capacity board staff strategic planning operations leadership onerural nonprofit growth",
        img: "/assets/training.cd5cb155.jpg", pos: "60% 40%", alt: "A trainer leads a lively session with rural housing professionals around a table.",
        whoFor: ["Small or growing rural nonprofits", "New executive directors and boards", "Organizations taking on new programs"],
        challenges: ["Thin staff stretched across many roles", "Planning for growth or leadership change", "Building systems that hold up over time"],
        support: ["One-on-one guidance on organizational questions", "Training for staff and board members", "Peer learning with similar groups around the country"],
        program: "Through OneRural, HAC offers customized, one-on-one support to rural organizations working in housing and community development.",
        resources: [{ label: "Search the library for capacity building", kind: "Library search", query: "capacity" }],
        training: [{ label: "Upcoming HAC training and webinars", kind: "Training & Events", stub: "events" }] },
      { id: "financial-feasibility", category: "Financial Feasibility", title: "Testing feasibility and funding strategy", acc: "#F0B526",
        summary: "Guidance related to project feasibility, funding strategies, and financial planning.",
        overview: "For organizations that need to know whether a project pencils out, and how to put together the funding to get it built or kept affordable.",
        needs: ["finance", "develop", "preserve"], keywords: "feasibility funding financing budget pro forma capital loans grants tax credits usda",
        img: "/assets/pillar-ta.2c7632b7.jpg", pos: "50% 45%", alt: "A housing advisor points to site plans while two local partners review them at a table.",
        whoFor: ["Organizations weighing whether to take on a project", "Developers piecing together several funding sources", "Groups new to federal housing programs"],
        challenges: ["Funding gaps that appear late in a project", "Understanding USDA and other federal programs", "Matching the project to the right mix of money"],
        support: ["Reviewing early project numbers and assumptions", "Explaining funding programs and how they fit together", "Pointing to HAC lending where it may fit"],
        program: "HAC has provided below-market financing for affordable housing and community development since 1971.",
        resources: [{ label: "USDA Rural Development Housing Activity Report, FY 2024", kind: "Data report", detail: "usda-fy2024" }, { label: "Finding Capital for Affordable Rural Housing", kind: "Rural Voices", detail: "rural-voices-capital" }],
        training: [{ label: "Upcoming HAC training and webinars", kind: "Training & Events", stub: "events" }] },
      { id: "research-data", category: "Research & Data", title: "Understanding local housing needs", acc: "#9FD3E4",
        summary: "Support for understanding housing needs and using data to inform decisions.",
        overview: "For organizations that need solid numbers about their community, to plan a project, make the case to funders or talk with policymakers.",
        needs: ["data", "community"], keywords: "data research needs assessment census demographics taking stock rural data central maps",
        img: "/assets/pillar-research.2be1c079.jpg", pos: "50% 50%", alt: "A researcher takes notes beside printed county maps, reports and a laptop showing rural housing data.",
        whoFor: ["Organizations preparing grant or loan applications", "Local governments and planners", "Coalitions making the case for rural housing"],
        challenges: ["Rural data that is hard to find or easy to misread", "Turning numbers into a clear story", "Knowing which sources funders trust"],
        support: ["Using HAC’s data tools and publications", "Interpreting rural housing data for your area", "Pointing to relevant HAC research"],
        program: "HAC publishes Taking Stock and runs Rural Data Central.",
        resources: [{ label: "Taking Stock of Rural America (2023)", kind: "Research report", detail: "taking-stock-2023" }, { label: "Browse all research and data", kind: "Library", query: "" }],
        training: [{ label: "Upcoming HAC training and webinars", kind: "Training & Events", stub: "events" }] },
      { id: "rural-placemaking", category: "Rural Placemaking", title: "Community-centered planning", acc: "#ADD16B",
        summary: "Community-centered approaches to planning and local development.",
        overview: "Rural placemaking is a community-led process, often with arts and culture as drivers. This area could help communities plan housing as part of a bigger picture of how the place works and feels.",
        needs: ["community", "capacity"], keywords: "placemaking arts culture design main street community facilities planning engagement",
        img: "/assets/landscape.0580d1da.jpg", pos: "70% 60%", alt: "A small town of white houses and a church steeple among wooded hills at sunrise.",
        whoFor: ["Small towns planning for their future", "Community groups working on main streets and public spaces", "Organizations linking housing with community facilities"],
        challenges: ["Getting residents involved early", "Connecting housing to the wider community plan", "Finding resources for community facilities"],
        support: ["Sharing approaches to community-led planning", "Connecting with design and placemaking resources", "Linking housing plans with community facilities"],
        program: "HAC was the National Endowment for the Arts’ partner for the Citizens’ Institute on Rural Design.",
        resources: [{ label: "Search the library for community development", kind: "Library search", query: "community" }],
        training: [{ label: "National Rural Housing Conference", kind: "Conference", stub: "conference" }] }
    ];
  }

  componentDidMount() {
    const pself = this;
    this.pageFile = "consulting.html";
    this.closesDetailOnJump = true;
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
    this.openConsultFromLink = function (v) {
      const f = Object.assign({}, self.state.f); if (v && v !== "1") f.area = v;
      self.lastFocus = document.activeElement;
      self.setState({ detailId: null, formOpen: true, formDone: false, submitted: false, f: f });
    };
    try { const co = window.localStorage.getItem("hac.consultOpen"); if (co) { window.localStorage.removeItem("hac.consultOpen"); setTimeout(function () { self.openConsultFromLink(co); }, 60); } } catch (e) {}
    this.onCms = function () { self.setState({ cmsRev: (self.state.cmsRev || 0) + 1 }); };
    window.addEventListener("hac-cms", this.onCms); window.addEventListener("storage", this.onCms); window.addEventListener("focus", this.onCms);
    this.onScroll = function () {
      const y = window.scrollY || 0; const last = self.lastY || 0; let hide = self.state.navHidden;
      if (y > 240 && y > last + 6 && !self.state.openMenu && !self.state.mobileOpen) hide = true;
      else if (y < last - 6 || y <= 240) hide = false;
      self.lastY = y;
      if (hide !== self.state.navHidden) self.setState({ navHidden: hide });
    };
    window.addEventListener("scroll", this.onScroll, { passive: true });
    this.onDocDown = function (e) { if (self.state.openMenu && self.nav && !self.nav.contains(e.target)) self.setState({ openMenu: null }); };
    document.addEventListener("pointerdown", this.onDocDown);
    setTimeout(function () {
      const root = document.querySelector(".con-page"); if (!root) return;
      const els = root.querySelectorAll("[data-reveal]");
      if (self.reduced || !("IntersectionObserver" in window)) { els.forEach(function (el) { el.classList.add("is-in"); }); return; }
      root.classList.add("motion-ready");
      const io = new IntersectionObserver(function (entries) { entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } }); }, { threshold: 0.25 });
      els.forEach(function (el) { io.observe(el); });
      setTimeout(function () { els.forEach(function (el) { el.classList.add("is-in"); }); }, 6000);
    }, 40);
  }

  componentWillUnmount() {
    window.removeEventListener("scroll", this.onScroll);
    document.removeEventListener("pointerdown", this.onDocDown);
    window.removeEventListener("hac-cms", this.onCms); window.removeEventListener("storage", this.onCms); window.removeEventListener("focus", this.onCms);
  }

  componentDidUpdate(prevProps, prev) {
    const pprev = arguments[1] || {};
    if (this.state.stub && !pprev.stub && this.stubClose) this.stubClose.focus();
    if (!this.state.stub && pprev.stub && this.stubFocus && this.stubFocus.focus) { try { this.stubFocus.focus(); } catch (x) {} }

    const s = this.state;
    if (s.detailId && !prev.detailId && this.detailClose) this.detailClose.focus();
    if (s.formOpen && !prev.formOpen) { const self = this; setTimeout(function () { const el = document.getElementById("f-name"); if (el) el.focus(); else if (self.formClose) self.formClose.focus(); }, 30); }
    if (s.tries !== prev.tries && this.errBox) this.errBox.focus();
    if (s.anim !== prev.anim && !this.reduced) { const ul = document.querySelector(".con-cards"); if (ul) { ul.classList.remove("is-anim"); void ul.offsetWidth; ul.classList.add("is-anim"); } }
    if ((!s.detailId && prev.detailId && !s.formOpen) || (!s.formOpen && prev.formOpen)) { if (this.lastFocus && this.lastFocus.focus) this.lastFocus.focus(); }
    const lock = s.mobileOpen || !!s.detailId || s.formOpen;
    if (lock !== this.locked) { this.locked = lock; document.documentElement.style.overflow = lock ? "hidden" : ""; }
  }

  errors(f) {
    const e = {};
    if (!f.name.trim()) e.name = "Enter your name.";
    if (!f.org.trim()) e.org = "Enter your organization’s name.";
    if (!f.email.trim()) e.email = "Enter your email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = "Enter an email address like name@organization.org.";
    if (!f.type) e.type = "Choose your organization type.";
    if (!f.state) e.state = "Choose your state or territory.";
    if (!f.area) e.area = "Choose an area of interest.";
    if (f.needs.trim().length < 10) e.needs = "Tell us a little about what you need (a sentence or two).";
    return e;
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
    const s = this.state; const self = this; const all = this.services();

    const navData = [{"id": "fund", "label": "Funding & Lending", "links": [{"t": "Loan products", "d": "Below-market financing for rural housing developers", "href": "#", "stub": "loans", "ld": "", "lq": "", "co": ""}, {"t": "How to apply", "d": "Eligibility, requirements and next steps", "href": "#", "stub": "apply", "ld": "", "lq": "", "co": ""}, {"t": "Impact & stories", "d": "Homes and projects HAC loans helped build", "href": "#", "stub": "lendingImpact", "ld": "", "lq": "", "co": ""}]}, {"id": "support", "label": "Get Expert Support", "links": [{"t": "Technical assistance", "d": "Guidance for rural housing organizations", "href": "#", "stub": "ta", "ld": "", "lq": "", "co": ""}, {"t": "OneRural capacity building", "d": "Customized, one-on-one organizational support", "href": "#", "stub": "onerural", "ld": "", "lq": "", "co": ""}, {"t": "Multifamily housing preservation", "d": "Center for Rural Multifamily Housing Preservation", "href": "#", "stub": "preservation", "ld": "", "lq": "", "co": ""}, {"t": "Disaster resilience", "d": "Rural Resilience in the Face of Disaster", "href": "#", "stub": "disaster", "ld": "", "lq": "", "co": ""}, {"t": "Looking for housing help?", "d": "Find local resources for your household", "href": "#", "stub": "housingHelp", "ld": "", "lq": "", "co": ""}]}, {"id": "research", "label": "Research & Resources", "current": false, "links": [{"t": "Research & Resource Library", "d": "Search reports, briefs and toolkits", "href": "library.html", "stub": "", "ld": "", "lq": "*", "co": ""}, {"t": "Taking Stock", "d": "HAC’s once-a-decade look at rural housing", "href": "library.html", "stub": "", "ld": "taking-stock-2023", "lq": "", "co": ""}, {"t": "Rural Voices magazine", "d": "HAC’s quarterly magazine", "href": "#", "stub": "ruralVoices", "ld": "", "lq": "", "co": ""}, {"t": "Data tools", "d": "Rural, Veterans and Heirs’ Property Central", "href": "library.html", "stub": "", "ld": "", "lq": "*", "co": ""}]}, {"id": "training", "label": "Training & Events", "links": [{"t": "Upcoming training & webinars", "d": "See what’s coming up and register", "href": "#", "stub": "events", "ld": "", "lq": "", "co": ""}, {"t": "National Rural Housing Conference", "d": "HAC’s national conference", "href": "#", "stub": "conference", "ld": "", "lq": "", "co": ""}, {"t": "Recordings & materials", "d": "Slides and recordings from past webinars", "href": "#", "stub": "recordings", "ld": "", "lq": "", "co": ""}]}, {"id": "consult", "label": "Consulting", "current": true, "links": [{"t": "Consulting Products Hub", "d": "Consulting services for rural housing organizations", "href": "#services", "stub": "", "ld": "", "lq": "", "co": ""}, {"t": "Request a consultation", "d": "Tell us about your project", "href": "#cta-title", "stub": "", "ld": "", "lq": "", "co": "1"}]}, {"id": "about", "label": "About HAC", "links": [{"t": "Our story", "d": "Working in rural America since 1971", "href": "#", "stub": "about", "ld": "", "lq": "", "co": ""}, {"t": "Impact & annual reports", "d": "Impact, annual reports and financials", "href": "#", "stub": "impact", "ld": "", "lq": "", "co": ""}, {"t": "Board & staff", "d": "HACsters and the board of directors", "href": "#", "stub": "staff", "ld": "", "lq": "", "co": ""}, {"t": "Careers", "d": "Work at HAC", "href": "#", "stub": "careers", "ld": "", "lq": "", "co": ""}, {"t": "Contact", "d": "Washington, D.C. · (202) 842-8600", "href": "#footer", "stub": "", "ld": "", "lq": "", "co": ""}]}];
    const navItems = navData.map(function (n) {
      const open = s.openMenu === n.id;
      return { label: n.label, panelId: "cmenu-" + n.id, open: open, expanded: open ? "true" : "false", cls: n.current ? "is-current" : "",
        toggle: function () { self.setState({ openMenu: open ? null : n.id }); }, links: n.links };
    });

    const needDefs = [["all", "All services"], ["develop", "Developing affordable housing"], ["preserve", "Preserving existing housing"], ["capacity", "Strengthening organizational capacity"], ["finance", "Exploring financing and feasibility"], ["data", "Understanding housing needs and data"], ["community", "Planning for community development"]];
    const q = s.query.trim().toLowerCase();
    const textMatch = function (r) {
      if (!q) return true;
      const hay = (r.category + " " + r.title + " " + r.summary + " " + r.overview + " " + r.keywords + " " + r.support.join(" ") + " " + r.challenges.join(" ")).toLowerCase();
      return q.split(/\s+/).every(function (w) { return hay.indexOf(w) >= 0; });
    };
    const needMatch = function (r, need) { return need === "all" || r.needs.indexOf(need) >= 0; };
    const areaMatch = function (r, area) { return area === "all" || r.id === area; };

    const results = all.filter(function (r) { return textMatch(r) && needMatch(r, s.need) && areaMatch(r, s.area); });

    const bump = function (patch) { patch.anim = s.anim + 1; self.setState(patch); };
    const pathways = needDefs.map(function (n, i) {
      const c = all.filter(function (r) { return textMatch(r) && needMatch(r, n[0]) && areaMatch(r, s.area); }).length;
      return { isAll: i === 0, num: i === 0 ? "" : "0" + i, label: n[1], countLabel: c + (c === 1 ? " service" : " services"), pressed: s.need === n[0] ? "true" : "false",
        select: function () { bump({ need: n[0] }); const el = document.getElementById("services"); if (el && el.scrollIntoView && n[0] !== s.need) setTimeout(function () { el.scrollIntoView({ behavior: self.reduced ? "auto" : "smooth", block: "start" }); }, 60); } };
    });
    const areas = [{ id: "all", category: "All areas" }].concat(all).map(function (r) {
      const c = r.id === "all" ? all.filter(function (x) { return textMatch(x) && needMatch(x, s.need); }).length : (textMatch(r) && needMatch(r, s.need) ? 1 : 0);
      return { label: r.category, count: c, pressed: s.area === r.id ? "true" : "false", select: function () { bump({ area: r.id }); } };
    }).filter(function (a) { return a.count > 0 || a.pressed === "true"; });

    const openReq = function (areaName) {
      self.lastFocus = self.lastFocus || document.activeElement;
      const f = Object.assign({}, s.f); if (areaName) f.area = areaName;
      self.setState({ detailId: null, formOpen: true, formDone: false, submitted: false, f: f });
    };

    const visible = results.map(function (r) {
      return { title: r.title, category: r.category, summary: r.summary, img: r.img, pos: r.pos, alt: r.alt, acc: r.acc,
        open: function () { self.lastFocus = document.activeElement; self.setState({ detailId: r.id }); } };
    });

    const rec = s.detailId ? all.filter(function (r) { return r.id === s.detailId; })[0] : null;
    let d = {};
    if (rec) {
      d = { title: rec.title, category: rec.category, acc: rec.acc, img: rec.img, pos: rec.pos, alt: rec.alt, overview: rec.overview,
        whoFor: rec.whoFor, challenges: rec.challenges, support: rec.support, program: rec.program, hasProgram: !!rec.program,
        resources: rec.resources.map(function (x) {
          return { label: x.label, kind: x.kind, go: function () { try {
            window.localStorage.removeItem("hac.libraryDetail"); window.localStorage.removeItem("hac.libraryQuery");
            if (x.detail) window.localStorage.setItem("hac.libraryDetail", x.detail);
            else window.localStorage.setItem("hac.libraryQuery", x.query || "");
          } catch (e) {} } };
        }),
        training: rec.training, request: function () { openReq(rec.category); } };
    }

    const errs = s.submitted ? this.errors(s.f) : {};
    const errKeys = Object.keys(errs);
    const fieldIds = { name: "f-name", org: "f-org", email: "f-email", type: "f-type", state: "f-state", area: "f-area", needs: "f-needs" };
    const setters = {}; const inv = {}; const err = {};
    ["name", "org", "email", "type", "state", "area", "needs"].forEach(function (k) {
      setters[k] = function (e) { const f = Object.assign({}, self.state.f); f[k] = e.target.value; self.setState({ f: f }); };
      inv[k] = errs[k] ? "true" : "false"; err[k] = errs[k] || "";
    });
    const states = ["Alabama", "Alaska", "American Samoa", "Arizona", "Arkansas", "California", "Colorado", "Connecticut", "Delaware", "District of Columbia", "Florida", "Georgia", "Guam", "Hawaii", "Idaho", "Illinois", "Indiana", "Iowa", "Kansas", "Kentucky", "Louisiana", "Maine", "Maryland", "Massachusetts", "Michigan", "Minnesota", "Mississippi", "Missouri", "Montana", "Nebraska", "Nevada", "New Hampshire", "New Jersey", "New Mexico", "New York", "North Carolina", "North Dakota", "Northern Mariana Islands", "Ohio", "Oklahoma", "Oregon", "Pennsylvania", "Puerto Rico", "Rhode Island", "South Carolina", "South Dakota", "Tennessee", "Texas", "U.S. Virgin Islands", "Utah", "Vermont", "Virginia", "Washington", "West Virginia", "Wisconsin", "Wyoming"];

    const n = results.length;
    const filters = !!q || s.need !== "all" || s.area !== "all";
    const needLabel = needDefs.filter(function (x) { return x[0] === s.need; })[0][1];

    return Object.assign(this.stubVals(), this.navVals(), {
      navClass: "is-solid lib-hdr " + (s.navHidden ? "is-hidden " : "") + (s.mobileOpen ? "is-open" : ""),
      setNav: function (el) { self.nav = el; },
      navItems: navItems,
      closeMenus: function () { self.setState({ openMenu: null, mobileOpen: false }); },
      mobileOpen: s.mobileOpen, mobileClosed: !s.mobileOpen, mobileExpanded: s.mobileOpen ? "true" : "false",
      toggleMobile: function () { self.setState({ mobileOpen: !s.mobileOpen, openMenu: null }); },
      openSearch: function () { self.setState({ openMenu: null, mobileOpen: false }); setTimeout(function () { const el = document.getElementById("con-q"); if (el) { el.focus(); if (el.scrollIntoView) el.scrollIntoView({ block: "center" }); } }, 40); },
      onKey: function (e) { if (e.key === "Escape" && (s.openMenu || s.mobileOpen)) self.setState({ openMenu: null, mobileOpen: false }); },

      pathways: pathways, areas: areas,
      query: s.query, hasQuery: !!s.query,
      onQuery: function (e) { bump({ query: e.target.value }); },
      onSubmit: function (e) { e.preventDefault(); },
      clearQuery: function () { bump({ query: "" }); },
      clearAll: function () { bump({ query: "", need: "all", area: "all" }); },
      hasFilters: filters,
      countLabel: n + (n === 1 ? " service" : " services"),
      countSuffix: (s.need !== "all" ? " for " + needLabel.toLowerCase() : "") + (q ? " matching “" + s.query.trim() + "”" : "") + (!filters ? " in the proposed catalog" : ""),
      hasResults: n > 0, isEmpty: n === 0, visible: visible, gridKey: "g" + s.anim,

      detailOpen: !!rec, d: d,
      setDetailClose: function (el) { self.detailClose = el; },
      closeDetail: function () { self.setState({ detailId: null }); },
      onDialogKey: function (e) { if (e.key === "Escape") self.setState({ detailId: null, formOpen: false }); },
      libAll: function () { try { window.localStorage.removeItem("hac.libraryDetail"); window.localStorage.removeItem("hac.libraryQuery"); } catch (e) {} },

      openRequestGeneral: function () { self.lastFocus = document.activeElement; openReq(""); },
      formOpen: s.formOpen, formDone: s.formDone, formEditing: !s.formDone,
      setFormClose: function (el) { self.formClose = el; },
      setErrBox: function (el) { self.errBox = el; },
      closeForm: function () { self.setState({ formOpen: false }); },
      f: s.f, set: setters, inv: inv, err: err, states: states, areaOptions: all.map(function (r) { return r.category; }).concat(["Not sure yet"]),
      hasErrors: errKeys.length > 0, errorCount: errKeys.length, errorWord: errKeys.length === 1 ? "thing" : "things",
      errorList: errKeys.map(function (k) { return { msg: errs[k], href: "#" + fieldIds[k] }; }),
      doneName: s.doneName, doneArea: s.doneArea,
      onSend: function (e) {
        e.preventDefault();
        const ex = self.errors(self.state.f);
        if (Object.keys(ex).length) { self.setState({ submitted: true, tries: (self.state.tries || 0) + 1 }); return; }
        const first = self.state.f.name.trim().split(/\s+/)[0];
        self.setState({ formDone: true, submitted: false, doneName: first, doneArea: self.state.f.area.toLowerCase(), f: { name: "", org: "", email: "", type: "", state: "", area: "", needs: "" } });
      }
    });
  }
}


return Component;
})(window.DCLogic);
