// Open positions, as listed on dsklegal.com/our-careers (seeded into the dashboard's Careers collection; edit them there).
const J = (n, title, practice, experience, office, jobId) => ({
  slug: `${title}-${jobId}`.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
  title, practice, department: 'Legal', office, type: 'Full-time', experience, jobId,
  summary: '', responsibilities: [], requirements: [], postedOn: '2026-12-01', closingDate: '', published: true, order: n,
});
export const JOBS = [
  J(1, 'Senior Associate/Principal Associate', 'Dispute Resolution – Commercial Litigation & Arbitration', '5 To 8+', 'Mumbai', '00013'),
  J(2, 'Senior Associate', 'General Corporate (Advisory & Transactional)', '3+', 'Bengaluru', '00032'),
  J(3, 'Senior Associate/Principal Associate', 'Corporate', '6+', 'Chennai', '00036'),
  J(4, 'Associate / Senior Associate', 'Dispute Resolution', '2 to 3+', 'Mumbai', '00040'),
  J(5, 'Senior Associate / Principal Associate', 'Capital Markets', '4+', 'Mumbai', '00041'),
  J(6, 'Associate/Senior Associate', 'Banking and Finance', '3+', 'Mumbai', '00042'),
  J(7, 'Associate', 'Technology and Data Privacy', '3 to 5+', 'Delhi', '00043'),
  J(8, 'Associate', 'Project & Infrastructure', '3 to 6+', 'Mumbai', '00044'),
];
