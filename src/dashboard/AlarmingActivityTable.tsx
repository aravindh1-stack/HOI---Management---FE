import '../App.css'

function AlarmingActivityTable() {
  return (
    <section className="dashboard-section glass-dashboard-card alarming-card">
      <header className="dashboard-section-header">
        <h2 className="dashboard-section-title">Alarming Attentions</h2>
      </header>

      <div className="dashboard-list">
        <div className="dashboard-list-item dashboard-alert-item">
          <div className="dashboard-item-text">
            <div className="dashboard-item-title">Typhon Warning - Pacific Fleet</div>
            <div className="dashboard-item-subtitle">High impact weather alert affecting routes</div>
          </div>
          <div className="dashboard-item-actions">
            <button type="button" className="dashboard-btn dashboard-btn-alert">
              Dispatch Alert
            </button>
          </div>
        </div>

        <div className="dashboard-list-item dashboard-alert-item">
          <div className="dashboard-item-text">
            <div className="dashboard-item-title">Critical Resource Shortage</div>
            <div className="dashboard-item-subtitle">Medical supplies below threshold in Region 4</div>
          </div>
          <div className="dashboard-item-actions">
            <button type="button" className="dashboard-btn dashboard-btn-alert-secondary">
              Review
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AlarmingActivityTable
