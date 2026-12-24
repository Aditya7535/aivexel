# AIVEXEL

**Intelligent Automation. Engineered for Growth.**

A React + Vite website for **AIVEXEL**, a global AI engineering practice focused on AI agents, workflow automation, CRM automation, and custom systems engineering.

## Run locally
1. Install Node.js 20 or newer.
2. In the project directory run:
   ```bash
   npm install
   npm run dev
   ```
3. Open the local URL printed by Vite.

## Build for production
```bash
npm run build
npm run preview
```

## Important before publishing
- Copy `.env.example` to `.env` and set `VITE_ENQUIRY_ENDPOINT` to your backend HTTPS enquiry API URL. Never put API keys, tokens, or credentials in `VITE_*` variables.
- Without `VITE_ENQUIRY_ENDPOINT`, the contact form runs in explicit development mode and validates/prepares enquiries locally without sending data externally.
- The `/demo` lead qualification tool runs deterministically in the browser. It does not call an LLM or external API and does not store or transmit lead data.
- Replace placeholder contact guidance with verified legal and contact details prior to launch.
- Add reviewed Privacy Policy and Terms of Service documentation applicable to your services and jurisdictions.
- Configure your production domain and deployment environment as needed.

## Routes
- `/` — Home (overview, 5 services, interactive demo spotlight, industries teaser, approach, about, contact)
- `/services` — Full services directory with business outcomes, technical capabilities & deliverables
- `/services/ai-agents` — AI Agents & Intelligent Assistants
- `/services/workflow-automation` — Business Workflow Automation
- `/services/crm-automation` — CRM & Sales Automation
- `/services/customer-experience-automation` — Customer Experience Automation
- `/services/custom-ai-engineering` — Custom AI Engineering & Integrations
- `/industries` — Industry workflow playbooks across 8 sectors
- `/approach` — Delivery lifecycle, comparison, and engineering principles
- `/about` — About AIVEXEL, mission, and commitments
- `/contact` — Contact form preview, next steps, and FAQ
- `/demo` — Interactive deterministic lead qualification tool
