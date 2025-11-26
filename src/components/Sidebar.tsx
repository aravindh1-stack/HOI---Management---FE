import '../App.css'

export type SidebarProps = {
  onLogout: () => void
}

function Sidebar({ onLogout }: SidebarProps) {
  return (
    <aside className="dashboard-sidebar">
      <div className="dashboard-sidebar-header">
        <span className="dashboard-sidebar-title">HOI Management</span>
      </div>
      <nav className="dashboard-sidebar-nav">
        <button type="button" className="dashboard-sidebar-link">
          Overview
        </button>
        <button type="button" className="dashboard-sidebar-link">
          Reports
        </button>
        <button type="button" className="dashboard-sidebar-link">
          Settings
        </button>
      </nav>
      <div className="dashboard-sidebar-footer">
        <button type="button" className="dashboard-sidebar-logout" onClick={onLogout}>
          Logout
        </button>
      </div>
    </aside>
  )
}

export default Sidebar
