// Monetira repositioning (approved Dec 13, 2026).
// Areas of Focus: used on the homepage cards and as the intro line of each
// Capabilities card, so the wording stays identical in both places.

export const focusAreas = [
  {
    id: 'ap-recovery',
    title: 'Vendor Credit and AP Recovery',
    summary:
      'Supporting the identification and resolution of duplicate payments, unapplied credits, missed rebates and vendor overpayments.',
  },
  {
    id: 'billing-discrepancies',
    title: 'Contract and Billing Discrepancies',
    summary:
      'Reviewing invoices, contractual terms and payment discrepancies to identify potential recovery opportunities.',
  },
  {
    id: 'revenue-integrity',
    title: 'Revenue Integrity',
    summary: 'Tracing where earned revenue is lost between service, billing and collection.',
  },
  {
    id: 'vendor-optimization',
    title: 'Vendor Optimization',
    summary: 'Reviewing vendor relationships, renewals and pricing, and supporting contract negotiations.',
  },
  {
    id: 'healthcare-operations',
    title: 'Healthcare Business Operations',
    summary:
      'Practice and agency operations experience, from intake and staffing to billing workflows and referral relationships.',
  },
  {
    id: 'operational-performance',
    title: 'Operational Performance',
    summary: 'Finding process bottlenecks, accountability gaps and recurring costs that have grown unchecked.',
  },
]

// Approved detail points (from the Capabilities page, Dec 13, 2026), shared by the homepage panels.
export const focusDetails: Record<string, string[]> = {
  'ap-recovery': [
    'Vendor statement reconciliation support',
    'Duplicate payment and unapplied credit research',
    'Credit and refund follow-up with vendors',
    'Documentation of findings for client review',
  ],
  'billing-discrepancies': [
    'Invoice-to-contract comparisons',
    'Pricing and rate variance research',
    'Rebate and allowance tracking',
    'Discrepancy logs and summary reporting',
  ],
  'revenue-integrity': [
    'Billing and collection workflow reviews',
    'Identification of potential gaps between service delivery, billing and collection',
    'Review of reported denial and underpayment trends',
    'Process recommendations to reduce future revenue loss',
  ],
  'vendor-optimization': [
    'Vendor inventory and spend reviews',
    'Renewal and contract term tracking',
    'Competitive quote comparisons',
    'Negotiation support',
  ],
  'healthcare-operations': [
    'Physician practice and home health agency operations',
    'Intake, scheduling and staffing workflows',
    'Referral relationship management',
    'Billing workflow coordination',
  ],
  'operational-performance': [
    'Process mapping and bottleneck identification',
    'Recurring cost reviews',
    'Accountability and handoff gaps',
    'Prioritized improvement recommendations',
  ],
}

// Redesign (Dec 2026): one photograph per capability (illustrative; documents and figures are fictional).
export const focusImages: Record<string, { src: string; alt: string }> = {
  'ap-recovery': { src: 'images/capabilities/01.jpg', alt: 'Two invoices on a desk under a brass magnifying glass' },
  'billing-discrepancies': { src: 'images/capabilities/02.jpg', alt: 'A signed commercial service agreement beside an invoice and a fountain pen' },
  'revenue-integrity': { src: 'images/capabilities/03.jpg', alt: 'An accounts receivable ledger with one payment cell outlined in gold' },
  'vendor-optimization': { src: 'images/capabilities/04.jpg', alt: 'Two people at a conference table as a commercial contract is signed' },
  'healthcare-operations': { src: 'images/capabilities/05.jpg', alt: 'A quiet office reception desk with file binders on the shelves behind it' },
  'operational-performance': { src: 'images/capabilities/06.jpg', alt: 'A warehouse aisle with stocked shelving, a forklift and staff moving pallets' },
}

export const imageDisclosure = 'Imagery is illustrative. Documents and figures shown are fictional.'
