const img = (seed, s = 800) => `https://picsum.photos/seed/${seed}/${s}/${s}`

export const users = {
  river:   { name: 'River Solis',         handle: 'river.solis',    verified: false, kind: 'person', loc: 'Cedar Falls, IA' },
  oakland: { name: 'Oakland Food Bank',   handle: 'oaklandfb',      verified: 'org', kind: 'org',    loc: 'Oakland, CA' },
  maya:    { name: 'Maya Okonkwo',        handle: 'maya.organizes', verified: true,  kind: 'person', loc: 'Detroit, MI' },
  city:    { name: 'City of Cedar Falls', handle: 'cedarfalls.gov', verified: 'org', kind: 'org',    loc: 'Cedar Falls, IA' },
  devi:    { name: 'Devi Raman',          handle: 'devi.builds',    verified: false, kind: 'person', loc: 'Austin, TX' },
  habitat: { name: 'Habitat for Humanity', handle: 'habitat.builds', verified: 'org', kind: 'org',   loc: 'Cedar Falls, IA' },
  prairie: { name: 'Prairie Rights Project', handle: 'prairie.rights', verified: 'org', kind: 'org', loc: 'Des Moines, IA' },
  trust:   { name: 'Cedar Creek Land Trust', handle: 'cedarcreek.trust', verified: 'org', kind: 'org', loc: 'Cedar Falls, IA' },
  tara:    { name: 'Tara Whitfield',       handle: 'tara.townhall',  verified: false, kind: 'person', loc: 'Waterloo, IA' },
}

export const catchUp = [
  {
    id: 'cu1', user: 'prairie', kind: 'org', time: '2h ago',
    actor: 'Prairie Rights Project', action: 'posted an update on voting rights legislation',
    title: 'SB-204 passed committee — what it means',
    meta: 'Three changes that affect how you vote',
    chip: 'Voting Rights', chipCategory: 'democracy',
  },
  {
    id: 'cu2', user: 'maya', kind: 'person', time: '3h ago',
    actor: 'Maya and 2 others', action: 'are attending this event',
    title: 'Community Budget Town Hall · Downtown Library',
    meta: 'Saturday, May 18 · 6:00 PM · Free admission',
    chip: 'Local Event', chipCategory: 'community',
  },
  {
    id: 'cu3', user: 'devi', kind: 'person', time: '4h ago',
    actor: 'Devi Raman', action: 'recently updated their civic profile',
    title: 'New causes added: Housing Rights, Local Government',
    meta: 'Devi is now following 3 new organizations',
    chip: 'Civic Profile',
  },
  {
    id: 'cu4', user: 'trust', kind: 'org', time: '4h ago',
    actor: 'Cedar Creek Land Trust', action: 'published a new conservation report',
    title: 'Forest Protection Act: 3 things residents should know',
    meta: 'Full report available now',
    chip: 'Environment', chipCategory: 'environment',
  },
  {
    id: 'cu5', kind: 'person', group: true, time: '5h ago',
    actor: '4 people you follow', action: 'signed this petition',
    title: 'Expand Free School Lunch Programs in Cedar County',
    meta: '1,240 signatures · Goal: 2,000',
    chip: 'Education', chipCategory: 'economy',
  },
  {
    id: 'cu6', user: 'habitat', kind: 'org', time: '3h ago',
    actor: 'Habitat for Humanity', action: 'sent a reminder',
    title: 'Build Day volunteer sign-up closes tonight',
    meta: 'South Cedar Falls · Saturday, May 11',
    chip: 'Event Reminder', chipCategory: 'economy',
  },
  {
    id: 'cu7', user: 'oakland', kind: 'org', time: '7h ago',
    actor: 'Oakland Food Bank', action: 'published the 2026 Community Impact Report',
    title: 'How $4.2M was allocated across the East Bay',
    meta: 'Annual report available now',
    chip: 'Annual Report', chipCategory: 'justice',
  },
  {
    id: 'cu8', user: 'devi', kind: 'person', time: '3h ago',
    actor: 'Devi Raman', action: 'posted a new civic update',
    title: 'City council passed the crosswalk resolution on 5th & Main',
    meta: "Your voice works — here's how it happened",
    chip: 'Civic Update',
  },
  {
    id: 'cu9', user: 'tara', kind: 'person', time: '6h ago',
    actor: 'Tara Whitfield', action: 'updated their civic profile',
    title: 'New causes added: Rent Stabilization, Transit Equity',
    meta: 'Now following 4 orgs and 2 local initiatives',
    chip: 'Profile Update',
  },
]

