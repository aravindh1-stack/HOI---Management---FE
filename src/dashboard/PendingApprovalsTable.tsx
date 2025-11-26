import '../App.css'

function PendingApprovalsTable() {
  return (
    <section className="dashboard-section glass-dashboard-card">
      <header className="dashboard-section-header">
        <h2 className="dashboard-section-title">Pending Approvals</h2>
      </header>

      <div className="dashboard-list">
        <div className="dashboard-list-item">
          <div className="dashboard-item-text">
            <div className="dashboard-item-title">Funding Allocation</div>
            <div className="dashboard-item-subtitle">Yemen Relief</div>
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
            <div className="dashboard-item-title">Volunteer Onboarding</div>
            <div className="dashboard-item-subtitle">Ukraine</div>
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
            <div className="dashboard-item-title">Infrastructure Upgrade</div>
            <div className="dashboard-item-subtitle">North Campus</div>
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

export default PendingApprovalsTable
