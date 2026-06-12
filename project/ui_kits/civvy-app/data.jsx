/* Civvy app — sample civic content. Exposed on window.CivvyData. */
(function () {
  const img = (seed, s = 800) => `https://picsum.photos/seed/${seed}/${s}/${s}`;

  const users = {
    river:  { name: "River Solis",        handle: "river.solis",   verified: false, kind: "person", loc: "Cedar Falls, IA" },
    oakland:{ name: "Oakland Food Bank",  handle: "oaklandfb",     verified: "org", kind: "org",    loc: "Oakland, CA" },
    maya:   { name: "Maya Okonkwo",       handle: "maya.organizes",verified: true,  kind: "person", loc: "Detroit, MI" },
    city:   { name: "City of Cedar Falls",handle: "cedarfalls.gov",verified: "org", kind: "org",    loc: "Cedar Falls, IA" },
    devi:   { name: "Devi Raman",         handle: "devi.builds",   verified: false, kind: "person", loc: "Austin, TX" },
  };

  const posts = [
    {
      id: "p1", user: "river", category: "community", time: "2h",
      image: img("civvy-planting"),
      likes: 1284, comments: 96,
      action: { type: "match", label: "Match an hour", icon: "handshake",
                stat: "612 / 1,000 hours matched", pct: 61 },
      caption: "We planted 240 native saplings along Cedar Creek this weekend. The city is matching every volunteer hour with a dollar toward the watershed fund.",
      tags: ["#WatershedFund", "#CedarCreek"],
    },
    {
      id: "p2", user: "oakland", category: "economy", time: "5h",
      image: img("civvy-foodbank"),
      likes: 3420, comments: 211,
      action: { type: "pledge", label: "Pledge a meal", icon: "target",
                stat: "$48,210 of $75,000 pledged", pct: 64 },
      caption: "School's out, but hunger isn't. Help us close the summer meal gap for 4,000 kids across the East Bay. Every $2 puts a hot meal on a table.",
      tags: ["#SummerMealGap"],
    },
    {
      id: "p3", user: "maya", category: "justice", time: "8h",
      image: img("civvy-tenants"),
      likes: 8915, comments: 540,
      action: null,
      caption: "Our tenants' union just won a 12-month rent freeze across 14 buildings. We knocked on every door twice. Here's the playbook we used — save it and share it with your block.",
      tags: ["#TenantPower", "#Organizing"],
    },
    {
      id: "p4", user: "city", category: "democracy", time: "1d",
      image: img("civvy-budget"),
      likes: 642, comments: 88,
      action: { type: "vote", label: "Cast your vote", icon: "flag",
                stat: "Voting closes Friday · $2.4M at stake", pct: 38 },
      caption: "Participatory budgeting is live. $2.4M, eleven proposals, one ballot — and it's yours to decide. Parks, transit, or housing? Your vote sets the priority.",
      tags: ["#PeoplesBudget"],
    },
  ];

  const stories = [
    { user: "river", live: true },
    { user: "oakland", live: true },
    { user: "maya", live: false },
    { user: "city", live: true },
    { user: "devi", live: false },
  ];

  const topics = [
    { id: "env",   label: "Environment", category: "environment", posts: "24.1K" },
    { id: "econ",  label: "Local Economy", category: "economy",   posts: "18.7K" },
    { id: "just",  label: "Justice",      category: "justice",     posts: "31.2K" },
    { id: "demo",  label: "Democracy",    category: "democracy",   posts: "12.9K" },
  ];

  const profile = {
    user: "river",
    bio: "Watershed volunteer · I plant things and pull people together. Organizing the Cedar Creek restoration.",
    stats: { posts: 148, allies: "12.4K", actions: 96 },
    impact: [
      { label: "Hours organized", value: "1,204", icon: "handshake" },
      { label: "Trees in the ground", value: "3,480", icon: "flag" },
      { label: "Causes backed", value: "27", icon: "target" },
    ],
    grid: ["civvy-planting","civvy-creek","civvy-cleanup","civvy-rally","civvy-market","civvy-garden","civvy-river","civvy-volunteers","civvy-park"]
      .map((s) => img(s, 400)),
  };

  window.CivvyData = { users, posts, stories, topics, profile, img };
})();
