// Framework-agnostic proposal data model, ported from the prototype.
import contactPhoto from '../assets/contactPhoto.js';

export const uid = () => Math.random().toString(36).slice(2, 9);

export const TEMPLATES = {
  cover:    { name: 'Cover',            blurb: 'Gradient title page' },
  oneCol:   { name: 'Section · 1 col',  blurb: 'Heading + single text column' },
  twoCol:   { name: 'Section · 2 col',  blurb: 'Heading + two text columns' },
  overview: { name: 'Overview',         blurb: 'Two columns + contact card' },
  pricing:  { name: 'Pricing',          blurb: 'Cards + total bar' },
  contact:  { name: 'Contact',          blurb: 'Question + contact cards' },
};

export const TEMPLATE_ORDER = ['cover', 'oneCol', 'twoCol', 'overview', 'pricing', 'contact'];

// `defaults` come from the active brand (src/brands/<id>/defaults.js) and seed the
// contact/address fields. Falls back to generic placeholders when omitted.
export function blankPage(type, defaults = {}) {
  const base = { id: uid(), type };
  const contact = defaults.contact || { photo: '', name: 'Name — Role', email: 'name@company.com', phone: '+31 (0)6 00000000' };
  const address = defaults.address || '<p>Street 1<br>0000AA City</p>';
  if (type === 'cover')
    return { ...base, title: 'Project name', subtitle: 'Proposal — Company A & Company B', date: 'January 2025' };
  if (type === 'oneCol')
    return { ...base, heading: 'Section title', body: '<p>Write your content here…</p>' };
  if (type === 'twoCol')
    return { ...base, heading: 'Section title', left: '<p>Left column…</p>', right: '<p>Right column…</p>' };
  if (type === 'overview')
    return {
      ...base,
      left: '<p>Introduction…</p>',
      rightHeading: 'Key points',
      right: '<ul><li>Point one</li><li>Point two</li></ul>',
      contact: { ...contact },
    };
  if (type === 'pricing')
    return {
      ...base,
      heading: 'Pricing',
      intro: '<p>These are estimates for the project.</p>',
      cards: [{ id: uid(), title: 'Work package', body: '<ul><li>Description of the work</li></ul>' }],
      totalLabel: 'Total excl. VAT.',
      totalValue: '€0,-',
    };
  if (type === 'contact')
    return {
      ...base,
      heading: 'Questions?',
      body: '<p>We believe in the power of collaboration between our team, our clients, and their stakeholders. We encourage open dialogue, idea sharing, and iterative feedback to co-create innovative solutions.</p>',
      contact: { ...contact },
      addressTitle: 'Or visit us:',
      address,
    };
  return base;
}

export function newProposal(name = 'Untitled proposal', brand = 'blendable') {
  return { id: uid(), name, brand, pages: [blankPage('cover')], updatedAt: Date.now() };
}

