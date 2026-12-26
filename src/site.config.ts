// Edit this file to update your name, links and headline everywhere on the site.
export const SITE = {
  name: 'Razwan Abdullah',
  role: 'Digital Enabler · Software Craftsman · YouTube Creator',
  tagline:
    'I connect people to digital finance and payment opportunities. I also craft AI-powered software in Python and React, and explain tech on YouTube.',
  location: 'Dhaka, Bangladesh',
  email: 'razwanabdullah8@gmail.com',
  github: 'https://github.com/razwanabdullah',
  linkedin: 'https://www.linkedin.com/in/razwan-abdullah',
  cv: '/cv.pdf?v=15',
  youtube: 'https://www.youtube.com/@DishariProductions',
};

export const SKILLS: { group: string; items: string[] }[] = [
  { group: 'Delivery', items: ['Project planning', 'Budgeting', 'Risk management', 'BRDs', 'UAT & UVT', 'Stakeholder reporting'] },
  { group: 'Banking', items: ['Digital lending', 'Payments & interoperability', 'NPSB', 'Mobile financial services', 'Core banking integration', 'Card operations'] },
  { group: 'Technical', items: ['Python', 'JavaScript', 'React', 'MySQL', 'Claude API', 'Godot (GDScript)', 'Git & GitHub'] },
  { group: 'Tools', items: ['Jira', 'Asana', 'Monday', 'Power BI', 'Tableau'] },
];

// Headline results from product launches (from the CV).
export const LAUNCHES: { value: string; label: string; detail: string; href?: string }[] = [
  { value: '320k+', label: 'customers onboarded', detail: 'Grew the PrimeAgrim nano-loan product after launch: over USD 800k disbursed, auto-repayment from employers, and the PrimeAgrim 2.0 revamp', href: '/case-studies/primeagrim' },
  { value: '500k+', label: 'small businesses reached', detail: 'MSME nano-loans with Hishabee, a first in Bangladesh, over USD 60k disbursed', href: '/case-studies/hishabee' },
  { value: '+25%', label: 'digital transaction volume', detail: 'Core banking integrated with bKash, NPSB, DGePay, SonaliPay and AamarPay, in the first quarter' },
  { value: '14 min', label: 'to open a bank account', detail: 'Helped launch DAOS, digital account opening with e-KYC, so customers no longer visit a branch', href: '/case-studies/daos' },
  { value: '-40%', label: 'fee processing time', detail: 'PrimeCollect, an education fee collection platform; cash-flow visibility up 30%' },
  { value: '-50%', label: 'peak-hour branch queues', detail: 'QR-based cash withdrawal; average transaction time down 30%', href: '/case-studies/qr-cash-withdrawal' },
];

export const EXPERIENCE = [
  { role: 'Project Manager', org: 'Prime Bank PLC', when: 'Jun 2024 to now', where: 'Dhaka',
    text: 'I take digital banking products from first idea to launch day and grow them after go-live, leading developers, QA engineers and business analysts through requirements, testing and go-live. Along the way I own the plan, budget and risks, and keep senior leadership informed at every step.' },
  { role: 'Graduate Certificate, IT Solutions', org: 'Humber Polytechnic', when: '2020 to 2022', where: 'Toronto',
    text: 'Ontario Graduate Certificate in Information Technology Solutions.' },
  { role: 'Cards, Budgeting & Operations', org: 'First Security Islami Bank PLC', when: '2016 to 2019', where: 'Dhaka',
    text: 'Card-market analysis for a programme that onboarded 9m customers and reached 20% of the Bangladesh card market. Built budget scenarios and forecasts behind a 40% profit rise in FY 2017–18.' },
  { role: 'BSc, Electrical & Electronic Engineering', org: 'North South University', when: '2015', where: 'Dhaka',
    text: '' },
];
