/* Civvy app — Feed screen. Exposed on window.CivvyFeed. */
(function () {
  const D = window.CivvyData;
  const { PostCard } = window.CivvyPostCard;

  function StoryRail() {
    const { Avatar } = window.CivvyDesignSystem_c7a08a;
    return (
      <div style={{
        display: "flex", gap: 16, padding: "12px 14px", overflowX: "auto",
        borderBottom: "1px solid var(--border-subtle)", background: "var(--surface-card)",
      }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, flex: "none" }}>
          <div style={{ position: "relative" }}>
            <Avatar name="River Solis" size="lg" ring="quiet" />
            <span style={{
              position: "absolute", right: -2, bottom: -2, width: 22, height: 22, borderRadius: "50%",
              background: "var(--brand)", color: "#fff", display: "flex", alignItems: "center",
              justifyContent: "center", border: "2px solid var(--surface-card)", fontSize: 16, lineHeight: 1,
            }}>+</span>
          </div>
          <span style={{ font: "var(--type-body-sm)", fontSize: 12, color: "var(--text-muted)" }}>Your post</span>
        </div>
        {D.stories.map((s) => {
          const u = D.users[s.user];
          return (
            <div key={s.user} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, flex: "none", width: 64 }}>
              <Avatar name={u.name} size="lg" ring={s.live ? "brand" : "quiet"} verified={u.verified} />
              <span style={{ font: "var(--type-body-sm)", fontSize: 12, color: "var(--text-muted)", maxWidth: 64, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {u.name.split(" ")[0]}
              </span>
            </div>
          );
        })}
      </div>
    );
  }

  function FeedScreen() {
    const { Tabs } = window.CivvyDesignSystem_c7a08a;
    const [feed, setFeed] = React.useState("foryou");
    return (
      <div>
        <div style={{ background: "var(--surface-card)", padding: "8px 14px 0", borderBottom: "1px solid var(--border-subtle)" }}>
          <Tabs variant="underline" value={feed} onChange={setFeed} items={[
            { id: "foryou", label: "For You" },
            { id: "following", label: "Following" },
            { id: "local", label: "Local" },
          ]} />
        </div>
        <StoryRail />
        {D.posts.map((p) => <PostCard key={p.id} post={p} />)}
        <div style={{ textAlign: "center", padding: "22px 0 28px", font: "var(--type-body-sm)", color: "var(--text-subtle)" }}>
          You're all caught up · scroll with purpose
        </div>
      </div>
    );
  }

  window.CivvyFeed = { FeedScreen };
})();