export const editorialPosts = [
  {
    id: 'e1', user: 'prairie', category: 'democracy', topic: 'Voting Rights',
    image: img('civvy-ed-voting'),
    headline: 'New Voter ID Law: What You Need to Know Before November',
    body: 'A breakdown of which counties are affected, what documents qualify, and how to ensure your vote counts this election cycle.',
    cta: 'Read full analysis',
    likes: 4832, comments: 187, timeAgo: '2h ago',
  },
  {
    id: 'e2', user: 'city', category: 'community', topic: 'Community Budget',
    image: img('civvy-ed-budget'),
    headline: 'Public Comment Period Open: 2026 Participatory Budget',
    body: 'Residents can vote on how $1.5M in discretionary funds are allocated across neighborhoods. Deadline: June 30.',
    cta: 'Submit your vote',
    likes: 2109, comments: 94, timeAgo: '5h ago',
  },
  {
    id: 'e3', user: 'trust', category: 'environment', topic: 'Conservation',
    image: img('civvy-ed-forest'),
    headline: '500 Acres Protected: How Local Advocacy Made It Happen',
    body: 'Organized letter-writing campaigns and town hall attendance led to the preservation of old-growth forest in three counties.',
    cta: 'Read the story',
    likes: 7845, comments: 289, timeAgo: '8h ago',
  },
  {
    id: 'e4', user: 'oakland', category: 'economy', topic: 'Education Access',
    image: img('civvy-ed-backpacks'),
    headline: '10,000 Backpacks Distributed: Back-to-School Drive Recap',
    body: 'See the schools served, the gaps identified, and how you can donate year-round so no student starts without supplies.',
    cta: 'Donate now',
    likes: 5612, comments: 203, timeAgo: '10h ago',
  },
]

export const posts = [
  {
    id: 'p1', video: true, title: 'A creek bank full of new roots', user: 'river', category: 'community', time: '2h',
    image: img('civvy-planting'),
    likes: 1284, comments: 96,
    action: { type: 'match', label: 'Match an hour', icon: 'handshake', stat: '612 / 1,000 hours matched', pct: 61 },
    caption: 'We planted 240 native saplings along Cedar Creek this weekend. The city is matching every volunteer hour with a dollar toward the watershed fund.',
    tags: ['#WatershedFund', '#CedarCreek'],
  },
  {
    id: 'p2', title: 'Closing the summer meal gap', user: 'oakland', category: 'economy', time: '5h',
    image: img('civvy-foodbank'),
    likes: 3420, comments: 211,
    action: { type: 'pledge', label: 'Pledge a meal', icon: 'target', stat: '$48,210 of $75,000 pledged', pct: 64 },
    caption: 'School\'s out, but hunger isn\'t. Help us close the summer meal gap for 4,000 kids across the East Bay. Every $2 puts a hot meal on a table.',
    tags: ['#SummerMealGap'],
  },
  {
    id: 'p3', video: true, title: 'How we won a 12-month rent freeze', user: 'maya', category: 'justice', time: '8h',
    image: img('civvy-tenants'),
    likes: 8915, comments: 540,
    action: null,
    caption: 'Our tenants\' union just won a 12-month rent freeze across 14 buildings. We knocked on every door twice. Here\'s the playbook we used — save it and share it with your block.',
    tags: ['#TenantPower', '#Organizing'],
  },
  {
    id: 'p4', title: "The people's budget is open", user: 'city', category: 'democracy', time: '1d',
    image: img('civvy-budget'),
    likes: 642, comments: 88,
    action: { type: 'vote', label: 'Cast your vote', icon: 'flag', stat: 'Voting closes Friday · $2.4M at stake', pct: 38 },
    caption: 'Participatory budgeting is live. $2.4M, eleven proposals, one ballot — and it\'s yours to decide. Parks, transit, or housing? Your vote sets the priority.',
    tags: ['#PeoplesBudget'],
  },
  {
    id: 'p5', video: true, title: 'What actually happens at a city council meeting', user: 'devi', category: 'democracy', time: '6h',
    image: img('civvy-council-room'),
    likes: 3421, comments: 210,
    action: null,
    caption: "Went so you don't have to. Here's everything they voted on last night and what it means for the south side 👇",
    tags: ['#LocalGovernance'],
  },
]

export const stories = [
  { user: 'river', live: true },
  { user: 'oakland', live: true },
  { user: 'maya', live: false },
  { user: 'city', live: true },
  { user: 'devi', live: false },
]

const clipImg = (seed) => `https://picsum.photos/seed/${seed}/600/1200`

export const starred = ['maya', 'river', 'devi', 'city']

