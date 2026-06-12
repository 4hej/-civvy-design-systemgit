/* Civvy app — Take Action hub. Exposed on window.CivvyAction. */
(function () {
  const { Icon } = window.CivvyIcons;
  const D = window.CivvyData;
  const CAT_LABEL = { environment: "Environment", economy: "Economy", justice: "Justice", community: "Community", democracy: "Democracy" };

  function ActionRow({ post }) {
    const { Avatar, Badge, Button } = window.CivvyDesignSystem_c7a08a;
    const u = D.users[post.user];
    const [acted, setActed] = React.useState(false);
    return (
      <div style={{ padding: 14, borderBottom: "1px solid var(--border-subtle)", background: "var(--surface-card)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
          <Avatar name={u.name} size="sm" verified={u.verified} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ font: "var(--type-label)", color: "var(--text-strong)" }}>{u.handle}</div>
            <div style={{ font: "var(--type-body-sm)", fontSize: 12, color: "var(--text-subtle)" }}>{u.loc}</div>
          </div>
          <Badge category={post.category}>{CAT_LABEL[post.category]}</Badge>
        </div>
        <p style={{ font: "var(--type-body)", fontSize: 14, color: "var(--text-body)", textWrap: "pretty" }}>{post.caption}</p>
        <div style={{ font: "var(--type-mono)", fontSize: 12, color: "var(--text-muted)", marginTop: 12 }}>{post.action.stat}</div>
        <div style={{ height: 7, borderRadius: 99, background: "var(--neutral-200)", marginTop: 8, overflow: "hidden" }}>
          <div style={{ width: post.action.pct + "%", height: "100%", borderRadius: 99, background: "var(--grad-civic)" }} />
        </div>
        <div style={{ marginTop: 12 }}>
          <Button variant={acted ? "secondary" : "gradient"} pill fullWidth onClick={() => setActed(true)}
            iconLeft={<Icon name={acted ? "check" : post.action.icon} size={17} color="currentColor" stroke={2} />}>
            {acted ? "Counted — thank you" : post.action.label}
          </Button>
        </div>
      </div>
    );
  }

  function ActionScreen({ topInset }) {
    const actionable = D.posts.filter((p) => p.action);
    return (
      <div style={{ paddingTop: topInset, paddingBottom: 20 }}>
        <div style={{ padding: "16px 14px 12px", background: "var(--surface-page)" }}>
          <h1 style={{ font: "var(--type-h1)", fontSize: 30, color: "var(--text-strong)", letterSpacing: "-0.02em" }}>Take action</h1>
          <p style={{ font: "var(--type-body)", fontSize: 14, color: "var(--text-muted)", marginTop: 6 }}>
            Live near you. Every tap is counted, matched, or cast.
          </p>
          <div style={{ display: "flex", gap: 16, marginTop: 14 }}>
            {[["3", "Acting now"], ["$48K", "You've moved"], ["96", "Allies acting"]].map(([n, l]) => (
              <div key={l}>
                <div style={{ font: "var(--weight-semibold) 22px/1 var(--font-mono)", color: "var(--text-strong)" }}>{n}</div>
                <div className="civvy-eyebrow" style={{ marginTop: 5 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
        {actionable.map((p) => <ActionRow key={p.id} post={p} />)}
      </div>
    );
  }

  window.CivvyAction = { ActionScreen };
})();
