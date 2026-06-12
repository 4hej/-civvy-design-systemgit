/* Civvy app — Compose screen. Exposed on window.CivvyCompose. */
(function () {
  const { Icon } = window.CivvyIcons;
  const D = window.CivvyData;

  const CATS = [
    { id: "environment", label: "Environment" },
    { id: "economy", label: "Economy" },
    { id: "justice", label: "Justice" },
    { id: "community", label: "Community" },
    { id: "democracy", label: "Democracy" },
  ];

  function ComposeScreen({ topInset, onClose }) {
    const { Button, Badge, Switch } = window.CivvyDesignSystem_c7a08a;
    const [cat, setCat] = React.useState("community");
    const [attach, setAttach] = React.useState(true);
    const [text, setText] = React.useState("");

    return (
      <div style={{ paddingTop: topInset, paddingBottom: 24 }}>
        {/* header */}
        <div style={{
          position: "sticky", top: topInset, zIndex: 10, display: "flex", alignItems: "center",
          justifyContent: "space-between", padding: "10px 14px", background: "var(--surface-page)",
          borderBottom: "1px solid var(--border-subtle)",
        }}>
          <button aria-label="Close" onClick={onClose} style={plain}><Icon name="close" size={24} color="var(--text-strong)" /></button>
          <span style={{ font: "var(--type-h3)", fontSize: 17 }}>New impact post</span>
          <Button size="sm" variant="gradient" pill>Share</Button>
        </div>

        <div style={{ padding: 14, display: "flex", flexDirection: "column", gap: 18 }}>
          {/* photo slot */}
          <div style={{
            aspectRatio: "4 / 3", borderRadius: "var(--radius-lg)", border: "2px dashed var(--border-default)",
            display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10,
            color: "var(--text-subtle)", background: "var(--surface-card)",
          }}>
            <Icon name="image" size={36} color="var(--slate-400)" />
            <span style={{ font: "var(--type-label)", color: "var(--text-muted)" }}>Add a photo or short video</span>
          </div>

          {/* caption */}
          <textarea value={text} onChange={(e) => setText(e.target.value)}
            placeholder="What changed? What can people do about it?"
            style={{
              width: "100%", minHeight: 92, resize: "none", border: "1px solid var(--border-default)",
              borderRadius: "var(--radius-md)", padding: 12, font: "var(--type-body)", fontSize: 15,
              color: "var(--text-strong)", background: "var(--surface-card)", boxSizing: "border-box",
            }} />

          {/* category */}
          <div>
            <div className="civvy-eyebrow" style={{ marginBottom: 10 }}>Impact area</div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {CATS.map((c) => (
                <button key={c.id} onClick={() => setCat(c.id)} style={plain}>
                  <Badge variant={cat === c.id ? "solid" : "outline"} category={cat === c.id ? c.id : undefined}>{c.label}</Badge>
                </button>
              ))}
            </div>
          </div>

          {/* attach civic action */}
          <div style={{ borderTop: "1px solid var(--border-subtle)", paddingTop: 16, display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <div style={{ font: "var(--type-label)", color: "var(--text-strong)" }}>Attach a civic action</div>
                <div style={{ font: "var(--type-body-sm)", fontSize: 13, color: "var(--text-subtle)", marginTop: 2 }}>
                  Let people do something, not just like it.
                </div>
              </div>
              <Switch checked={attach} onChange={(e) => setAttach(e.target.checked)} />
            </div>
            {attach && (
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {[["target", "Pledge"], ["handshake", "Match hours"], ["flag", "Vote"]].map(([ic, lb], i) => (
                  <div key={lb} style={{
                    display: "flex", alignItems: "center", gap: 7, padding: "8px 12px",
                    borderRadius: "var(--radius-md)", border: "1px solid " + (i === 0 ? "var(--border-brand)" : "var(--border-default)"),
                    background: i === 0 ? "var(--brand-soft)" : "var(--surface-card)",
                    font: "var(--type-label)", color: i === 0 ? "var(--brand-strong)" : "var(--text-muted)",
                  }}>
                    <Icon name={ic} size={16} color="currentColor" /> {lb}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  const plain = { appearance: "none", border: "none", background: "transparent", cursor: "pointer", padding: 0, display: "inline-flex" };
  window.CivvyCompose = { ComposeScreen };
})();
