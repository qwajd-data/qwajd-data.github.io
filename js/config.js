/* =====================================================================
   SITE CONFIG
   ---------------------------------------------------------------------
   LINKEDIN_URL : Qaseem's LinkedIn profile (set).
   DEMO_URLS    : Public links for the three live demos. Each is a
                  placeholder "#" until the demo is deployed.
                  While a value is "#", its "Launch demo" button shows
                  "Demo link coming soon" and does not jump to the top.
   ===================================================================== */

const LINKEDIN_URL = "https://www.linkedin.com/in/qaseem-wajd-2083a9164";

const DEMO_URLS = {
  nlp: "#",      // AI Report Automation (NLP)
  ml: "#",       // Predictive ML & KPI Dashboard
  chatbot: "#",  // Private AI Assistant (sandboxed LLM chatbot)
};

const DEMO_REPO_URL = "https://github.com/Qwajd98/ai-insights-demo";

window.SITE_CONFIG = { LINKEDIN_URL, DEMO_URLS, DEMO_REPO_URL };
