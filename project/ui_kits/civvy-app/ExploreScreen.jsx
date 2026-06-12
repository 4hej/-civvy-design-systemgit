/* Civvy app — Explore screen. Exposed on window.CivvyExplore. */
(function () {
  const { Icon } = window.CivvyIcons;
  const D = window.CivvyData;

  function ExploreScreen({ topInset }) {
    const { Input, Badge } = window.CivvyDesignSystem_c7a08a;
    const grid = D.profile.grid.concat(D.profile.grid).slice(0, 9);
    return (
      <div style={{ paddingTop: topInset }}>
        <div style={{ padding: "12px 14px", position: "sticky", top: topInset, zIndex: 10, background: "var(--surface-page)" }}>
          <Input placeholder="Search issues, people, places" iconLeft={<Icon name="search" size={17} color="var(--text-subtle)" />} />
        </div>

        <div style={{ padding: "2px 14px 8px" }}>
          <div className="civvy-eyebrow" style={{ marginBottom: 10 }}>Browse by impact</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {D.topics.map((t) => (
              <div key={t.id} style={{
                position: "relative", borderRadius: "var(--radius-md)", overflow: "hidden",
                height: 76, border: "1px solid var(--border-subtle)", background: "var(--surface-card)",
                display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 14px",
              }}>
                <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 5, background: `var(--cat-${t.category})` }} />
                <span style={{ font: "var(--type-h3)", fontSize: 17, color: "var(--text-strong)" }}>{t.label}</span>
                <span style={{ font: "var(--type-mono)", fontSize: 11, color: "var(--text-subtle)", marginTop: 3 }}>{t.posts} posts</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ padding: "10px 14px 6px", display: "flex", gap: 8, overflowX: "auto" }}>
          {["Trending", "Near me", "This week", "Verified orgs"].map((c, i) => (
            <Badge key={c} variant={i === 0 ? "solid" : "outline"} category={i === 0 ? "community" : undefined}>{c}</Badge>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 2, padding: "4px 0 0" }}>
          {grid.map((src, i) => (
            <div key={i} style={{ position: "relative", aspectRatio: "1 / 1", background: "var(--slate-100)" }}>
              <img src={src} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  window.CivvyExplore = { ExploreScreen };
})();
