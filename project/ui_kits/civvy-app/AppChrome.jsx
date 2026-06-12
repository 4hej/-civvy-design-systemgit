/* Civvy app — TopBar + TabBar chrome. Exposed on window.CivvyChrome. */
(function () {
  const { Icon } = window.CivvyIcons;
  const DS = () => window.CivvyDesignSystem_c7a08a;

  const STATUS_INSET = 56; // clears the iOS status bar
  const TABBAR_H = 64;

  function TopBar({ onBell, unread = 3 }) {
    return (
      <div style={{
        position: "sticky", top: 0, zIndex: 30,
        paddingTop: STATUS_INSET, background: "var(--glass-bg)",
        backdropFilter: "var(--blur-md)", WebkitBackdropFilter: "var(--blur-md)",
        borderBottom: "1px solid var(--glass-border)",
      }}>
        <div style={{
          height: 50, display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "0 16px",
        }}>
          <span className="civvy-gradient-text" style={{
            font: "var(--weight-extra) 27px/1 var(--font-display)", letterSpacing: "-0.02em",
          }}>Civvy</span>
          <div style={{ display: "flex", gap: 4 }}>
            <button aria-label="Activity" onClick={onBell} style={iconBtn}>
              <span style={{ position: "relative", display: "inline-flex" }}>
                <Icon name="bell" size={23} color="var(--text-strong)" />
                {unread > 0 && <span style={dot} />}
              </span>
            </button>
            <button aria-label="Messages" style={iconBtn}>
              <Icon name="send" size={22} color="var(--text-strong)" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  function TabBar({ active, onChange }) {
    const tabs = [
      { id: "feed", icon: "home" },
      { id: "explore", icon: "search" },
      { id: "compose", icon: "plus", center: true },
      { id: "action", icon: "megaphone" },
      { id: "profile", icon: "user" },
    ];
    return (
      <div style={{
        position: "sticky", bottom: 0, zIndex: 30,
        height: TABBAR_H, paddingBottom: 10,
        display: "flex", alignItems: "center", justifyContent: "space-around",
        background: "var(--glass-bg)", backdropFilter: "var(--blur-md)",
        WebkitBackdropFilter: "var(--blur-md)", borderTop: "1px solid var(--glass-border)",
      }}>
        {tabs.map((t) => {
          if (t.center) {
            return (
              <button key={t.id} aria-label="Compose" onClick={() => onChange(t.id)} style={{
                ...iconBtn, width: 46, height: 34, borderRadius: "var(--radius-md)",
                background: "var(--grad-civic)", boxShadow: "var(--shadow-brand)",
              }}>
                <Icon name="plus" size={22} color="#fff" stroke={2.25} />
              </button>
            );
          }
          const on = active === t.id;
          return (
            <button key={t.id} aria-label={t.id} onClick={() => onChange(t.id)} style={iconBtn}>
              <Icon name={t.icon} size={26} stroke={on ? 2.1 : 1.75}
                    fill={on ? "var(--text-strong)" : "none"}
                    color={on ? "var(--text-strong)" : "var(--text-subtle)"} />
            </button>
          );
        })}
      </div>
    );
  }

  const iconBtn = {
    appearance: "none", border: "none", background: "transparent", cursor: "pointer",
    width: 40, height: 40, display: "inline-flex", alignItems: "center", justifyContent: "center",
    padding: 0,
  };
  const dot = {
    position: "absolute", top: -1, right: -1, width: 9, height: 9, borderRadius: "50%",
    background: "var(--brand)", border: "2px solid var(--surface-page)",
  };

  window.CivvyChrome = { TopBar, TabBar, STATUS_INSET, TABBAR_H };
})();
