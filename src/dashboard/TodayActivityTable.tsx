import '../App.css'

function TodayActivityTable() {
  return (
    <section className="dashboard-section glass-dashboard-card">
      <header className="dashboard-section-header">
        <h2 className="dashboard-section-title">Today's Activity</h2>
      </header>

      <div className="dashboard-list">
        <div className="dashboard-list-item">
          <div className="dashboard-item-text">
            <div className="dashboard-item-title">Supply Drop Request</div>
            <div className="dashboard-item-subtitle">Roghiniya Camp</div>
          </div>
          <div className="dashboard-item-actions">
            <button type="button" className="dashboard-btn dashboard-btn-view">
              View
            </button>
            <button type="button" className="dashboard-btn dashboard-btn-approve">
              Approve
            </button>
          </div>
        </div>

        <div className="dashboard-list-item">
          <div className="dashboard-item-text">
            <div className="dashboard-item-title">Medical Team Deployment</div>
            <div className="dashboard-item-subtitle">Haiti</div>
          </div>
          <div className="dashboard-item-actions">
            <button type="button" className="dashboard-btn dashboard-btn-view">
              View
            </button>
            <button type="button" className="dashboard-btn dashboard-btn-approve">
              Approve
            </button>
          </div>
        </div>

        <div className="dashboard-list-item">
          <div className="dashboard-item-text">
            <div className="dashboard-item-title">Infrastructure Assessment</div>
            <div className="dashboard-item-subtitle">Beirut</div>
          </div>
          <div className="dashboard-item-actions">
            <button type="button" className="dashboard-btn dashboard-btn-view">
              View
            </button>
            <button type="button" className="dashboard-btn dashboard-btn-approve">
              Approve
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default TodayActivityTable
