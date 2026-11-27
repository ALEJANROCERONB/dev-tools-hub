import './Sidebar.css'

export default function Sidebar({ tools, active, onSelect }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <span className="brand-icon">⚡</span>
        <span className="brand-name">DevTools Hub</span>
      </div>
      <nav className="sidebar-nav">
        {tools.map(tool => (
          <button
            key={tool.id}
            className={`nav-item ${active === tool.id ? 'active' : ''}`}
            onClick={() => onSelect(tool.id)}
          >
            <span className="nav-icon">{tool.icon}</span>
            <span className="nav-label">{tool.label}</span>
          </button>
        ))}
      </nav>
      <div className="sidebar-footer">
        <span>Built with React + Vite</span>
      </div>
    </aside>
  )
}
