const metrics = [
  ["Active Users", "18,420", "+12.8%"],
  ["Calls Today", "7,932", "+8.1%"],
  ["Open Reports", "46", "-3.4%"],
  ["MRR", "$42.6k", "+16.2%"]
] as const;

const reports = [
  ["Audio harassment during IELTS room", "High", "Reviewing"],
  ["Spam account sending repeated messages", "Medium", "Open"],
  ["Fake profile photo report", "Low", "Open"],
  ["Blocked user attempted rematch", "High", "Resolved"]
] as const;

const rooms = [
  ["IELTS Speaking", "128 live", "Healthy"],
  ["Interview Room", "94 live", "Healthy"],
  ["Technology Talk", "51 live", "Watch"],
  ["Travel Stories", "63 live", "Healthy"]
] as const;

export default function AdminDashboard() {
  return (
    <main className="shell">
      <aside className="sidebar">
        <div className="brand">SpeakWorld</div>
        <nav className="nav" aria-label="Admin navigation">
          {["Overview", "Users", "Reports", "Subscriptions", "Rooms", "Analytics"].map((item, index) => (
            <button key={item} className={index === 0 ? "active" : ""}>{item}</button>
          ))}
        </nav>
      </aside>

      <section className="main">
        <div className="topbar">
          <div>
            <h1 className="title">Admin Overview</h1>
            <p className="subtitle">Moderation, subscriptions, room health, and learner activity.</p>
          </div>
          <span className="pill success">Production ready</span>
        </div>

        <div className="grid">
          {metrics.map(([label, value, change]) => (
            <div className="panel" key={label}>
              <div className="metric">{label}</div>
              <div className="value">{value}</div>
              <div className="pill success">{change}</div>
            </div>
          ))}
        </div>

        <div className="section">
          <div className="panel">
            <h2>Safety Queue</h2>
            {reports.map(([title, priority, status]) => (
              <div className="row" key={title}>
                <strong>{title}</strong>
                <span className={priority === "High" ? "pill danger" : "pill"}>{priority}</span>
                <span className="metric">{status}</span>
              </div>
            ))}
          </div>

          <div className="panel">
            <h2>Room Health</h2>
            {rooms.map(([name, live, status]) => (
              <div className="row" key={name} style={{ gridTemplateColumns: "1fr 90px 80px" }}>
                <strong>{name}</strong>
                <span className="metric">{live}</span>
                <span className={status === "Watch" ? "pill danger" : "pill success"}>{status}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

