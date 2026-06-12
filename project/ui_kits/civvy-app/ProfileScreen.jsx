/* Civvy app — Profile screen. Exposed on window.CivvyProfile. */
(function () {
  const { Icon } = window.CivvyIcons;
  const D = window.CivvyData;

  function ProfileScreen({ topInset }) {
    const { Avatar, Button, Badge, Tabs } = window.CivvyDesignSystem_c7a08a;
    const p = D.profile;
    const u = D.users[p.user];
    const [tab, setTab] = React.useState("grid");
    return (
      <div style={{ paddingTop: topInset, paddingBottom: 20 }}>
        {/* header */}
        <div style={{ padding: "16px 16px 0" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <Avatar name={u.name} size="xl" ring="brand" verified={u.verified} />
            <div style={{ flex: 1, display: "flex", justifyContent: "space-around" }}>
              {[[p.stats.posts, "Posts"], [p.stats.allies, "Allies"], [p.stats.actions, "Actions"]].map(([n, l]) => (
                <div key={l} style={{ textAlign: "center" }}>
                  <div style={{ font: "var(--weight-bold) 20px/1 var(--font-display)", color: "var(--text-strong)" }}>{n}</div>
                  <div style={{ font: "var(--type-body-sm)", fontSize: 12, color: "var(--text-muted)", marginTop: 4 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ marginTop: 14 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ font: "var(--type-h3)", fontSize: 18, color: "var(--text-strong)" }}>{u.name}</span>
              <Badge variant="neutral" dot>Watershed lead</Badge>
            </div>
            <p style={{ font: "var(--type-body)", fontSize: 14, color: "var(--text-body)", marginTop: 6, textWrap: "pretty" }}>{p.bio}</p>
          </div>

          <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
            <Button variant="gradient" pill fullWidth>Ally up</Button>
            <Button variant="secondary" pill fullWidth>Message</Button>
          </div>

          {/* impact ledger */}
          <div style={{ marginTop: 16, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
            {p.impact.map((m) => (
              <div key={m.label} style={{
                padding: 12, borderRadius: "var(--radius-md)", background: "var(--surface-sunken)",
                border: "1px solid var(--border-subtle)", textAlign: "center",
              }}>
                <Icon name={m.icon} size={18} color="var(--brand)" style={{ margin: "0 auto" }} />
                <div style={{ font: "var(--weight-semibold) 17px/1 var(--font-mono)", color: "var(--text-strong)", marginTop: 8 }}>{m.value}</div>
                <div style={{ font: "var(--type-body-sm)", fontSize: 11, color: "var(--text-subtle)", marginTop: 4, lineHeight: 1.3 }}>{m.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* tabs + grid */}
        <div style={{ marginTop: 18, padding: "0 16px" }}>
          <Tabs variant="segmented" value={tab} onChange={setTab} items={[
            { id: "grid", label: "Posts" },
            { id: "actions", label: "Actions" },
            { id: "saved", label: "Saved" },
          ]} />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 2, marginTop: 12 }}>
          {p.grid.map((src, i) => (
            <div key={i} style={{ position: "relative", aspectRatio: "1 / 1", background: "var(--slate-100)" }}>
              <img src={src} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  window.CivvyProfile = { ProfileScreen };
})();
