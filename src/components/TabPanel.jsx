export function TabPanel({ tab }) {
  return (
    <article className="tab-panel" r>
      <div className="panel-text">
        <p className="panel-kicker">Tab {tab.accent}</p>
        <h2>{tab.title}</h2>
        <p className="panel-description">{tab.description}</p>

        <ul className="feature-list">
          {tab.bullets.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>

      <aside className="highlight-card">
        <p className="highlight-label">Highlight</p>
        <h3>{tab.highlight}</h3>
        <p>
          This section is fully controlled by React state, making it easy to expand into a larger content hub.
        </p>
      </aside>
    </article>
  )
}
