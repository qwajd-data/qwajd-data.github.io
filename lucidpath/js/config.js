/* =====================================================================
   SITE CONFIG
   ---------------------------------------------------------------------
   LINKEDIN_URL : Qaseem's LinkedIn profile (set).
   DEMO_URLS    : Public links for the three live demos (Streamlit
                  Community Cloud).
                  While a value is "#", its "Launch demo" button shows
                  "Demo link coming soon" and does not jump to the top.
   ===================================================================== */

const LINKEDIN_URL = "https://www.linkedin.com/in/qaseem-wajd-2083a9164";

const DEMO_URLS = {
  nlp: "https://lucidpath-demos.streamlit.app/report-automation",      // AI Report Automation (NLP)
  ml: "https://lucidpath-demos.streamlit.app/predictive-ml",           // Predictive ML & KPI Dashboard
  chatbot: "https://lucidpath-demos.streamlit.app/private-assistant",  // Private AI Assistant (sandboxed LLM chatbot)
};

const DEMO_REPO_URL = "https://github.com/qwajd-data/ai-insights-demo";

window.SITE_CONFIG = { LINKEDIN_URL, DEMO_URLS, DEMO_REPO_URL };
