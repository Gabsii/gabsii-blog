export const PROFILE_FACT_KEYS = ['role', 'experience', 'certification', 'workMode', 'languages', 'projects'] as const

export const FREELANCE_PROFILES = [
  { name: 'freelancermap', url: 'https://www.freelancermap.at/profil/lukas-samir-gabsi' },
  { name: 'freelancer-oesterreich', url: 'https://www.freelancer-oesterreich.at/fl/22024' },
  { name: 'freelance.de', url: 'https://www.freelance.de/freelancer/419053-DevOps-GitOps-Cloud-and-Full-Stack' },
]

export const SAME_AS = [
  'https://www.linkedin.com/in/gabsii/',
  'https://github.com/Gabsii/',
  ...FREELANCE_PROFILES.map((profile) => profile.url),
  'https://x.com/G4bsi',
]
