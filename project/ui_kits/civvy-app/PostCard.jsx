/* Civvy app — PostCard (feed unit). Exposed on window.CivvyPostCard. */
(function () {
  const { Icon } = window.CivvyIcons;
  const D = window.CivvyData;

  const CAT_LABEL = {
    environment: "Environment", economy: "Economy", justice: "Justice",
    community: "Community", democracy: "Democracy",
  };

  function fmt(n) { return n >= 1000 ? (n / 1000).toFixed(n >= 10000 ? 0 : 1) + "K" : "" + n; }

  function ActionBlock({ action, onAct, acted }) {
    return (
      <div style={{
        margin: "12px 14px 0", padding: 14, borderRadius: "var(--radius-md)",
        background: "var(--surface-sunken)", border: "1px solid var(--border-subtle)",
      }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
          <div style={{ font: "var(--type-mono)", fontSize: 12, color: "var(--text-muted)" }}>{action.stat}</div>
        </div>
        <div style={{ height: 7, borderRadius: 99, background: "var(--neutral-200)", marginTop: 10, overflow: "hidden" }}>
          <div style={{ width: action.pct + "%", height: "100%", borderRadius: 99, background: "var(--grad-civic)" }} />
        </div>
        <div style={{ marginTop: 12 }}>
          <Btn action={action} onAct={onAct} acted={acted} />
        </div>
      </div>
    );
  }

  function Btn({ action, onAct, acted }) {
    const { Button } = window.CivvyDesignSystem_c7a08a;
    return (
      <Button variant={acted ? "secondary" : "gradient"} pill fullWidth
              onClick={onAct}
              iconLeft={<Icon name={acted ? "check" : action.icon} size={17} color="currentColor" stroke={2} />}>
        {acted ? "Counted — thank you" : action.label}
      </Button>
    );
  }

  function PostCard({ post }) {
    const { Avatar, Badge } = window.CivvyDesignSystem_c7a08a;
    const u = D.users[post.user];
    const [liked, setLiked] = React.useState(false);
    const [saved, setSaved] = React.useState(false);
    const [acted, setActed] = React.useState(false);
    const likeN = post.likes + (liked ? 1 : 0);

    return (
      <article style={{ background: "var(--surface-card)", borderBottom: "1px solid var(--border-subtle)", paddingBottom: 14 }}>
        {/* header */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "11px 12px" }}>
          <Avatar name={u.name} size="sm" ring="brand" verified={u.verified} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ font: "var(--type-label)", color: "var(--text-strong)" }}>{u.handle}</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 4, font: "var(--type-body-sm)", fontSize: 12, color: "var(--text-subtle)" }}>
              <Icon name="mapPin" size={12} color="var(--text-subtle)" />
              {u.loc}
            </div>
          </div>
          <Badge category={post.category}>{CAT_LABEL[post.category]}</Badge>
          <button aria-label="More" style={plainBtn}><Icon name="more" size={20} color="var(--text-muted)" /></button>
        </div>

        {/* media */}
        <div style={{ position: "relative", aspectRatio: "1 / 1", background: "var(--slate-100)" }}>
          <img src={post.image} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>

        {/* action bar */}
        <div style={{ display: "flex", alignItems: "center", gap: 2, padding: "8px 8px 0" }}>
          <IconBtn label="Like" active={liked} onClick={() => setLiked((v) => !v)}>
            <Icon name="heart" size={26} fill={liked ? "var(--brand)" : "none"} color={liked ? "var(--brand)" : "var(--text-strong)"} />
          </IconBtn>
          <IconBtn label="Comment"><Icon name="comment" size={25} color="var(--text-strong)" /></IconBtn>
          <IconBtn label="Share"><Icon name="share" size={24} color="var(--text-strong)" /></IconBtn>
          <div style={{ flex: 1 }} />
          <IconBtn label="Save" active={saved} onClick={() => setSaved((v) => !v)}>
            <Icon name="bookmark" size={25} fill={saved ? "var(--text-strong)" : "none"} color="var(--text-strong)" />
          </IconBtn>
        </div>

        {/* civic action */}
        {post.action && <ActionBlock action={post.action} onAct={() => setActed(true)} acted={acted} />}

        {/* likes + caption */}
        <div style={{ padding: "10px 14px 0" }}>
          <div style={{ font: "var(--type-label)", color: "var(--text-strong)" }}>{fmt(likeN)} resonated</div>
          <p style={{ font: "var(--type-body)", fontSize: 14, color: "var(--text-body)", marginTop: 6, textWrap: "pretty" }}>
            <span style={{ fontWeight: 600, color: "var(--text-strong)" }}>{u.handle}</span>{" "}{post.caption}
          </p>
          <div style={{ display: "flex", gap: 8, marginTop: 6, flexWrap: "wrap" }}>
            {post.tags.map((t) => <span key={t} style={{ font: "var(--type-label)", color: "var(--text-link)" }}>{t}</span>)}
          </div>
          <div style={{ font: "var(--type-body-sm)", fontSize: 13, color: "var(--text-subtle)", marginTop: 8 }}>
            View all {post.comments} comments · {post.time}
          </div>
        </div>
      </article>
    );
  }

  function IconBtn({ label, active, onClick, children }) {
    return (
      <button aria-label={label} onClick={onClick} style={{
        ...plainBtn, width: 42, height: 42, borderRadius: 10,
      }}>{children}</button>
    );
  }
  const plainBtn = {
    appearance: "none", border: "none", background: "transparent", cursor: "pointer",
    display: "inline-flex", alignItems: "center", justifyContent: "center", padding: 0,
  };

  window.CivvyPostCard = { PostCard };
})();
