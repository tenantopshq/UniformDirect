export const SITE_NAME = "UniformDirect";
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://getuniformdirect.com";
export const CONTACT_EMAIL =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@getuniformdirect.com";
export const BOOKING_URL = process.env.NEXT_PUBLIC_BOOKING_URL || "";

export const TAGLINE = "Uniform programmes, made simple.";
export const SUPPORTING_LINE = "From manufacturing to fitting and fulfilment.";

export const NAV_LINKS = [
  { label: "Solutions", href: "/solutions" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Pilot Programme", href: "/pilot-programme" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const FOOTER_SOLUTIONS = [
  { label: "Design and development", href: "/solutions#design" },
  { label: "Manufacturing", href: "/solutions#manufacturing" },
  { label: "Sizing", href: "/solutions#sizing" },
  { label: "Ordering and fulfilment", href: "/solutions#ordering" },
  { label: "Inventory", href: "/solutions#inventory" },
];

export const FOOTER_COMPANY = [
  { label: "About", href: "/about" },
  { label: "Pilot Programme", href: "/pilot-programme" },
  { label: "Contact", href: "/contact" },
];

export const FOOTER_LEGAL = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Use", href: "/terms-of-use" },
];

export const WORKFLOW_STAGES = [
  {
    id: "design",
    title: "Design and specification",
    description:
      "Institution colours, logos, embroidery and fabric are agreed and specified.",
  },
  {
    id: "manufacturing",
    title: "Manufacturing",
    description:
      "Production is coordinated against approved specifications and materials.",
  },
  {
    id: "quality",
    title: "Quality control",
    description:
      "Garments are checked for colour, construction and sizing consistency.",
  },
  {
    id: "sizing",
    title: "Intelligent sizing",
    description:
      "Guided measurements help families select the right size with confidence.",
  },
  {
    id: "ordering",
    title: "Parent ordering",
    description:
      "Families order directly through an institution-specific ordering experience.",
  },
  {
    id: "delivery",
    title: "Delivery and replenishment",
    description:
      "Orders are delivered and stock is monitored for reliable reordering.",
  },
];

export const HOW_IT_WORKS_STAGES = [
  {
    id: "understand",
    number: "01",
    title: "Understand",
    description:
      "UniformDirect learns about the institution, its identity, student or staff population and current uniform challenges.",
  },
  {
    id: "design",
    number: "02",
    title: "Design",
    description:
      "Uniform items, fabrics, colours, branding, sizing and specifications are agreed.",
  },
  {
    id: "sample",
    number: "03",
    title: "Sample",
    description: "Samples are reviewed and refined before production.",
  },
  {
    id: "produce",
    number: "04",
    title: "Produce",
    description:
      "Production is coordinated with quality controls and approved specifications.",
  },
  {
    id: "launch",
    number: "05",
    title: "Launch",
    description:
      "The ordering and sizing experience is launched for parents, students or employees.",
  },
  {
    id: "support",
    number: "06",
    title: "Support",
    description:
      "UniformDirect supports fulfilment, exchanges, reordering and replenishment.",
  },
];

export const PROBLEMS = [
  "Stock shortages before term begins",
  "Inconsistent sizing across garments",
  "Parent complaints about fit and availability",
  "Difficult and time-consuming exchanges",
  "Quality variation between production runs",
  "Delayed replenishment during the school year",
  "Administrative workload for school staff",
  "Poor visibility into ordering and inventory",
];

export const CAPABILITY_LABELS = [
  "School-specific design",
  "Quality-controlled manufacturing",
  "Intelligent sizing",
  "Managed ordering",
  "Reliable replenishment",
];

export const AUDIENCES = [
  {
    title: "Newly opened international schools",
    description:
      "Establish a complete uniform programme from the outset, without building supplier relationships from scratch.",
  },
  {
    title: "Independent schools",
    description:
      "Move away from fragmented local suppliers to a single, accountable uniform partner.",
  },
  {
    title: "Growing school groups",
    description:
      "Standardise design, sizing and ordering across multiple campuses as the group expands.",
  },
  {
    title: "Other uniformed institutions",
    description:
      "The same design, sizing and fulfilment approach applies beyond schools, in time.",
  },
];

export const BENEFITS = [
  "Reduce administrative work for school staff",
  "Improve the ordering experience for parents",
  "Make sizing easier to get right the first time",
  "Strengthen consistency across production runs",
  "Improve visibility into stock and orders",
  "Support faster, more predictable reordering",
  "Create a more professional uniform programme",
];

export const PILOT_BENEFITS = [
  "Early input into the service design",
  "Priority access as the pilot programme develops",
  "Custom programme planning for your institution",
  "Preliminary product and pricing discussions",
  "The opportunity to test selected workflows",
];

export const PILOT_NEXT_STEPS = [
  { title: "Introductory call", description: "A short call to understand your institution and current uniform arrangement." },
  { title: "Current-programme review", description: "We review how uniforms are designed, sourced, sized and ordered today." },
  { title: "Opportunity assessment", description: "We identify where a managed programme could reduce friction and cost." },
  { title: "Preliminary service proposal", description: "A tailored outline of how UniformDirect could support your institution." },
  { title: "Sample or pilot discussion", description: "Where appropriate, we discuss samples or a limited pilot scope." },
];

export const FAQS = [
  {
    question: "Is UniformDirect currently supplying uniforms?",
    answer:
      "Not yet. UniformDirect is in market validation and is developing its service in conversation with selected schools and institutions.",
  },
  {
    question: "Which institutions are you initially working with?",
    answer:
      "We are speaking with independent and newly opened international schools in the UAE and wider Middle East.",
  },
  {
    question: "Where will uniforms be manufactured?",
    answer:
      "The proposed service is being built around garment manufacturing in Bangladesh, one of the world's leading textile-production centres.",
  },
  {
    question: "Will UniformDirect manage parent orders?",
    answer:
      "Yes. The proposed service includes an institution-specific ordering experience for parents, alongside design, sizing and fulfilment.",
  },
  {
    question: "How will intelligent sizing work?",
    answer:
      "We are exploring a guided sizing experience based on height, age and fit preference, with optional image-assisted measurement in the future.",
  },
  {
    question: "Will schools need to hold inventory?",
    answer:
      "The intention is for UniformDirect to manage stock visibility and replenishment, reducing the need for schools to hold or manage inventory themselves.",
  },
  {
    question: "Can UniformDirect support custom designs?",
    answer:
      "Yes. Institution-specific colours, logos, embroidery and fabric choices are part of the proposed design and development service.",
  },
  {
    question: "Is the service limited to schools?",
    answer:
      "Schools are our initial focus. The same approach is expected to extend to healthcare, hospitality, corporate and other uniformed institutions over time.",
  },
  {
    question: "How can our institution become a pilot partner?",
    answer:
      "Submit your interest through the Pilot Programme page or contact us directly. We will arrange an introductory call to learn more about your institution.",
  },
];

export const PRINCIPLES = [
  "Reliability before complexity",
  "Quality must be repeatable",
  "Technology should remove friction",
  "Institutions deserve visibility",
  "Users deserve a simple ordering experience",
  "Privacy should be built in",
];