export const clips = [
  {
    id: 'c1', user: 'city', category: 'democracy', topic: '#VoterRegistration',
    thumbnail: clipImg('civvy-clip-vote'),
    caption: 'Here\'s what the new voter ID rule actually means for you 🗳️',
    duration: '0:45', views: '9.1K', likes: 1243, comments: 89, timeAgo: '1h ago',
  },
  {
    id: 'c2', user: 'devi', category: 'community', topic: '#LocalGov',
    thumbnail: clipImg('civvy-clip-council'),
    caption: 'City council recap — 3 decisions that directly affect your rent',
    duration: '2:03', views: '6.7K', likes: 3421, comments: 210, timeAgo: '2h ago',
  },
  {
    id: 'c3', user: 'maya', category: 'justice', topic: '#HousingRights',
    thumbnail: clipImg('civvy-clip-housing'),
    caption: 'Rent stabilization proposal in 90 seconds — this one matters',
    duration: '1:12', views: '18.4K', likes: 5880, comments: 334, timeAgo: '4h ago',
  },
  {
    id: 'c4', user: 'river', category: 'environment', topic: '#Environment',
    thumbnail: clipImg('civvy-clip-garden'),
    caption: 'We won the community garden funding — this is how we did it',
    duration: '0:55', views: '4.2K', likes: 756, comments: 62, timeAgo: '6h ago',
  },
  {
    id: 'c5', user: 'trust', category: 'environment', topic: '#ForestProtection',
    thumbnail: clipImg('civvy-clip-forest'),
    caption: 'The Forest Protection Act in 60 seconds — what it protects and why',
    duration: '1:04', views: '22.1K', likes: 4102, comments: 198, timeAgo: '5h ago',
  },
  {
    id: 'c6', user: 'prairie', category: 'democracy', topic: '#KnowYourRights',
    thumbnail: clipImg('civvy-clip-rights'),
    caption: 'Your rights at the ballot box, explained by our legal team',
    duration: '1:24', views: '8.7K', likes: 2310, comments: 145, timeAgo: '7h ago',
  },
]

export const exploreTopics = [
  { id: 'all',         label: 'All',         emoji: '✨' },
  { id: 'voting',      label: 'Voting',      emoji: '🗳️', category: 'democracy' },
  { id: 'environment', label: 'Environment', emoji: '🌿', category: 'environment' },
  { id: 'education',   label: 'Education',   emoji: '📚', category: 'community' },
  { id: 'housing',     label: 'Housing',     emoji: '🏠', category: 'justice' },
  { id: 'health',      label: 'Health',      emoji: '💊', category: 'economy' },
  { id: 'justice',     label: 'Justice',     emoji: '⚖️', category: 'justice' },
]

export const exploreGrid = [
  { seed: 'civvy-x-rally',    featured: true },
  { seed: 'civvy-x-letters' },
  { seed: 'civvy-x-class' },
  { seed: 'civvy-x-trees' },
  { seed: 'civvy-x-council' },
  { seed: 'civvy-x-housing',  featured: true },
  { seed: 'civvy-x-clinic' },
  { seed: 'civvy-x-market' },
  { seed: 'civvy-x-meeting' },
].map((g) => ({ ...g, src: img(g.seed, g.featured ? 800 : 400) }))

export const notifications = [
  { id: 'n1', type: 'like',       icon: 'heart',     user: 'maya',    text: 'maya.organizes and 23 others liked your post', time: '2m',  isNew: true },
  { id: 'n2', type: 'follow',     icon: 'userPlus',  user: 'habitat', text: 'habitat.builds started following you',         time: '15m', isNew: true,  isAmbassador: true },
  { id: 'n3', type: 'comment',    icon: 'comment',   user: 'devi',    text: 'devi.builds commented: "This is exactly what our neighborhood needs!"', time: '1h', isNew: true },
  { id: 'n4', type: 'ambassador', icon: 'check',     user: 'city',    text: 'City of Cedar Falls shared a new initiative in your area', time: '3h', isNew: false, isAmbassador: true },
  { id: 'n5', type: 'campaign',   icon: 'megaphone', user: 'prairie', text: 'Prairie Rights Project is organizing a community town hall near you', time: '5h', isNew: false, isAmbassador: true },
  { id: 'n6', type: 'like',       icon: 'heart',     user: 'river',   text: 'river.solis liked your comment',               time: '8h',  isNew: false },
]

export const topics = [
  { id: 'env',  label: 'Environment', category: 'environment', posts: '24.1K' },
  { id: 'econ', label: 'Local Economy', category: 'economy',   posts: '18.7K' },
  { id: 'just', label: 'Justice',      category: 'justice',    posts: '31.2K' },
  { id: 'demo', label: 'Democracy',    category: 'democracy',  posts: '12.9K' },
]

export const profile = {
  user: 'river',
  bio: 'Watershed volunteer · I plant things and pull people together. Organizing the Cedar Creek restoration.',
  stats: { posts: 148, allies: '12.4K', actions: 96, following: 384 },
  impact: [
    { label: 'Hours organized', value: '1,204', icon: 'handshake' },
    { label: 'Trees in the ground', value: '3,480', icon: 'flag' },
    { label: 'Causes backed', value: '27', icon: 'target' },
  ],
  grid: ['civvy-planting','civvy-creek','civvy-cleanup','civvy-rally','civvy-market','civvy-garden','civvy-river','civvy-volunteers','civvy-park']
    .map((s) => img(s, 400)),
}