export function sampleProposal() {
  return {
    id: uid(),
    name: 'Millbeck — SIM Management Platform',
    brand: 'blendable',
    updatedAt: Date.now(),
    pages: [
      { id: uid(), type: 'cover', title: 'Millbeck - SIM Management Platform', subtitle: 'Proposal - Blendable &amp; Millbeck', date: '20 January 2025' },
      { id: uid(), type: 'overview',
        left: '<p>This proposal outlines the development of the <b>Millbeck SIM Management Platform</b> a modern web-based platform designed to replace the current Excel-based operational system. The solution will provide a scalable, secure, and efficient foundation for managing SIMs, customers, tariffs, and services while integrating with existing business systems (Xero, Zoey, Cin7 Core) and SIM supplier APIs.</p><p><b>Key Highlights</b></p><ul><li><b>Technology Stack</b>: React + Vite (Frontend), Supabase (Backend)</li><li><b>Development Approach</b>: Professional CI/CD pipeline with comprehensive testing and security</li><li><b>Workflow</b>: Open sprints (2-4 weeks) with Kanban board</li><li><b>Phases</b>: Core System (Phase 1) + Future Enhancements (Phase 2+)</li></ul>',
        rightHeading: 'Business Objectives',
        right: '<ul><li><b>Operational Efficiency:</b> Replace time-consuming Excel-based processes with automated workflows</li><li><b>Data Integrity:</b> Centralize data management with proper validation and constraints</li><li><b>Scalability</b>: Support business growth with a modern, scalable architecture</li><li><b>Integration</b>: Seamlessly connect with existing business systems and supplier APIs</li><li><b>Automation</b>: Automate SIM usage alerts and email notifications</li><li><b>Reporting</b>: Provide real-time dashboards and analytics for decision-making</li></ul>',
        contact: { photo: contactPhoto, name: 'Jochem Toolenaar - Tech lead', email: 'info@blendable.dev', phone: '+31 (0)6 15886399' } },
      { id: uid(), type: 'oneCol', heading: 'Phases',
        body: '<p>The Millbeck SIM Management System will be developed in phases, with Phase 1 focusing on building the core internal operational platform to replace the Excel-based system.</p><p><b>Phase 1 - Core System (This Proposal)</b></p><p>Internal SIM/service management system, usage alerts &amp; email automation, integrations (Xero, Zoey, Cin7 Core, SIM suppliers), data migration from Excel, and professional CI/CD setup.</p><p><b>Phase 2 - Future Work (Out of Scope)</b></p><p>Customer onboarding process, customer-facing portal, and advanced features. These will be scoped and priced separately.</p>' },
      { id: uid(), type: 'twoCol', heading: 'Phase 1 - Core systems',
        left: '<p>Phase 1 delivers seven interconnected systems that together form a complete operational platform:</p><p><b>Customer &amp; Account Management</b></p><ul><li>Complete customer lifecycle management with account manager assignment and Xero integration.</li></ul><p><b>SIM Management</b></p><ul><li>Full SIM lifecycle management including creation, provisioning, status tracking and bulk import.</li></ul><p><b>Tariff Management</b></p><ul><li>Tariff plan management with versioning and Zoey integration for automatic tariff sync.</li></ul>',
        right: '<p><b>Reporting &amp; Dashboards</b></p><ul><li>Management and account manager dashboards with key metrics, visualizations, and periodic reporting.</li></ul><p><b>SIM Usage Alerts &amp; Email Automation</b></p><ul><li>Automated usage data collection, threshold-based alerts, and email notification system.</li></ul><p><b>Data Migration</b></p><ul><li>Comprehensive tools for migrating Excel-based data with validation, cleaning, and audit reporting.</li></ul>' },
      { id: uid(), type: 'pricing', heading: 'Pricing',
        intro: '<p>These are estimates for Phase 1 of the project.</p><p><b>On design:</b> We have not touched on design in this proposal. We will use AI-Assisted design based on a chosen template that incorporates Millbeck branding.</p>',
        cards: [
          { id: uid(), title: 'Platform developement', body: '<ul><li>Development of the entire platform as described in this proposal and the SRD document</li><li>Any extra functionality that arise during the sprints that is needed for the goals described in this document</li></ul>' },
          { id: uid(), title: 'CI/CD setup / Testing', body: '<ul><li>setting up the ci/cd pipeline</li><li>writing tests and making sure the code is stable and bug free</li></ul>' },
          { id: uid(), title: 'Deployment', body: '<ul><li>Creating a production ready build that is stable and can be monitored</li></ul>' },
        ],
        totalLabel: 'Totaal Ex. BTW.', totalValue: '€21.500,-' },
      { id: uid(), type: 'contact', heading: 'Questions?',
        body: '<p>We believe in the power of collaboration between our team, our clients, and their stakeholders. We encourage open dialogue, idea sharing, and iterative feedback to co-create innovative solutions.</p>',
        contact: { photo: contactPhoto, name: 'Jochem Toolenaar', email: 'info@blendable.dev', phone: '06 158 863 99' },
        addressTitle: 'Or visit us:', address: '<p>Vechtclub XL – Europalaan 2b<br>3526KS Utrecht</p>' },
    ],
  };
}

// Filename slug — ported from the prototype's saveJSON.
export function slug(name) {
  return (name || 'proposal').replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').toLowerCase() || 'proposal';
}

export function pageLabel(pg) {
  if (pg.type === 'cover') return strip(pg.title) || 'Cover';
  if (pg.heading) return strip(pg.heading);
  if (pg.rightHeading) return 'Overview';
  return TEMPLATES[pg.type].name;
}

export function strip(s) {
  return (s || '').replace(/<[^>]+>/g, '').trim();
}
