window.DC_LOGIC=(function(DCLogic){

const CMS_KEY = "hac.cms.v1";
let CMS_RAW = null, CMS_VAL = {};
function cmsRead() { let raw = null; try { raw = window.localStorage.getItem(CMS_KEY); } catch (e) {} if (raw !== CMS_RAW) { CMS_RAW = raw; try { CMS_VAL = JSON.parse(raw || "null") || {}; } catch (e) { CMS_VAL = {}; } } return CMS_VAL; }
const LIB_TOPICS = ["Housing development", "Housing preservation", "Agricultural workers", "Rural veterans", "Rural homelessness", "Heirs’ property", "Rural housing policy", "Disaster recovery"];
const LIB_PROGRAMS = ["Research and Information", "Lending", "Technical Assistance and Training", "Policy"];
const STUBS = {"loans": {"section": "Funding & Lending", "title": "Loan products", "items": ["List each HAC loan fund with what it can pay for and who can borrow", "Explain how HAC’s below-market loans fit alongside other financing", "Connect borrowers with HAC’s lending staff"], "link": "https://ruralhome.org/our-work/lending/impact-and-stories/", "linkLabel": "See HAC lending on ruralhome.org"}, "apply": {"section": "Funding & Lending", "title": "How to apply for a HAC loan", "items": ["Walk through the steps from first call to closing", "Spell out eligibility and what documents to have ready", "Offer a contact form that goes straight to the lending team"], "link": "", "linkLabel": ""}, "lendingImpact": {"section": "Funding & Lending", "title": "Lending impact and stories", "items": ["Show the homes and projects HAC loans helped build", "Let visitors browse stories by state and type of project", "Link each story to related loan products"], "link": "https://ruralhome.org/our-work/lending/impact-and-stories/", "linkLabel": "Lending impact and stories on ruralhome.org"}, "ta": {"section": "Get Expert Support", "title": "Technical assistance", "items": ["Explain HAC’s one-on-one technical assistance and formal trainings", "Include a request form that goes to the right staff", "Show related training and resources"], "link": "https://ruralhome.org/our-work/technical-assistance/", "linkLabel": "Technical assistance on ruralhome.org"}, "onerural": {"section": "Get Expert Support", "title": "OneRural", "items": ["Describe HAC’s customized, one-on-one support for rural organizations", "Explain who can take part and how to apply", "Share stories from participating organizations"], "link": "https://ruralhome.org/category/about-hac/impact/success-stories/", "linkLabel": "HAC success stories on ruralhome.org"}, "preservation": {"section": "Get Expert Support", "title": "Center for Rural Multifamily Housing Preservation", "items": ["Explain the Center’s work on keeping rural rental housing affordable", "Gather preservation tools, research and trainings in one place", "Connect owners and nonprofits with HAC staff"], "link": "https://ruralhome.org/our-work/center-rural-multi-family-housing-preservation/", "linkLabel": "The Center on ruralhome.org"}, "disaster": {"section": "Get Expert Support", "title": "Rural Resilience in the Face of Disaster", "items": ["Explain HAC’s disaster resilience work with rural communities", "Collect recovery resources and research", "Point communities to help after a disaster"], "link": "https://ruralhome.org/rural-resilience-in-face-of-disaster/", "linkLabel": "Rural Resilience on ruralhome.org"}, "housingHelp": {"section": "Get Expert Support", "title": "Find housing help", "items": ["Explain plainly that HAC works with organizations, not individual households", "Point people to local help in their state, like USDA Rural Development offices, housing agencies and local nonprofits", "Keep the referral list in the content system so staff can update it"], "link": "", "linkLabel": ""}, "ruralVoices": {"section": "Research & Resources", "title": "Rural Voices magazine", "items": ["Show every issue of HAC’s quarterly magazine", "Give each article its own readable page, not just a PDF", "Let readers browse issues by topic"], "link": "https://ruralhome.org/information-center/", "linkLabel": "HAC’s Information Center"}, "events": {"section": "Training & Events", "title": "Training and events calendar", "items": ["List upcoming trainings, webinars and conferences", "Register through the tool HAC already uses", "Keep recordings and slides from past sessions, sorted by topic"], "link": "", "linkLabel": ""}, "symposium": {"section": "Training & Events", "title": "2026 National Rural Veterans Housing Symposium", "items": ["Give the date, time and agenda (December 16, 10:00 am to 4:00 pm EST)", "Link to registration", "Share recordings and materials afterward"], "link": "", "linkLabel": ""}, "webinarSeries": {"section": "Training & Events", "title": "Preserving Rural Rental Housing webinar series", "items": ["List every session in the series with dates", "Post recordings and slides after each one", "Link to related preservation resources"], "link": "", "linkLabel": ""}, "conference": {"section": "Training & Events", "title": "National Rural Housing Conference", "items": ["Introduce HAC’s national conference", "Send visitors to registration and the full program"], "link": "https://buildrural.org/", "linkLabel": "buildrural.org"}, "recordings": {"section": "Training & Events", "title": "Recordings and materials", "items": ["Collect recordings and slides from past HAC webinars", "Let people search and filter by topic", "Add captions and transcripts to every recording"], "link": "", "linkLabel": ""}, "about": {"section": "About HAC", "title": "Our story", "items": ["Tell HAC’s history since 1971", "Explain the mission and how HAC works", "Link to leadership and annual reports"], "link": "https://ruralhome.org/about-hac/history/", "linkLabel": "HAC’s history on ruralhome.org"}, "board": {"section": "About HAC", "title": "Board of directors", "items": ["Introduce each board member", "Explain how the board works"], "link": "", "linkLabel": ""}, "staff": {"section": "About HAC", "title": "Staff", "items": ["Introduce the HACsters by team", "Make it easy to find the right contact"], "link": "", "linkLabel": ""}, "careers": {"section": "About HAC", "title": "Careers", "items": ["List open positions", "Describe what it’s like to work at HAC", "Link to applications"], "link": "", "linkLabel": ""}, "impact": {"section": "About HAC", "title": "Our impact", "items": ["Show HAC’s published impact figures", "Tell the stories behind them", "Link to annual reports"], "link": "https://ruralhome.org/impact/", "linkLabel": "HAC’s impact page"}, "annual": {"section": "About HAC", "title": "Annual reports", "items": ["Keep every annual report in one place", "Give each one a short summary page, not just a PDF"], "link": "https://ruralhome.org/category/about-hac/abt-hac-rpts/", "linkLabel": "Annual reports on ruralhome.org"}, "financials": {"section": "About HAC", "title": "Financial information", "items": ["Share audited financials and tax filings", "Explain how HAC is funded"], "link": "", "linkLabel": ""}, "donate": {"section": "Support HAC", "title": "Donate", "items": ["Take gifts through HAC’s secure donation provider", "Explain ways to give and what gifts support"], "link": "", "linkLabel": ""}, "partner": {"section": "Support HAC", "title": "Partner with HAC", "items": ["Explain how funders, lenders and companies partner with HAC", "Share partnership stories", "Offer a contact form for partnership inquiries"], "link": "", "linkLabel": ""}, "policy": {"section": "Policy", "title": "Policy and advocacy", "items": ["Share HAC’s policy priorities", "Post statements, testimony and comment letters", "Track rural housing legislation as it moves"], "link": "https://ruralhome.org/category/policy/", "linkLabel": "HAC policy on ruralhome.org"}, "news": {"section": "News", "title": "All news", "items": ["List HAC news, statements and research releases", "Let visitors filter by type and topic", "Link to the HAC News newsletter archive"], "link": "https://ruralhome.org/category/news/", "linkLabel": "HAC news on ruralhome.org"}, "farmBill": {"section": "News", "title": "HAC statement on the new bicameral, bipartisan Farm Bill", "items": ["Publish the full statement as a readable article", "Link to related policy updates"], "link": "https://ruralhome.org/category/policy/", "linkLabel": "HAC policy on ruralhome.org"}, "roadAct": {"section": "Policy", "title": "Tracking rural provisions in the 21st Century ROAD to Housing Act", "items": ["Track each rural provision and its implementation status", "Let staff update the tracker without a developer"], "link": "https://ruralhome.org/category/policy/", "linkLabel": "HAC policy on ruralhome.org"}, "stories": {"section": "Stories", "title": "Full story pages", "items": ["Tell each story in full, with photos approved by HAC and its partners", "Link to the loans, help and research involved"], "link": "https://ruralhome.org/category/about-hac/impact/success-stories/", "linkLabel": "HAC success stories on ruralhome.org"}, "accessibility": {"section": "Website", "title": "Accessibility statement", "items": ["State HAC’s commitment to WCAG 2.2 Level AA", "Explain how to report a problem or ask for another format"], "link": "", "linkLabel": ""}, "privacy": {"section": "Website", "title": "Privacy policy", "items": ["Carry over HAC’s current privacy policy", "Explain what the site collects, including analytics and forms"], "link": "", "linkLabel": ""}, "civilRights": {"section": "Website", "title": "Civil rights", "items": ["Carry over HAC’s civil rights and equal opportunity notices"], "link": "", "linkLabel": ""}, "terms": {"section": "Website", "title": "Terms of use", "items": ["Set out the terms for using the website"], "link": "", "linkLabel": ""}};
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = {
      stub: null, toast: "",
      openMenu: null, mobileOpen: false, navSolid: true, navHidden: false,
      query: "", applied: "", type: "all", topics: [], rtypes: [], programs: [], audiences: [], geos: [],
      yearFrom: "any", yearTo: "any", sort: "relevance", view: "grid", page: 1,
      loading: false, drawerOpen: false, detailId: null,
      openGroups: { topic: true, rtype: true, program: false, audience: false, geo: false, date: false },
      email: "", signupMsg: "", msgClass: "", emailInvalid: "false"
    };
  }

  records() {
    const base = this.baseRecords(); const st = cmsRead(); const pubs = st.pubs || {};
    const map = {}; (st.topicList || []).forEach(function (t) { if (t.label !== t.key) map[t.key] = t.label; });
    const out = [];
    base.forEach(function (b) { const e = pubs[b.id]; if (!e) out.push(b); else if (e.live) out.push(e.live); });
    Object.keys(pubs).forEach(function (id) { if (!base.some(function (b) { return b.id === id; }) && pubs[id].live) out.push(pubs[id].live); });
    return out.map(function (r) { return Object.keys(map).length ? Object.assign({}, r, { topics: r.topics.map(function (t) { return map[t] || t; }) }) : r; });
  }

  topicValues(all) {
    const st = cmsRead(); const vals = (st.topicList || LIB_TOPICS.map(function (t) { return { key: t, label: t }; })).map(function (t) { return t.label; });
    all.forEach(function (r) { r.topics.forEach(function (t) { if (vals.indexOf(t) < 0) vals.push(t); }); });
    return vals;
  }

  programValues(all) {
    const vals = (cmsRead().programList || LIB_PROGRAMS).slice();
    all.forEach(function (r) { if (r.program && vals.indexOf(r.program) < 0) vals.push(r.program); });
    return vals;
  }

  pubBlocks(rec, all) {
    return (rec.blocks || []).map(function (b) {
      const rel = b.rid ? all.filter(function (x) { return x.id === b.rid; })[0] : null;
      return Object.assign({}, b, {
        is: { heading: b.type === "heading", paragraph: b.type === "paragraph", image: b.type === "image", table: b.type === "table", findings: b.type === "findings", quote: b.type === "quote", download: b.type === "download", related: b.type === "related", video: b.type === "video", cta: b.type === "cta" },
        lvl2: b.level !== "3", lvl3: b.level === "3", hasSrc: !!b.src, hasCaption: !!b.caption,
        headRow: (b.head || "").split(",").map(function (c) { return c.trim(); }).filter(Boolean),
        bodyRows: (b.rows || "").split("\n").filter(function (l) { return l.trim(); }).map(function (l) { const c = l.split(",").map(function (x) { return x.trim(); }); return { th: c[0], tds: c.slice(1) }; }),
        itemList: (b.items || "").split("\n").map(function (x) { return x.trim(); }).filter(Boolean),
        hasRel: !!rel, relTitle: rel ? rel.title : "", relType: rel ? rel.type : "",
        dlLabel: b.label || ("Download " + (rec.pdfName || "the document")), vTitle: b.title || "Video", capNote: b.captions ? "Captions available" : "Captions not confirmed",
        hasHref: !!b.href, href: b.href || "#"
      });
    });
  }

  baseRecords() {
    return [
      { id: "ag-workers", title: "The Housing Ecosystem for Agricultural Workers: What We Know, What We Don’t Know, and a Plan to Better Understand Housing Options and Access for Agricultural Workers", shortTitle: "The Housing Ecosystem for Agricultural Workers", series: "Rural Research Report", type: "Research report", tab: "reports", date: "2026-09-30", dateLabel: "September 30, 2026", dateShort: "Sep 2026",
        summary: "HAC and UnidosUS look at how agricultural workers find housing: what is known, what isn’t, and a plan to learn more.",
        about: "The research advances understanding of agricultural worker housing in a changing environment by identifying what is known and what remains unknown. It is not intended as a comprehensive national assessment.",
        topics: ["Agricultural workers", "Housing development"], program: "Research and Information", audience: ["Researchers", "Policymakers", "Housing organizations"], geo: "National", lang: ["English"], partners: "UnidosUS", authors: "",
        pageUrl: "https://ruralhome.org/the-housing-ecosystem-for-agricultural-workers-what-we-know-what-we-dont-know-and-a-plan-to-better-understand-housing-options-and-access-for-agricultural-workers/", pdfUrl: "",
        text: "farmworker farm labor agricultural worker housing ecosystem access options H-2A seasonal workers what we know unknown", cover: ["#063B4D", "#F6F3EB", "#F0B526"] },
      { id: "heirs-latino", title: "Heirs’ Property in Latino Communities", shortTitle: "Heirs’ Property in Latino Communities", series: "Rural Research Report", type: "Research report", tab: "reports", date: "2026-06-01", dateLabel: "June 1, 2026", dateShort: "Jun 2026",
        summary: "How heirs’ property shows up in Latino communities, and strategies to protect long-term housing stability and wealth. Report and executive summary also available in Spanish.",
        about: "Heirs’ property is an emerging and understudied issue affecting Latino families across the United States. Developed with UnidosUS, the report looks at how it manifests in Latino communities and identifies strategies to protect long-term housing stability and wealth building. A Spanish-language report and executive summary are available (Disponible en español).",
        topics: ["Heirs’ property"], program: "Research and Information", audience: ["Community leaders", "Service providers", "Policymakers"], geo: "National", lang: ["English", "Spanish"], partners: "UnidosUS", authors: "Manda LaPorte, Meagan Mitchell Davis, Lance George, Keith Wiley and Natasha Moodie",
        pageUrl: "https://ruralhome.org/heirs-property-in-latino-communities/", pdfUrl: "https://ruralhome.org/wp-content/uploads/2026/06/UnidosUS_Latino-Heirs-Property_FINAL.pdf",
        text: "heirs property latino hispanic families title probate inheritance estate planning land homeownership wealth español spanish", cover: ["#F0B526", "#182B30", "#063B4D"] },
      { id: "understanding-ownership", title: "Understanding Ownership, Unlocking Investment", shortTitle: "Understanding Ownership, Unlocking Investment", series: "Rural Research Report", type: "Research report", tab: "reports", date: "2026-03-31", dateLabel: "March 31, 2026", dateShort: "Mar 2026",
        summary: "An explainer on heirs’ property, a form of shared ownership created when a home or land is inherited without a formal transfer of title.",
        about: "Heirs’ property is a form of communal landownership created when property is inherited without a formal transfer of title. Historically it has arisen from limited access to the legal system, misunderstandings about the risks, and families’ wish to hold land together.",
        topics: ["Heirs’ property", "Housing preservation"], program: "Research and Information", audience: ["Housing organizations", "Researchers"], geo: "National", lang: ["English"], partners: "", authors: "",
        pageUrl: "https://ruralhome.org/understanding-investment-unlocking-ownership/", pdfUrl: "",
        text: "heirs property ownership investment title communal landownership legal system inheritance", cover: ["#ADD16B", "#182B30", "#063B4D"] },
      { id: "illinois-homelessness", title: "Preventing and Eliminating Rural Homelessness in Illinois", shortTitle: "Preventing and Eliminating Rural Homelessness in Illinois", series: "Rural Research Report", type: "Research report", tab: "reports", date: "2025-04-14", dateLabel: "April 14, 2025", dateShort: "Apr 2025",
        summary: "Strategies and policy ideas to prevent and end homelessness in rural Illinois, where it looks different than in cities.",
        about: "Homelessness and housing-related issues show up differently in rural places. With the State of Illinois committing resources to end rural homelessness, HAC worked with the Supportive Housing Providers Association and the Illinois Department of Human Services on strategies, solutions and policies to prevent and eliminate it.",
        topics: ["Rural homelessness", "Rural housing policy"], program: "Research and Information", audience: ["Policymakers", "Service providers"], geo: "State", lang: ["English"], partners: "Supportive Housing Providers Association; Illinois Department of Human Services", authors: "",
        pageUrl: "https://ruralhome.org/preventing-and-eliminating-rural-homelessness-in-illinois/", pdfUrl: "",
        text: "homelessness homeless illinois continuum of care state strategies prevent end rural", cover: ["#9FD3E4", "#063B4D", "#063B4D"] },
      { id: "usda-fy2024", title: "USDA Rural Development Housing Activity Report, Fiscal Year 2024", shortTitle: "USDA Rural Development Housing Activity Report, FY 2024", series: "USDA Information & Data", type: "Research report", tab: "reports", date: "2025-03-21", dateLabel: "March 21, 2025", dateShort: "Mar 2025",
        summary: "USDA housing loans and grants obligated in FY 2024: roughly 49,000 loans, guarantees and grants totaling about $7.7 billion, plus over $1.5 billion in Rental Assistance.",
        about: "USDA provides financial assistance for building, repairing and keeping homes affordable for low- and moderate-income rural Americans through its Rural Development agency. This report reviews most USDA housing resources obligated in fiscal year 2024 and their trends.",
        topics: ["Rural housing policy", "Housing development"], program: "Research and Information", audience: ["Policymakers", "Researchers", "Housing organizations"], geo: "National", lang: ["English"], partners: "", authors: "",
        pageUrl: "https://ruralhome.org/?p=25666", pdfUrl: "",
        text: "usda rural development obligations section 502 504 515 rental assistance loans grants fiscal year 2024 data", cover: ["#182B30", "#F6F3EB", "#ADD16B"] },
      { id: "taking-stock-2023", title: "Taking Stock of Rural America: Rural People, Rural Places, Rural Housing", shortTitle: "Taking Stock of Rural America", series: "Taking Stock", type: "Research report", tab: "reports", date: "2023-10-01", dateLabel: "2023 edition", dateShort: "2023",
        summary: "HAC’s decennial portrait of rural people, places and housing, first published in 1984. The 2023 edition updates social, economic and housing trends.",
        about: "First published in 1984, Taking Stock is a decennial research publication of HAC. The 2023 edition continues that legacy, presenting social, economic and housing trends for rural places and rural people.",
        topics: ["Housing development", "Rural housing policy"], program: "Research and Information", audience: ["Researchers", "Policymakers", "Community leaders"], geo: "National", lang: ["English"], partners: "", authors: "",
        pageUrl: "https://ruralhome.org/taking-stock-of-rural-america", pdfUrl: "",
        text: "taking stock rural people places housing poverty demographics census decennial data trends", cover: ["#064760", "#F6F3EB", "#F0B526"] },
      { id: "section-515-brief", title: "USDA’s Section 515 Multifamily Housing Portfolio Continues to Shrink", shortTitle: "USDA’s Section 515 Portfolio Continues to Shrink", series: "Rural Research Brief", type: "Policy brief", tab: "briefs", date: "2026-06-30", dateLabel: "2026", dateShort: "2026",
        summary: "An estimated 621 Section 515 properties with 14,928 affordable apartments left the portfolio between June 2021 and March 2026.",
        about: "Some of the highest quality and most affordable rental housing in rural communities was built with USDA’s Section 515 multifamily direct loan program. This brief tracks properties leaving the portfolio and preservation efforts.",
        topics: ["Housing preservation", "Rural housing policy"], program: "Research and Information", audience: ["Policymakers", "Housing organizations"], geo: "National", lang: ["English"], partners: "", authors: "",
        pageUrl: "https://ruralhome.org/category/information-products/rural-research-briefs/", pdfUrl: "",
        text: "section 515 multifamily rental housing preservation usda portfolio maturing mortgages apartments", cover: ["#063B4D", "#F6F3EB", "#ADD16B"] },
      { id: "home-heating-brief", title: "It’s Cold Out There! Home Heating (and the Lack of) in Rural America", shortTitle: "It’s Cold Out There! Home Heating in Rural America", series: "Rural Research Brief", type: "Policy brief", tab: "briefs", date: "2026-02-01", dateLabel: "February 2026", dateShort: "Feb 2026",
        summary: "Why home heating cost and adequacy are a concern in rural areas, with large distances, lower density, older housing and limited energy infrastructure.",
        about: "Rural homes are spread across large areas, have lower density and may lack access to centralized energy infrastructure. Combined with lower incomes and older housing, that makes heating costs and adequacy a rural policy issue.",
        topics: ["Housing preservation"], program: "Research and Information", audience: ["Policymakers", "Researchers"], geo: "National", lang: ["English"], partners: "", authors: "",
        pageUrl: "https://ruralhome.org/category/information-products/rural-research-briefs/", pdfUrl: "",
        text: "home heating energy fuel costs housing conditions winter older housing stock", cover: ["#9FD3E4", "#063B4D", "#063B4D"] },
      { id: "rural-voices-capital", title: "You Can Do This Because You Are Small: Finding Capital for Affordable Rural Housing", shortTitle: "Finding Capital for Affordable Rural Housing", series: "Rural Voices", type: "Magazine", tab: "voices", date: "2026-02-02", dateLabel: "February 2026", dateShort: "Feb 2026",
        summary: "An issue of HAC’s Rural Voices magazine on securing investment and capital for affordable housing in rural communities.",
        about: "Rural Voices is HAC’s magazine, with each issue focused on a topic important to rural communities. This issue discusses securing financial investment and capital for affordable rural housing.",
        topics: ["Housing development"], program: "Lending", audience: ["Housing organizations", "Community leaders"], geo: "National", lang: ["English"], partners: "", authors: "",
        pageUrl: "https://ruralhome.org/information-center/", pdfUrl: "",
        text: "rural voices magazine capital financing investment lending small organizations", cover: ["#F0B526", "#182B30", "#063B4D"] },
      { id: "time-to-build", title: "Time to Build: How Do We Develop More (Affordable) Housing in Rural America?", shortTitle: "Time to Build", series: "Rural Research Report", type: "Research report", tab: "reports", date: "2025-10-01", dateLabel: "October 2025", dateShort: "Oct 2025",
        summary: "A HAC report on how to develop more affordable housing in rural America.",
        about: "This report asks how rural America can develop more housing, and more affordable housing in particular.",
        topics: ["Housing development", "Rural housing policy"], program: "Research and Information", audience: ["Policymakers", "Housing organizations"], geo: "National", lang: ["English"], partners: "", authors: "",
        pageUrl: "https://ruralhome.org/information-center/", pdfUrl: "",
        text: "housing production supply development construction build affordable", cover: ["#ADD16B", "#182B30", "#063B4D"] },
      { id: "farmworker-brief", title: "Creating a Better Understanding of Farmworker Communities and Their Housing Conditions", shortTitle: "Farmworker Communities and Their Housing Conditions", series: "Rural Research Brief", type: "Policy brief", tab: "briefs", date: "2024-04-30", dateLabel: "April 2024", dateShort: "Apr 2024",
        summary: "A review of U.S. farmworkers and their housing: who they are, their historical impact and their quality of life.",
        about: "As one of the most impoverished groups in the nation, farmworkers earn low wages and face working conditions that make affordable housing hard to reach. HAC reviewed U.S. farmworkers and their housing to deepen understanding of these workers and their quality of life.",
        topics: ["Agricultural workers"], program: "Research and Information", audience: ["Researchers", "Service providers"], geo: "National", lang: ["English"], partners: "", authors: "",
        pageUrl: "https://ruralhome.org/creating-a-better-understanding-of-farmworker-communities-and-their-housing-conditions/", pdfUrl: "https://ruralhome.org/wp-content/uploads/2024/05/HAC-FW-Rural-Research-Brief_Final_4.30.24.pdf",
        text: "farmworker farm labor agricultural workers national agricultural workers survey housing conditions wages", cover: ["#064760", "#F6F3EB", "#ADD16B"] },
      { id: "central-appalachia-brief", title: "Natural Disasters and Resiliency in Central Appalachia", shortTitle: "Natural Disasters and Resiliency in Central Appalachia", series: "Rural Research Brief", type: "Policy brief", tab: "briefs", date: "", dateLabel: "Date to confirm", dateShort: "Date TBC",
        summary: "A HAC Rural Research Brief on natural disasters and resiliency in Central Appalachia.",
        about: "A brief from HAC’s Rural Research Brief series focused on natural disasters and resiliency in Central Appalachia. Publication date and summary to be confirmed with HAC.",
        topics: ["Disaster recovery"], program: "Research and Information", audience: ["Community leaders", "Policymakers"], geo: "Regional", lang: ["English"], partners: "", authors: "",
        pageUrl: "https://ruralhome.org/category/information-products/rural-research-briefs/", pdfUrl: "",
        text: "disaster flooding resilience recovery central appalachia kentucky west virginia", cover: ["#182B30", "#F6F3EB", "#F0B526"] }
    ];
  }

  componentDidMount() {
    const pself = this;
    this.pageFile = "library.html";
    this.closesDetailOnJump = true;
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
    let init = {}; let arrivedWithQuery = false;
    try {
      const p = new URLSearchParams(window.location.search);
      const list = function (k) { const v = p.get(k); return v ? v.split("|") : []; };
      if (p.get("q")) { init.query = p.get("q"); init.applied = p.get("q"); }
      if (p.get("type")) init.type = p.get("type");
      if (p.get("sort")) init.sort = p.get("sort");
      if (p.get("view")) init.view = p.get("view");
      if (p.get("page")) init.page = Math.max(1, parseInt(p.get("page"), 10) || 1);
      if (p.get("id")) init.detailId = p.get("id");
      ["topics", "rtypes", "programs", "audiences", "geos"].forEach(function (k) { const v = list(k); if (v.length) init[k] = v; });
      if (p.get("from")) init.yearFrom = p.get("from");
      if (p.get("to")) init.yearTo = p.get("to");
    } catch (e) {}
    try {
      const hq = window.localStorage.getItem("hac.libraryQuery");
      if (hq !== null) { init.query = hq; init.applied = hq; arrivedWithQuery = true; window.localStorage.removeItem("hac.libraryQuery"); }
      const hid = window.localStorage.getItem("hac.libraryDetail");
      if (hid) { init.detailId = hid; window.localStorage.removeItem("hac.libraryDetail"); }
    } catch (e) {}
    if (Object.keys(init).length) this.setState(init);
    if (init.detailId || !arrivedWithQuery) this.pageTop();
    else { this.pageTop(); setTimeout(function () { self.goTo("results"); }, 260); }
    this.reduced = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    this.onScroll = function () {
      const y = window.scrollY || 0; const last = self.lastY || 0; let hide = self.state.navHidden;
      if (y > 240 && y > last + 6 && !self.state.openMenu && !self.state.mobileOpen) hide = true;
      else if (y < last - 6 || y <= 240) hide = false;
      self.lastY = y;
      if (hide !== self.state.navHidden) self.setState({ navHidden: hide });
    };
    window.addEventListener("scroll", this.onScroll, { passive: true });
    this.onCms = function () { self.setState({ cmsRev: (self.state.cmsRev || 0) + 1 }); };
    window.addEventListener("hac-cms", this.onCms); window.addEventListener("storage", this.onCms); window.addEventListener("focus", this.onCms);
    this.onDocDown = function (e) { if (self.state.openMenu && self.nav && !self.nav.contains(e.target)) self.setState({ openMenu: null }); };
    document.addEventListener("pointerdown", this.onDocDown);
  }

  componentWillUnmount() {
    window.removeEventListener("scroll", this.onScroll);
    document.removeEventListener("pointerdown", this.onDocDown);
    window.removeEventListener("hac-cms", this.onCms); window.removeEventListener("storage", this.onCms); window.removeEventListener("focus", this.onCms);
    clearTimeout(this.loadT);
  }

  componentDidUpdate(prevProps, prev) {
    const pprev = arguments[1] || {};
    if (this.state.stub && !pprev.stub && this.stubClose) this.stubClose.focus();
    if (!this.state.stub && pprev.stub && this.stubFocus && this.stubFocus.focus) { try { this.stubFocus.focus(); } catch (x) {} }

    const s = this.state;
    if (s.drawerOpen && !prev.drawerOpen && this.drawerClose) this.drawerClose.focus();
    if (!s.drawerOpen && prev.drawerOpen && this.lastFocus && this.lastFocus.focus) this.lastFocus.focus();
    if (s.mobileOpen !== prev.mobileOpen || s.drawerOpen !== prev.drawerOpen) {
      document.documentElement.style.overflow = (s.mobileOpen || s.drawerOpen) ? "hidden" : "";
    }
    if (s.detailId !== prev.detailId) {
      if (s.detailId) {
        this.pageTop();
        if (this.backBtn) { try { this.backBtn.focus({ preventScroll: true }); } catch (e) {} }
      } else if (prev.detailId) {
        const self = this;
        if (this.skipResultsJump) this.skipResultsJump = false;
        else setTimeout(function () { self.goTo("results"); }, 40);
      }
    }
    this.syncUrl();
  }

  syncUrl() {
    const s = this.state;
    try {
      const p = new URLSearchParams();
      if (s.applied) p.set("q", s.applied);
      if (s.type !== "all") p.set("type", s.type);
      ["topics", "rtypes", "programs", "audiences", "geos"].forEach(function (k) { if (s[k].length) p.set(k, s[k].join("|")); });
      if (s.yearFrom !== "any") p.set("from", s.yearFrom);
      if (s.yearTo !== "any") p.set("to", s.yearTo);
      if (s.sort !== "relevance") p.set("sort", s.sort);
      if (s.view !== "grid") p.set("view", s.view);
      if (s.page > 1) p.set("page", String(s.page));
      if (s.detailId) p.set("id", s.detailId);
      const qs = p.toString();
      const next = window.location.pathname + (qs ? "?" + qs : "") + window.location.hash;
      if (next !== this.lastUrl) { this.lastUrl = next; window.history.replaceState(null, "", next); }
    } catch (e) {}
  }

  update(patch) {
    const self = this;
    const changesResults = !("page" in patch) || Object.keys(patch).length > 1;
    const next = Object.assign({}, patch);
    if (!("page" in patch)) next.page = 1;
    if (changesResults && !this.reduced) {
      next.loading = true;
      clearTimeout(this.loadT);
      this.loadT = setTimeout(function () { self.setState({ loading: false }); }, 320);
    }
    this.setState(next);
  }

  toggleIn(key, value) {
    const arr = this.state[key].slice();
    const i = arr.indexOf(value);
    if (i >= 0) arr.splice(i, 1); else arr.push(value);
    const patch = {}; patch[key] = arr; this.update(patch);
  }

  yearOf(r) { return r.date ? parseInt(r.date.slice(0, 4), 10) : null; }

  matches(r, s, skip) {
    const q = (s.applied || "").trim().toLowerCase();
    if (q) {
      const hay = (r.title + " " + r.summary + " " + r.about + " " + r.topics.join(" ") + " " + r.type + " " + r.series + " " + r.text + " " + r.geo + " " + r.lang.join(" ")).toLowerCase().replace(/[’']/g, "");
      const words = q.replace(/[’']/g, "").split(/\s+/).filter(Boolean);
      if (!words.every(function (w) { return hay.indexOf(w) >= 0; })) return false;
    }
    if (skip !== "tab" && s.type !== "all" && r.tab !== s.type) return false;
    if (skip !== "topics" && s.topics.length && !s.topics.some(function (t) { return r.topics.indexOf(t) >= 0; })) return false;
    if (skip !== "rtypes" && s.rtypes.length && s.rtypes.indexOf(r.type) < 0) return false;
    if (skip !== "programs" && s.programs.length && s.programs.indexOf(r.program) < 0) return false;
    if (skip !== "audiences" && s.audiences.length && !s.audiences.some(function (a) { return r.audience.indexOf(a) >= 0; })) return false;
    if (skip !== "geos" && s.geos.length && s.geos.indexOf(r.geo) < 0) return false;
    if (skip !== "date" && (s.yearFrom !== "any" || s.yearTo !== "any")) {
      const y = this.yearOf(r); if (y === null) return false;
      if (s.yearFrom !== "any" && y < parseInt(s.yearFrom, 10)) return false;
      if (s.yearTo !== "any" && y > parseInt(s.yearTo, 10)) return false;
    }
    return true;
  }

  score(r, q) {
    if (!q) return 0;
    let sc = 0; const t = r.title.toLowerCase(); const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    words.forEach(function (w) {
      if (t.indexOf(w) >= 0) sc += 5;
      if (r.topics.join(" ").toLowerCase().indexOf(w) >= 0) sc += 3;
      if (r.summary.toLowerCase().indexOf(w) >= 0) sc += 2;
      if (r.text.indexOf(w) >= 0) sc += 1;
    });
    return sc;
  }

  decorate(r) {
    const self = this;
    return {
      id: r.id, title: r.title, shortTitle: r.shortTitle, series: r.series, type: r.type, dateLabel: r.dateLabel, dateShort: r.dateShort,
      summary: r.summary, topicList: r.topics, spanish: r.lang.indexOf("Spanish") >= 0, hasPdf: !!r.pdfUrl, pdfUrl: r.pdfUrl || "#",
      coverBg: r.cover[0], coverFg: r.cover[1], coverAcc: r.cover[2], coverImg: r.coverImg || "", hasImg: !!r.coverImg, coverCls: "lib-cover" + (r.coverImg ? " has-img" : ""), noImg: !r.coverImg, sample: !!r.sample, isCms: !!r.cms && !r.sample,
      open: function () { self.lastFocus = document.activeElement; self.setState({ detailId: r.id }); }
    };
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

  openDetail(id) {
    this.lastFocus = document.activeElement;
    if (this.state.detailId === id) { this.pageTop(); return; }
    this.setState({ detailId: id });
  }

  applyQuery(q) {
    const self = this;
    this.update({ query: q, applied: q, detailId: null });
    this.skipResultsJump = true;
    setTimeout(function () { self.goTo("results"); }, 90);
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
    const s = this.state; const self = this; const all = this.records();
    const q = (s.applied || "").trim();

    // ---- header ----
    const navData = [{"id": "fund", "label": "Funding & Lending", "links": [{"t": "Loan products", "d": "Below-market financing for rural housing developers", "href": "#", "stub": "loans", "ld": "", "lq": "", "co": ""}, {"t": "How to apply", "d": "Eligibility, requirements and next steps", "href": "#", "stub": "apply", "ld": "", "lq": "", "co": ""}, {"t": "Impact & stories", "d": "Homes and projects HAC loans helped build", "href": "#", "stub": "lendingImpact", "ld": "", "lq": "", "co": ""}]}, {"id": "support", "label": "Get Expert Support", "links": [{"t": "Technical assistance", "d": "Guidance for rural housing organizations", "href": "#", "stub": "ta", "ld": "", "lq": "", "co": ""}, {"t": "OneRural capacity building", "d": "Customized, one-on-one organizational support", "href": "#", "stub": "onerural", "ld": "", "lq": "", "co": ""}, {"t": "Multifamily housing preservation", "d": "Center for Rural Multifamily Housing Preservation", "href": "#", "stub": "preservation", "ld": "", "lq": "", "co": ""}, {"t": "Disaster resilience", "d": "Rural Resilience in the Face of Disaster", "href": "#", "stub": "disaster", "ld": "", "lq": "", "co": ""}, {"t": "Looking for housing help?", "d": "Find local resources for your household", "href": "#", "stub": "housingHelp", "ld": "", "lq": "", "co": ""}]}, {"id": "research", "label": "Research & Resources", "current": true, "links": [{"t": "Research & Resource Library", "d": "Search reports, briefs and toolkits", "href": "#results", "stub": "", "ld": "", "lq": "", "co": ""}, {"t": "Taking Stock", "d": "HAC’s once-a-decade look at rural housing", "href": "library.html", "stub": "", "ld": "taking-stock-2023", "lq": "", "co": ""}, {"t": "Rural Voices magazine", "d": "HAC’s quarterly magazine", "href": "#", "stub": "ruralVoices", "ld": "", "lq": "", "co": ""}, {"t": "Data tools", "d": "Rural, Veterans and Heirs’ Property Central", "href": "#data", "stub": "", "ld": "", "lq": "", "co": ""}]}, {"id": "training", "label": "Training & Events", "links": [{"t": "Upcoming training & webinars", "d": "See what’s coming up and register", "href": "#", "stub": "events", "ld": "", "lq": "", "co": ""}, {"t": "National Rural Housing Conference", "d": "HAC’s national conference", "href": "#", "stub": "conference", "ld": "", "lq": "", "co": ""}, {"t": "Recordings & materials", "d": "Slides and recordings from past webinars", "href": "#", "stub": "recordings", "ld": "", "lq": "", "co": ""}]}, {"id": "consult", "label": "Consulting", "current": false, "links": [{"t": "Consulting Products Hub", "d": "Consulting services for rural housing organizations", "href": "consulting.html", "stub": "", "ld": "", "lq": "", "co": ""}, {"t": "Request a consultation", "d": "Tell us about your project", "href": "consulting.html", "stub": "", "ld": "", "lq": "", "co": "1"}]}, {"id": "about", "label": "About HAC", "links": [{"t": "Our story", "d": "Working in rural America since 1971", "href": "#", "stub": "about", "ld": "", "lq": "", "co": ""}, {"t": "Impact & annual reports", "d": "Impact, annual reports and financials", "href": "#", "stub": "impact", "ld": "", "lq": "", "co": ""}, {"t": "Board & staff", "d": "HACsters and the board of directors", "href": "#", "stub": "staff", "ld": "", "lq": "", "co": ""}, {"t": "Careers", "d": "Work at HAC", "href": "#", "stub": "careers", "ld": "", "lq": "", "co": ""}, {"t": "Contact", "d": "Washington, D.C. · (202) 842-8600", "href": "#footer", "stub": "", "ld": "", "lq": "", "co": ""}]}];
    const navItems = navData.map(function (n) {
      const open = s.openMenu === n.id;
      return { label: n.label, panelId: "lmenu-" + n.id, open: open, expanded: open ? "true" : "false", cls: n.current ? "is-current" : "",
        toggle: function () { self.setState({ openMenu: open ? null : n.id }); },
        links: n.links };
    });

    // ---- results ----
    let results = all.filter(function (r) { return self.matches(r, s); });
    const byDate = function (a, b) { return (a.date || "0000") < (b.date || "0000") ? 1 : -1; };
    if (s.sort === "newest") results.sort(byDate);
    else if (s.sort === "oldest") results.sort(function (a, b) { if (!a.date) return 1; if (!b.date) return -1; return -byDate(a, b); });
    else results.sort(function (a, b) { const d = self.score(b, q) - self.score(a, q); return d !== 0 ? d : byDate(a, b); });
    const pageSize = 6;
    const visibleRaw = results.slice(0, s.page * pageSize);

    const facet = function (skip, field, values, multi) {
      const base = all.filter(function (r) { return self.matches(r, s, skip); });
      return values.map(function (v) {
        const n = base.filter(function (r) { return multi ? r[field].indexOf(v) >= 0 : r[field] === v; }).length;
        return { v: v, n: n };
      });
    };
    const mkGroup = function (key, label, stateKey, skip, field, values, multi) {
      const open = !!s.openGroups[key];
      const sel = s[stateKey];
      return { label: label, panelId: "fg-" + key, open: open, expanded: open ? "true" : "false", isList: true, isDate: false,
        selectedLabel: sel.length ? sel.length + " selected" : "",
        toggle: function () { const og = Object.assign({}, s.openGroups); og[key] = !open; self.setState({ openGroups: og }); },
        options: facet(skip, field, values.filter(function (v) { return sel.indexOf(v) >= 0 || all.some(function (r) { const x = r[field]; return Array.isArray(x) ? x.indexOf(v) >= 0 : x === v; }); }), multi).map(function (f) {
          const checked = sel.indexOf(f.v) >= 0;
          return { label: f.v, count: f.n, checked: checked, cls: (f.n === 0 && !checked) ? "is-zero" : "", toggle: function () { self.toggleIn(stateKey, f.v); } };
        }) };
    };
    const dateOpen = !!s.openGroups.date;
    const groups = [
      mkGroup("topic", "Topic", "topics", "topics", "topics", this.topicValues(all), true),
      mkGroup("rtype", "Resource type", "rtypes", "rtypes", "type", ["Research report", "Policy brief", "Magazine", "Guide", "Toolkit", "Training material"], false),
      mkGroup("program", "Program or collection", "programs", "programs", "program", this.programValues(all), false),
      mkGroup("audience", "Audience", "audiences", "audiences", "audience", ["Housing organizations", "Researchers", "Policymakers", "Community leaders", "Service providers"], true),
      mkGroup("geo", "Geography", "geos", "geos", "geo", ["National", "State", "Regional"], false),
      { label: "Publication date", panelId: "fg-date", open: dateOpen, expanded: dateOpen ? "true" : "false", isList: false, isDate: true, options: [],
        selectedLabel: (s.yearFrom !== "any" || s.yearTo !== "any") ? "set" : "",
        toggle: function () { const og = Object.assign({}, s.openGroups); og.date = !dateOpen; self.setState({ openGroups: og }); } }
    ];
    const yearOptions = [{ value: "any", label: "Any year" }].concat([2026, 2025, 2024, 2023].map(function (y) { return { value: String(y), label: String(y) }; }));

    const tabs = [["all", "All Resources"], ["reports", "Research Reports"], ["briefs", "Policy Briefs"], ["toolkits", "Toolkits & Guides"], ["voices", "Rural Voices"], ["funding", "Funding Resources"], ["training", "Training Materials"]];
    const tabBase = all.filter(function (r) { return self.matches(r, s, "tab"); });
    const typeTabs = tabs.map(function (t) {
      const n = t[0] === "all" ? tabBase.length : tabBase.filter(function (r) { return r.tab === t[0]; }).length;
      return { label: t[1], count: n, pressed: s.type === t[0] ? "true" : "false", select: function () { self.update({ type: t[0] }); }, has: t[0] === "all" || s.type === t[0] || all.some(function (r) { return r.tab === t[0]; }) };
    }).filter(function (t) { return t.has; });

    const chipDefs = [["Housing preservation", "topic"], ["Farmworker housing", "q:farmworker"], ["Housing development", "topic"], ["Heirs’ property", "topic"], ["Rural housing policy", "topic"], ["Disaster recovery", "topic"]];
    const topicChips = chipDefs.map(function (c) {
      if (c[1] === "q:farmworker") {
        const on = s.applied === "farmworker";
        return { label: c[0], pressed: on ? "true" : "false", toggle: function () { self.update({ query: on ? "" : "farmworker", applied: on ? "" : "farmworker" }); } };
      }
      const on = s.topics.length === 1 && s.topics[0] === c[0];
      return { label: c[0], pressed: on ? "true" : "false", toggle: function () { self.update({ topics: on ? [] : [c[0]] }); } };
    });

    const active = [];
    if (q) active.push({ label: "“" + q + "”", aria: "Remove search " + q, remove: function () { self.update({ query: "", applied: "" }); } });
    if (s.type !== "all") { const t = tabs.filter(function (x) { return x[0] === s.type; })[0]; active.push({ label: t[1], aria: "Remove " + t[1], remove: function () { self.update({ type: "all" }); } }); }
    [["topics", ""], ["rtypes", ""], ["programs", ""], ["audiences", ""], ["geos", ""]].forEach(function (k) {
      s[k[0]].forEach(function (v) { active.push({ label: v, aria: "Remove filter " + v, remove: function () { self.toggleIn(k[0], v); } }); });
    });
    if (s.yearFrom !== "any" || s.yearTo !== "any") active.push({ label: (s.yearFrom === "any" ? "Up to " + s.yearTo : (s.yearTo === "any" ? s.yearFrom + " and later" : s.yearFrom + " to " + s.yearTo)), aria: "Remove date range", remove: function () { self.update({ yearFrom: "any", yearTo: "any" }); } });
    const filterCount = s.topics.length + s.rtypes.length + s.programs.length + s.audiences.length + s.geos.length + ((s.yearFrom !== "any" || s.yearTo !== "any") ? 1 : 0) + (s.type !== "all" ? 1 : 0);

    const n = results.length;
    const emptyVeterans = s.topics.indexOf("Rural veterans") >= 0 || /veteran/i.test(q);
    let emptyHint = "Try a broader keyword, remove a filter, or browse all resources.";
    if (emptyVeterans) emptyHint = "None of the sample publications cover veterans. HAC’s Veterans Data Central has data on veterans and their communities.";
    else if (s.type === "toolkits" || s.type === "funding" || s.type === "training") emptyHint = "Nothing in the sample falls in this category yet. On the finished site, staff choose a category when they publish.";

    // ---- detail ----
    const rec = s.detailId ? all.filter(function (r) { return r.id === s.detailId; })[0] : null;
    let d = {}; let related = [];
    if (rec) {
      d = Object.assign(this.decorate(rec), {
        about: rec.about, pageUrl: rec.pageUrl, partners: rec.partners, hasPartners: !!rec.partners, authors: rec.authors, hasAuthors: !!rec.authors,
        program: rec.program, topicsText: rec.topics.join(", "), audienceText: rec.audience.join(", "), geoText: rec.geo, langText: rec.lang.join(", "),
        pdfNote: rec.cms && !rec.pageUrl ? "Published from the HAC Content Studio prototype. Files attached there stay in the editor’s browser, so the download here is a demonstration." : rec.pdfUrl ? "The PDF opens on ruralhome.org." : "We haven’t confirmed a direct PDF link yet, so this goes to the publication’s page on ruralhome.org.",
        hasPage: !!rec.pageUrl, showAbout: !rec.cms || !(rec.blocks && rec.blocks.length), blocks: this.pubBlocks(rec, all), hasBlocks: !!(rec.cms && rec.blocks && rec.blocks.length),
        hasDemoFile: !!(rec.cms && rec.pdfName && !rec.pdfUrl), demoLabel: rec.pdfLabel || ("Download " + (rec.pdfName || "the document")),
        coverAlt: rec.coverAlt || ""
      });
      const pick = (rec.related || []).map(function (id) { return all.filter(function (r) { return r.id === id; })[0]; }).filter(Boolean);
      if (pick.length) related = pick.slice(0, 3).map(function (r) { return self.decorate(r); });
      else related = all.filter(function (r) { return r.id !== rec.id && r.topics.some(function (t) { return rec.topics.indexOf(t) >= 0; }); }).slice(0, 3).map(function (r) { return self.decorate(r); });
    }

    return Object.assign(this.stubVals(), this.navVals(), {
      navClass: "is-solid lib-hdr " + (s.navHidden ? "is-hidden " : "") + (s.mobileOpen ? "is-open" : ""),
      setNav: function (el) { self.nav = el; },
      navItems: navItems,
      closeMenus: function () { self.setState({ openMenu: null, mobileOpen: false }); },
      mobileOpen: s.mobileOpen, mobileClosed: !s.mobileOpen, mobileExpanded: s.mobileOpen ? "true" : "false",
      toggleMobile: function () { self.setState({ mobileOpen: !s.mobileOpen, openMenu: null }); },
      openSearch: function () { self.setState({ openMenu: null, mobileOpen: false, detailId: null }); setTimeout(function () { if (self.searchEl) { self.searchEl.focus(); if (self.searchEl.scrollIntoView) self.searchEl.scrollIntoView({ block: "center" }); } }, 40); },
      onKey: function (e) { if (e.key === "Escape" && (s.openMenu || s.mobileOpen)) self.setState({ openMenu: null, mobileOpen: false }); },

      showLibrary: !rec, showDetail: !!rec,
      setSearch: function (el) { self.searchEl = el; },
      query: s.query, hasQuery: !!s.query,
      onQuery: function (e) { const v = e.target.value; self.setState({ query: v }); clearTimeout(self.typeT); self.typeT = setTimeout(function () { if (self.state.query !== self.state.applied) self.update({ applied: self.state.query }); }, 300); },
      onSubmit: function (e) { e.preventDefault(); clearTimeout(self.typeT); self.update({ applied: s.query }); },
      clearQuery: function () { self.update({ query: "", applied: "" }); if (self.searchEl) self.searchEl.focus(); },
      topicChips: topicChips, typeTabs: typeTabs, totalCount: all.length, groups: groups, yearOptions: yearOptions,
      yearFrom: s.yearFrom, yearTo: s.yearTo,
      onYearFrom: function (e) { self.update({ yearFrom: e.target.value }); },
      onYearTo: function (e) { self.update({ yearTo: e.target.value }); },
      hasFilters: filterCount > 0 || !!q, filterCount: filterCount,
      clearAll: function () { self.update({ query: "", applied: "", type: "all", topics: [], rtypes: [], programs: [], audiences: [], geos: [], yearFrom: "any", yearTo: "any" }); },
      countLabel: n + (n === 1 ? " resource" : " resources"),
      countSuffix: q ? " for “" + q + "”" : " in this sample",
      resultCount: n,
      sort: s.sort, onSort: function (e) { self.update({ sort: e.target.value }); },
      gridPressed: s.view === "grid" ? "true" : "false", listPressed: s.view === "list" ? "true" : "false",
      setGrid: function () { self.setState({ view: "grid" }); }, setList: function () { self.setState({ view: "list" }); },
      viewClass: s.view === "list" ? "is-list" : "is-grid",
      activeChips: active, hasActive: active.length > 0,
      loading: s.loading, skeletons: [1, 2, 3],
      showResults: !s.loading && n > 0, isEmpty: !s.loading && n === 0,
      visible: visibleRaw.map(function (r) { return self.decorate(r); }),
      showingLabel: "Showing " + visibleRaw.length + " of " + n,
      canLoadMore: visibleRaw.length < n,
      loadMore: function () { self.setState({ page: s.page + 1 }); },
      emptyHint: emptyHint, emptyVeterans: emptyVeterans,
      openDrawer: function () { self.lastFocus = document.activeElement; self.setState({ drawerOpen: true }); },
      closeDrawer: function () { self.setState({ drawerOpen: false }); },
      drawerOpen: s.drawerOpen,
      setDrawerClose: function (el) { self.drawerClose = el; },
      onDrawerKey: function (e) { if (e.key === "Escape") self.setState({ drawerOpen: false }); },
      openTakingStock: function () { self.openDetail("taking-stock-2023"); },

      d: d, related: related, hasRelated: related.length > 0,
      setBack: function (el) { self.backBtn = el; },
      closeDetail: function () { self.setState({ detailId: null }); },

      email: s.email, emailInvalid: s.emailInvalid, signupMsg: s.signupMsg, msgClass: s.msgClass,
      onEmail: function (e) { self.setState({ email: e.target.value }); },
      onSignup: function (e) {
        e.preventDefault();
        const v = (s.email || "").trim();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) self.setState({ emailInvalid: "true", msgClass: "err", signupMsg: "Please enter a valid email address, like name@organization.org." });
        else self.setState({ emailInvalid: "false", msgClass: "ok", signupMsg: "Thanks for signing up. (This is a demo, so nothing was actually sent.)", email: "" });
      }
    });
  }
}


return Component;
})(window.DCLogic);
