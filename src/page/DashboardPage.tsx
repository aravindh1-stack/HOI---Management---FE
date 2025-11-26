import { useState, useRef, useEffect } from 'react'
import '../App.css'

type DashboardPageProps = {
  onLogout: () => void
}

type ChatMessage = {
  from: 'user' | 'bot'
  text: string
}

function DashboardPage({ onLogout }: DashboardPageProps) {

  const [input, setInput] = useState('')
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [isSending, setIsSending] = useState(false)
  const [isTyping, setIsTyping] = useState(false)

  const [isChatOpen, setIsChatOpen] = useState(false)
  const [isChatMaximized, setIsChatMaximized] = useState(false)
  const [isActionModalOpen, setIsActionModalOpen] = useState(false)
  const [actionTitle, setActionTitle] = useState('')
  const [actionDescription, setActionDescription] = useState('')
  const [actionPrimaryLabel, setActionPrimaryLabel] = useState('Confirm')
  const [activeSection, setActiveSection] = useState<
    'overview' | 'activity' | 'approvals' | 'alerts' | 'reports' | 'actiontables' | 'settings'
  >('overview')

  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Call n8n webhook through live n8n cloud webhook URL
  const n8nWebhookURL = 'https://aravindh-stack.app.n8n.cloud/webhook/chatbot'

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }, [messages])

  const handleSend = async () => {
    const trimmed = input.trim()
    if (!trimmed || isSending) return

    const userMessage: ChatMessage = { from: 'user', text: trimmed }
    setMessages((prev) => [...prev, userMessage])
    setInput('')
    setIsSending(true)
    setIsTyping(true)

    try {
      const res = await fetch(n8nWebhookURL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: trimmed,
          userType: 'management',
          context: 'web',
          source: 'dashboard',
        }),
      })

      let replyText = 'No reply received. (Empty response from server)'
      const rawText = await res.text()

      if (!res.ok) {
        try {
          const err = JSON.parse(rawText)
          if (err && typeof err === 'object' && (err as any).message) {
            replyText = (err as any).message as string
          } else {
            replyText = rawText || `HTTP Error: ${res.status}`
          }
        } catch {
          replyText = rawText || `HTTP Error: ${res.status}`
        }

        setIsTyping(false)
        setMessages((prev) => [...prev, { from: 'bot', text: replyText }])
        return
      }

      if (rawText) {
        try {
          const data = JSON.parse(rawText)

          // Handle multiple possible n8n response shapes
          if (data && typeof data === 'object' && !Array.isArray(data) && (data as any).output) {
            replyText = (data as any).output as string
          } else if (Array.isArray(data) && (data[0] as any)?.output) {
            replyText = (data[0] as any).output as string
          } else if (data && typeof data === 'object' && !Array.isArray(data) && (data as any).reply) {
            replyText = (data as any).reply as string
          } else {
            replyText = typeof data === 'string' ? (data as string) : JSON.stringify(data)
          }
        } catch (_parseError) {
          // plain text body – show it directly
          replyText = rawText
        }
      }

      setIsTyping(false)
      setMessages((prev) => [...prev, { from: 'bot', text: replyText }])
    } catch (error) {
      console.error('Chatbot connection failed:', error)
      setIsTyping(false)
      setMessages((prev) => [
        ...prev,
        {
          from: 'bot',
          text: "I'm having trouble reaching the server right now. Please check your connection or try again in a moment.",
        },
      ])
    } finally {
      setIsSending(false)
    }
  }

  const handleKeyDown: React.KeyboardEventHandler<HTMLInputElement> = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      handleSend()
    }
  }

  const openActionModal = (title: string, description: string, primaryLabel: string) => {
    setActionTitle(title)
    setActionDescription(description)
    setActionPrimaryLabel(primaryLabel)
    setIsActionModalOpen(true)
  }

  const closeActionModal = () => {
    setIsActionModalOpen(false)
  }

  const renderOverview = () => (
    <section className="dashboard-grid">
      <div className="dashboard-card dashboard-card-wide">
        <div className="welcome-bar">
          <div>
            <p className="welcome-label">Welcome back</p>
            <h2 className="welcome-title">Mr. Aravindh</h2>
            <p className="welcome-subtitle">Role: Management</p>
            <p className="welcome-subtitle">
              Review today&apos;s key activities, pending approvals and critical alerts in one place.
            </p>
          </div>
        </div>
      </div>

      {/* TODAY'S ACTIVITY CARD */}
      <div className="dashboard-card">
        <h2 className="dashboard-card-title">TODAY&apos;S ACTIVITY (8)</h2>
        <div className="dashboard-card-body">
          <div className="dashboard-row">
            <span>Supply Drop Request - Roghiniya Camp</span>
            <div className="dashboard-row-actions">
              <button
                className="btn-view"
                type="button"
                onClick={() => setActiveSection('activity')}
              >
                VIEW
              </button>
              <button
                className="btn-approve"
                type="button"
                onClick={() =>
                  openActionModal(
                    'Supply Drop Request - Roghiniya Camp',
                    'Urgent relief materials requested for displaced families in the Rohingya camp.',
                    'Approve'
                  )
                }
              >
                APPROVE
              </button>
            </div>
          </div>
          <div className="dashboard-row">
            <span>Medical Team Deployment - Haiti</span>
            <div className="dashboard-row-actions">
              <button
                className="btn-view"
                type="button"
                onClick={() => setActiveSection('activity')}
              >
                VIEW
              </button>
              <button
                className="btn-approve"
                type="button"
                onClick={() =>
                  openActionModal(
                    'Medical Team Deployment - Haiti',
                    'Specialist doctors and nurses mobilized to support field operations in Haiti.',
                    'Approve'
                  )
                }
              >
                APPROVE
              </button>
            </div>
          </div>
          <div className="dashboard-row">
            <span>Infrastructure Assessment - Beirut</span>
            <div className="dashboard-row-actions">
              <button
                className="btn-view"
                type="button"
                onClick={() => setActiveSection('activity')}
              >
                VIEW
              </button>
              <button
                className="btn-approve"
                type="button"
                onClick={() =>
                  openActionModal(
                    'Infrastructure Assessment - Beirut',
                    'Engineering team assessing structural safety of key college buildings.',
                    'Approve'
                  )
                }
              >
                APPROVE
              </button>
            </div>
          </div>
          <div className="dashboard-row">
            <span>Student Welfare Review - Main Block</span>
            <div className="dashboard-row-actions">
              <button
                className="btn-view"
                type="button"
                onClick={() => setActiveSection('activity')}
              >
                VIEW
              </button>
              <button
                className="btn-approve"
                type="button"
                onClick={() =>
                  openActionModal(
                    'Student Welfare Review - Main Block',
                    'Meeting with student welfare officers to review grievance and support status.',
                    'Approve'
                  )
                }
              >
                APPROVE
              </button>
            </div>
          </div>
          <div className="dashboard-row">
            <span>Hostel Facility Inspection - Boys Hostel</span>
            <div className="dashboard-row-actions">
              <button
                className="btn-view"
                type="button"
                onClick={() => setActiveSection('activity')}
              >
                VIEW
              </button>
              <button
                className="btn-approve"
                type="button"
                onClick={() =>
                  openActionModal(
                    'Hostel Facility Inspection - Boys Hostel',
                    'Routine inspection of hostel rooms, safety equipment and hygiene conditions.',
                    'Approve'
                  )
                }
              >
                APPROVE
              </button>
            </div>
          </div>
          <div className="dashboard-row">
            <span>Library Digitization Progress Check</span>
            <div className="dashboard-row-actions">
              <button
                className="btn-view"
                type="button"
                onClick={() => setActiveSection('activity')}
              >
                VIEW
              </button>
              <button
                className="btn-approve"
                type="button"
                onClick={() =>
                  openActionModal(
                    'Library Digitization Progress Check',
                    'Status review of converting physical titles to digital access for students.',
                    'Approve'
                  )
                }
              >
                APPROVE
              </button>
            </div>
          </div>
          <div className="dashboard-row">
            <span>Bus Route Optimization Discussion</span>
            <div className="dashboard-row-actions">
              <button
                className="btn-view"
                type="button"
                onClick={() => setActiveSection('activity')}
              >
                VIEW
              </button>
              <button
                className="btn-approve"
                type="button"
                onClick={() =>
                  openActionModal(
                    'Bus Route Optimization Discussion',
                    'Discussion on revising bus timings and routes to reduce student travel time.',
                    'Approve'
                  )
                }
              >
                APPROVE
              </button>
            </div>
          </div>
          <div className="dashboard-row">
            <span>Alumni Interaction Session - CSE Block</span>
            <div className="dashboard-row-actions">
              <button
                className="btn-view"
                type="button"
                onClick={() => setActiveSection('activity')}
              >
                VIEW
              </button>
              <button
                className="btn-approve"
                type="button"
                onClick={() =>
                  openActionModal(
                    'Alumni Interaction Session - CSE Block',
                    'Guest session by alumni to guide students on careers and higher studies.',
                    'Approve'
                  )
                }
              >
                APPROVE
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* PENDING APPROVALS CARD */}
      <div className="dashboard-card">
        <h2 className="dashboard-card-title">PENDING APPROVALS (7)</h2>
        <div className="dashboard-card-body">
          <div className="dashboard-row">
            <span>Funding Allocation - Yemen Relief</span>
            <div className="dashboard-row-actions">
              <button
                className="btn-view"
                type="button"
                onClick={() => setActiveSection('approvals')}
              >
                VIEW
              </button>
              <button
                className="btn-approve"
                type="button"
                onClick={() =>
                  openActionModal(
                    'Funding Allocation - Yemen Relief',
                    'Budget allocation request for international relief collaboration.',
                    'Approve'
                  )
                }
              >
                APPROVE
              </button>
            </div>
          </div>
          <div className="dashboard-row">
            <span>Volunteer Onboarding - Ukraine</span>
            <div className="dashboard-row-actions">
              <button
                className="btn-view"
                type="button"
                onClick={() => setActiveSection('approvals')}
              >
                VIEW
              </button>
              <button
                className="btn-approve"
                type="button"
                onClick={() =>
                  openActionModal(
                    'Volunteer Onboarding - Ukraine',
                    'Approval needed for student and staff volunteers to join aid program.',
                    'Approve'
                  )
                }
              >
                APPROVE
              </button>
            </div>
          </div>
          <div className="dashboard-row">
            <span>New Course Proposal - AI &amp; ML</span>
            <div className="dashboard-row-actions">
              <button
                className="btn-view"
                type="button"
                onClick={() => setActiveSection('approvals')}
              >
                VIEW
              </button>
              <button
                className="btn-approve"
                type="button"
                onClick={() =>
                  openActionModal(
                    'New Course Proposal - AI & ML',
                    'Academic board proposal for a new specialization in AI & Machine Learning.',
                    'Approve'
                  )
                }
              >
                APPROVE
              </button>
            </div>
          </div>
          <div className="dashboard-row">
            <span>Faculty Recruitment - ECE Department</span>
            <div className="dashboard-row-actions">
              <button
                className="btn-view"
                type="button"
                onClick={() => setActiveSection('approvals')}
              >
                VIEW
              </button>
              <button
                className="btn-approve"
                type="button"
                onClick={() =>
                  openActionModal(
                    'Faculty Recruitment - ECE Department',
                    'Hiring request for additional faculty to support increased intake.',
                    'Approve'
                  )
                }
              >
                APPROVE
              </button>
            </div>
          </div>
          <div className="dashboard-row">
            <span>Budget Request - Laboratory Upgrades</span>
            <div className="dashboard-row-actions">
              <button
                className="btn-view"
                type="button"
                onClick={() => setActiveSection('approvals')}
              >
                VIEW
              </button>
              <button
                className="btn-approve"
                type="button"
                onClick={() =>
                  openActionModal(
                    'Budget Request - Laboratory Upgrades',
                    'Funding proposal to modernize lab equipment and safety systems.',
                    'Approve'
                  )
                }
              >
                APPROVE
              </button>
            </div>
          </div>
          <div className="dashboard-row">
            <span>MoU Review - Partner Institution</span>
            <div className="dashboard-row-actions">
              <button
                className="btn-view"
                type="button"
                onClick={() => setActiveSection('approvals')}
              >
                VIEW
              </button>
              <button
                className="btn-approve"
                type="button"
                onClick={() =>
                  openActionModal(
                    'MoU Review - Partner Institution',
                    'Renewal of academic partnership and exchange program MoU.',
                    'Approve'
                  )
                }
              >
                APPROVE
              </button>
            </div>
          </div>
          <div className="dashboard-row">
            <span>Scholarship List Confirmation</span>
            <div className="dashboard-row-actions">
              <button
                className="btn-view"
                type="button"
                onClick={() => setActiveSection('approvals')}
              >
                VIEW
              </button>
              <button
                className="btn-approve"
                type="button"
                onClick={() =>
                  openActionModal(
                    'Scholarship List Confirmation',
                    'Final approval of shortlisted students for merit and need-based scholarships.',
                    'Approve'
                  )
                }
              >
                APPROVE
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ALARMING ATTENTIONS CARD */}
      <div className="dashboard-card">
        <h2 className="dashboard-card-title">ALARMING ATTENTIONS (9)</h2>
        <div className="dashboard-card-body">
          <div className="dashboard-row">
            <span>Typhon Warning - Pacific Fleet</span>
            <div className="dashboard-row-actions">
              <button
                className="btn-view"
                type="button"
                onClick={() => setActiveSection('alerts')}
              >
                VIEW
              </button>
              <button
                className="btn-dispatch"
                type="button"
                onClick={() =>
                  openActionModal(
                    'Typhon Warning - Pacific Fleet',
                    'Severe weather system tracking near critical supply routes.',
                    'Dispatch Alert'
                  )
                }
              >
                DISPATCH ALERT
              </button>
            </div>
          </div>
          <div className="dashboard-row">
            <span>Power Fluctuation - Main Academic Block</span>
            <div className="dashboard-row-actions">
              <button
                className="btn-view"
                type="button"
                onClick={() => setActiveSection('alerts')}
              >
                VIEW
              </button>
              <button
                className="btn-dispatch"
                type="button"
                onClick={() =>
                  openActionModal(
                    'Power Fluctuation - Main Academic Block',
                    'Irregular power readings reported; labs and classrooms may be affected.',
                    'Dispatch Alert'
                  )
                }
              >
                DISPATCH ALERT
              </button>
            </div>
          </div>
          <div className="dashboard-row">
            <span>Network Downtime - Computer Labs</span>
            <div className="dashboard-row-actions">
              <button
                className="btn-view"
                type="button"
                onClick={() => setActiveSection('alerts')}
              >
                VIEW
              </button>
              <button
                className="btn-dispatch"
                type="button"
                onClick={() =>
                  openActionModal(
                    'Network Downtime - Computer Labs',
                    'Network outage reported across computing labs during session hours.',
                    'Dispatch Alert'
                  )
                }
              >
                DISPATCH ALERT
              </button>
            </div>
          </div>
          <div className="dashboard-row">
            <span>Transport Delay - Bus Route 5</span>
            <div className="dashboard-row-actions">
              <button
                className="btn-view"
                type="button"
                onClick={() => setActiveSection('alerts')}
              >
                VIEW
              </button>
              <button
                className="btn-dispatch"
                type="button"
                onClick={() =>
                  openActionModal(
                    'Transport Delay - Bus Route 5',
                    'Morning bus experiencing delays; students may arrive late to classes.',
                    'Dispatch Alert'
                  )
                }
              >
                DISPATCH ALERT
              </button>
            </div>
          </div>
          <div className="dashboard-row">
            <span>Health Concern - Hostel Block A</span>
            <div className="dashboard-row-actions">
              <button
                className="btn-view"
                type="button"
                onClick={() => setActiveSection('alerts')}
              >
                VIEW
              </button>
              <button
                className="btn-dispatch"
                type="button"
                onClick={() =>
                  openActionModal(
                    'Health Concern - Hostel Block A',
                    'Multiple students reported unwell; needs medical team follow-up.',
                    'Dispatch Alert'
                  )
                }
              >
                DISPATCH ALERT
              </button>
            </div>
          </div>
          <div className="dashboard-row">
            <span>Fire Drill Alert - Administrative Block</span>
            <div className="dashboard-row-actions">
              <button
                className="btn-view"
                type="button"
                onClick={() => setActiveSection('alerts')}
              >
                VIEW
              </button>
              <button
                className="btn-dispatch"
                type="button"
                onClick={() =>
                  openActionModal(
                    'Fire Drill Alert - Administrative Block',
                    'Scheduled fire drill; requires coordination with security and staff.',
                    'Dispatch Alert'
                  )
                }
              >
                DISPATCH ALERT
              </button>
            </div>
          </div>
          <div className="dashboard-row">
            <span>CCTV Offline - North Gate</span>
            <div className="dashboard-row-actions">
              <button
                className="btn-view"
                type="button"
                onClick={() => setActiveSection('alerts')}
              >
                VIEW
              </button>
              <button
                className="btn-dispatch"
                type="button"
                onClick={() =>
                  openActionModal(
                    'CCTV Offline - North Gate',
                    'Security camera feed lost at main entry gate; security risk flagged.',
                    'Dispatch Alert'
                  )
                }
              >
                DISPATCH ALERT
              </button>
            </div>
          </div>
          <div className="dashboard-row">
            <span>Lab Safety Compliance Pending</span>
            <div className="dashboard-row-actions">
              <button
                className="btn-view"
                type="button"
                onClick={() => setActiveSection('alerts')}
              >
                VIEW
              </button>
              <button
                className="btn-dispatch"
                type="button"
                onClick={() =>
                  openActionModal(
                    'Lab Safety Compliance Pending',
                    'Some science labs pending completion of mandatory safety checks.',
                    'Dispatch Alert'
                  )
                }
              >
                DISPATCH ALERT
              </button>
            </div>
          </div>
          <div className="dashboard-row">
            <span>Emergency Maintenance - Girls Hostel</span>
            <div className="dashboard-row-actions">
              <button
                className="btn-view"
                type="button"
                onClick={() => setActiveSection('alerts')}
              >
                VIEW
              </button>
              <button
                className="btn-dispatch"
                type="button"
                onClick={() =>
                  openActionModal(
                    'Emergency Maintenance - Girls Hostel',
                    'Water leakage reported in hostel block; urgent maintenance required.',
                    'Dispatch Alert'
                  )
                }
              >
                DISPATCH ALERT
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ADMISSIONS OVERVIEW */}
      <div className="dashboard-card">
        <h2 className="dashboard-card-title">ADMISSIONS OVERVIEW</h2>
        <div className="dashboard-card-body">
          <div className="dashboard-row">
            <span>New Applications Today</span>
            <div className="dashboard-row-actions">
              <span>32</span>
            </div>
          </div>
          <div className="dashboard-row">
            <span>Applications Pending Review</span>
            <div className="dashboard-row-actions">
              <span>124</span>
            </div>
          </div>
          <div className="dashboard-row">
            <span>Confirmed Admissions</span>
            <div className="dashboard-row-actions">
              <span>68</span>
            </div>
          </div>
        </div>
      </div>

      {/* CAMPUS SNAPSHOT */}
      <div className="dashboard-card">
        <h2 className="dashboard-card-title">CAMPUS SNAPSHOT</h2>
        <div className="dashboard-card-body">
          <div className="dashboard-row">
            <span>Total Students</span>
            <div className="dashboard-row-actions">
              <span>2,340</span>
            </div>
          </div>
          <div className="dashboard-row">
            <span>Teaching Staff</span>
            <div className="dashboard-row-actions">
              <span>165</span>
            </div>
          </div>
          <div className="dashboard-row">
            <span>Non-Teaching Staff</span>
            <div className="dashboard-row-actions">
              <span>72</span>
            </div>
          </div>
        </div>
      </div>

      {/* UPCOMING EVENTS */}
      <div className="dashboard-card">
        <h2 className="dashboard-card-title">UPCOMING EVENTS</h2>
        <div className="dashboard-card-body">
          <div className="dashboard-row">
            <span>Academic Council Meeting</span>
            <div className="dashboard-row-actions">
              <button className="btn-view">VIEW</button>
            </div>
          </div>
          <div className="dashboard-row">
            <span>Placement Drive - IT Companies</span>
            <div className="dashboard-row-actions">
              <button className="btn-view">VIEW</button>
            </div>
          </div>
          <div className="dashboard-row">
            <span>NAAC Review Preparation</span>
            <div className="dashboard-row-actions">
              <button className="btn-view">VIEW</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )

  const renderActivityOnly = () => (
    <section className="dashboard-grid">
      <div className="dashboard-card dashboard-card-wide">
        <div className="welcome-bar">
          <div>
            <p className="welcome-label">Today&apos;s Activity</p>
            <h2 className="welcome-title">Operations Snapshot</h2>
            <p className="welcome-subtitle">Focused view of all activities scheduled for today.</p>
          </div>
        </div>
      </div>

      <div className="dashboard-card">
        <h2 className="dashboard-card-title">TODAY&apos;S ACTIVITY (8)</h2>
        <div className="dashboard-card-body">
          <div className="dashboard-row">
            <div>
              <span>Supply Drop Request - Roghiniya Camp</span>
              <div className="dashboard-row-desc">
                Urgent relief materials requested for displaced families in the Rohingya camp.
              </div>
            </div>
            <div className="dashboard-row-actions">
              <button
                className="btn-view"
                type="button"
                onClick={() =>
                  openActionModal(
                    'Supply Drop Request - Roghiniya Camp',
                    'Urgent relief materials requested for displaced families in the Rohingya camp.',
                    'View Details'
                  )
                }
              >
                VIEW
              </button>
              <button
                className="btn-approve"
                type="button"
                onClick={() =>
                  openActionModal(
                    'Supply Drop Request - Roghiniya Camp',
                    'Urgent relief materials requested for displaced families in the Rohingya camp.',
                    'Approve'
                  )
                }
              >
                APPROVE
              </button>
            </div>
          </div>
          <div className="dashboard-row">
            <div>
              <span>Medical Team Deployment - Haiti</span>
              <div className="dashboard-row-desc">
                Specialist doctors and nurses mobilized to support field operations in Haiti.
              </div>
            </div>
            <div className="dashboard-row-actions">
              <button
                className="btn-view"
                type="button"
                onClick={() =>
                  openActionModal(
                    'Medical Team Deployment - Haiti',
                    'Specialist doctors and nurses mobilized to support field operations in Haiti.',
                    'View Details'
                  )
                }
              >
                VIEW
              </button>
              <button
                className="btn-approve"
                type="button"
                onClick={() =>
                  openActionModal(
                    'Medical Team Deployment - Haiti',
                    'Specialist doctors and nurses mobilized to support field operations in Haiti.',
                    'Approve'
                  )
                }
              >
                APPROVE
              </button>
            </div>
          </div>
          <div className="dashboard-row">
            <div>
              <span>Infrastructure Assessment - Beirut</span>
              <div className="dashboard-row-desc">
                Engineering team assessing structural safety of key college buildings.
              </div>
            </div>
            <div className="dashboard-row-actions">
              <button
                className="btn-view"
                type="button"
                onClick={() =>
                  openActionModal(
                    'Infrastructure Assessment - Beirut',
                    'Engineering team assessing structural safety of key college buildings.',
                    'View Details'
                  )
                }
              >
                VIEW
              </button>
              <button
                className="btn-approve"
                type="button"
                onClick={() =>
                  openActionModal(
                    'Infrastructure Assessment - Beirut',
                    'Engineering team assessing structural safety of key college buildings.',
                    'Approve'
                  )
                }
              >
                APPROVE
              </button>
            </div>
          </div>
          <div className="dashboard-row">
            <div>
              <span>Student Welfare Review - Main Block</span>
              <div className="dashboard-row-desc">
                Meeting with student welfare officers to review grievance and support status.
              </div>
            </div>
            <div className="dashboard-row-actions">
              <button
                className="btn-view"
                type="button"
                onClick={() =>
                  openActionModal(
                    'Student Welfare Review - Main Block',
                    'Meeting with student welfare officers to review grievance and support status.',
                    'View Details'
                  )
                }
              >
                VIEW
              </button>
              <button
                className="btn-approve"
                type="button"
                onClick={() =>
                  openActionModal(
                    'Student Welfare Review - Main Block',
                    'Meeting with student welfare officers to review grievance and support status.',
                    'Approve'
                  )
                }
              >
                APPROVE
              </button>
            </div>
          </div>
          <div className="dashboard-row">
            <div>
              <span>Hostel Facility Inspection - Boys Hostel</span>
              <div className="dashboard-row-desc">
                Routine inspection of hostel rooms, safety equipment and hygiene conditions.
              </div>
            </div>
            <div className="dashboard-row-actions">
              <button
                className="btn-view"
                type="button"
                onClick={() =>
                  openActionModal(
                    'Hostel Facility Inspection - Boys Hostel',
                    'Routine inspection of hostel rooms, safety equipment and hygiene conditions.',
                    'View Details'
                  )
                }
              >
                VIEW
              </button>
              <button
                className="btn-approve"
                type="button"
                onClick={() =>
                  openActionModal(
                    'Hostel Facility Inspection - Boys Hostel',
                    'Routine inspection of hostel rooms, safety equipment and hygiene conditions.',
                    'Approve'
                  )
                }
              >
                APPROVE
              </button>
            </div>
          </div>
          <div className="dashboard-row">
            <div>
              <span>Library Digitization Progress Check</span>
              <div className="dashboard-row-desc">
                Status review of converting physical titles to digital access for students.
              </div>
            </div>
            <div className="dashboard-row-actions">
              <button
                className="btn-view"
                type="button"
                onClick={() =>
                  openActionModal(
                    'Library Digitization Progress Check',
                    'Status review of converting physical titles to digital access for students.',
                    'View Details'
                  )
                }
              >
                VIEW
              </button>
              <button
                className="btn-approve"
                type="button"
                onClick={() =>
                  openActionModal(
                    'Library Digitization Progress Check',
                    'Status review of converting physical titles to digital access for students.',
                    'Approve'
                  )
                }
              >
                APPROVE
              </button>
            </div>
          </div>
          <div className="dashboard-row">
            <div>
              <span>Bus Route Optimization Discussion</span>
              <div className="dashboard-row-desc">
                Discussion on revising bus timings and routes to reduce student travel time.
              </div>
            </div>
            <div className="dashboard-row-actions">
              <button
                className="btn-view"
                type="button"
                onClick={() =>
                  openActionModal(
                    'Bus Route Optimization Discussion',
                    'Discussion on revising bus timings and routes to reduce student travel time.',
                    'View Details'
                  )
                }
              >
                VIEW
              </button>
              <button
                className="btn-approve"
                type="button"
                onClick={() =>
                  openActionModal(
                    'Bus Route Optimization Discussion',
                    'Discussion on revising bus timings and routes to reduce student travel time.',
                    'Approve'
                  )
                }
              >
                APPROVE
              </button>
            </div>
          </div>
          <div className="dashboard-row">
            <div>
              <span>Alumni Interaction Session - CSE Block</span>
              <div className="dashboard-row-desc">
                Guest session by alumni to guide students on careers and higher studies.
              </div>
            </div>
            <div className="dashboard-row-actions">
              <button
                className="btn-view"
                type="button"
                onClick={() =>
                  openActionModal(
                    'Alumni Interaction Session - CSE Block',
                    'Guest session by alumni to guide students on careers and higher studies.',
                    'View Details'
                  )
                }
              >
                VIEW
              </button>
              <button
                className="btn-approve"
                type="button"
                onClick={() =>
                  openActionModal(
                    'Alumni Interaction Session - CSE Block',
                    'Guest session by alumni to guide students on careers and higher studies.',
                    'Approve'
                  )
                }
              >
                APPROVE
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )

  const renderApprovalsOnly = () => (
    <section className="dashboard-grid">
      <div className="dashboard-card dashboard-card-wide">
        <div className="welcome-bar">
          <div>
            <p className="welcome-label">Pending Approvals</p>
            <h2 className="welcome-title">Approval Queue</h2>
            <p className="welcome-subtitle">Detailed list of all items awaiting your approval.</p>
          </div>
        </div>
      </div>

      <div className="dashboard-card">
        <h2 className="dashboard-card-title">PENDING APPROVALS (7)</h2>
        <div className="dashboard-card-body">
          <div className="dashboard-row">
            <div>
              <span>Funding Allocation - Yemen Relief</span>
              <div className="dashboard-row-desc">
                Budget allocation request for international relief collaboration.
              </div>
            </div>
            <div className="dashboard-row-actions">
              <button
                className="btn-view"
                type="button"
                onClick={() =>
                  openActionModal(
                    'Funding Allocation - Yemen Relief',
                    'Budget allocation request for international relief collaboration.',
                    'View Details'
                  )
                }
              >
                VIEW
              </button>
              <button
                className="btn-approve"
                type="button"
                onClick={() =>
                  openActionModal(
                    'Funding Allocation - Yemen Relief',
                    'Budget allocation request for international relief collaboration.',
                    'Approve'
                  )
                }
              >
                APPROVE
              </button>
            </div>
          </div>
          <div className="dashboard-row">
            <div>
              <span>Volunteer Onboarding - Ukraine</span>
              <div className="dashboard-row-desc">
                Approval needed for student and staff volunteers to join aid program.
              </div>
            </div>
            <div className="dashboard-row-actions">
              <button
                className="btn-view"
                type="button"
                onClick={() =>
                  openActionModal(
                    'Volunteer Onboarding - Ukraine',
                    'Approval needed for student and staff volunteers to join aid program.',
                    'View Details'
                  )
                }
              >
                VIEW
              </button>
              <button
                className="btn-approve"
                type="button"
                onClick={() =>
                  openActionModal(
                    'Volunteer Onboarding - Ukraine',
                    'Approval needed for student and staff volunteers to join aid program.',
                    'Approve'
                  )
                }
              >
                APPROVE
              </button>
            </div>
          </div>
          <div className="dashboard-row">
            <div>
              <span>New Course Proposal - AI &amp; ML</span>
              <div className="dashboard-row-desc">
                Academic board proposal for a new specialization in AI &amp; Machine Learning.
              </div>
            </div>
            <div className="dashboard-row-actions">
              <button
                className="btn-view"
                type="button"
                onClick={() =>
                  openActionModal(
                    'New Course Proposal - AI & ML',
                    'Academic board proposal for a new specialization in AI & Machine Learning.',
                    'View Details'
                  )
                }
              >
                VIEW
              </button>
              <button
                className="btn-approve"
                type="button"
                onClick={() =>
                  openActionModal(
                    'New Course Proposal - AI & ML',
                    'Academic board proposal for a new specialization in AI & Machine Learning.',
                    'Approve'
                  )
                }
              >
                APPROVE
              </button>
            </div>
          </div>
          <div className="dashboard-row">
            <div>
              <span>Faculty Recruitment - ECE Department</span>
              <div className="dashboard-row-desc">
                Hiring request for additional faculty to support increased intake.
              </div>
            </div>
            <div className="dashboard-row-actions">
              <button
                className="btn-view"
                type="button"
                onClick={() =>
                  openActionModal(
                    'Faculty Recruitment - ECE Department',
                    'Hiring request for additional faculty to support increased intake.',
                    'View Details'
                  )
                }
              >
                VIEW
              </button>
              <button
                className="btn-approve"
                type="button"
                onClick={() =>
                  openActionModal(
                    'Faculty Recruitment - ECE Department',
                    'Hiring request for additional faculty to support increased intake.',
                    'Approve'
                  )
                }
              >
                APPROVE
              </button>
            </div>
          </div>
          <div className="dashboard-row">
            <div>
              <span>Budget Request - Laboratory Upgrades</span>
              <div className="dashboard-row-desc">
                Funding proposal to modernize lab equipment and safety systems.
              </div>
            </div>
            <div className="dashboard-row-actions">
              <button
                className="btn-view"
                type="button"
                onClick={() =>
                  openActionModal(
                    'Budget Request - Laboratory Upgrades',
                    'Funding proposal to modernize lab equipment and safety systems.',
                    'View Details'
                  )
                }
              >
                VIEW
              </button>
              <button
                className="btn-approve"
                type="button"
                onClick={() =>
                  openActionModal(
                    'Budget Request - Laboratory Upgrades',
                    'Funding proposal to modernize lab equipment and safety systems.',
                    'Approve'
                  )
                }
              >
                APPROVE
              </button>
            </div>
          </div>
          <div className="dashboard-row">
            <div>
              <span>MoU Review - Partner Institution</span>
              <div className="dashboard-row-desc">
                Renewal of academic partnership and exchange program MoU.
              </div>
            </div>
            <div className="dashboard-row-actions">
              <button
                className="btn-view"
                type="button"
                onClick={() =>
                  openActionModal(
                    'MoU Review - Partner Institution',
                    'Renewal of academic partnership and exchange program MoU.',
                    'View Details'
                  )
                }
              >
                VIEW
              </button>
              <button
                className="btn-approve"
                type="button"
                onClick={() =>
                  openActionModal(
                    'MoU Review - Partner Institution',
                    'Renewal of academic partnership and exchange program MoU.',
                    'Approve'
                  )
                }
              >
                APPROVE
              </button>
            </div>
          </div>
          <div className="dashboard-row">
            <div>
              <span>Scholarship List Confirmation</span>
              <div className="dashboard-row-desc">
                Final approval of shortlisted students for merit and need-based scholarships.
              </div>
            </div>
            <div className="dashboard-row-actions">
              <button
                className="btn-view"
                type="button"
                onClick={() =>
                  openActionModal(
                    'Scholarship List Confirmation',
                    'Final approval of shortlisted students for merit and need-based scholarships.',
                    'View Details'
                  )
                }
              >
                VIEW
              </button>
              <button
                className="btn-approve"
                type="button"
                onClick={() =>
                  openActionModal(
                    'Scholarship List Confirmation',
                    'Final approval of shortlisted students for merit and need-based scholarships.',
                    'Approve'
                  )
                }
              >
                APPROVE
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )

  const renderAlertsOnly = () => (
    <section className="dashboard-grid">
      <div className="dashboard-card dashboard-card-wide">
        <div className="welcome-bar">
          <div>
            <p className="welcome-label">Alarming Attentions</p>
            <h2 className="welcome-title">Critical Campus Alerts</h2>
            <p className="welcome-subtitle">High priority incidents that need immediate review.</p>
          </div>
        </div>
      </div>

      <div className="dashboard-card">
        <h2 className="dashboard-card-title">ALARMING ATTENTIONS (9)</h2>
        <div className="dashboard-card-body">
          <div className="dashboard-row">
            <div>
              <span>Typhon Warning - Pacific Fleet</span>
              <div className="dashboard-row-desc">
                Severe weather system tracking near critical supply routes.
              </div>
            </div>
            <div className="dashboard-row-actions">
              <button
                className="btn-view"
                type="button"
                onClick={() =>
                  openActionModal(
                    'Typhon Warning - Pacific Fleet',
                    'Severe weather system tracking near critical supply routes.',
                    'View Details'
                  )
                }
              >
                VIEW
              </button>
              <button
                className="btn-dispatch"
                type="button"
                onClick={() =>
                  openActionModal(
                    'Typhon Warning - Pacific Fleet',
                    'Severe weather system tracking near critical supply routes.',
                    'Dispatch Alert'
                  )
                }
              >
                DISPATCH ALERT
              </button>
            </div>
          </div>
          <div className="dashboard-row">
            <div>
              <span>Power Fluctuation - Main Academic Block</span>
              <div className="dashboard-row-desc">
                Irregular power readings reported; labs and classrooms may be affected.
              </div>
            </div>
            <div className="dashboard-row-actions">
              <button
                className="btn-view"
                type="button"
                onClick={() =>
                  openActionModal(
                    'Power Fluctuation - Main Academic Block',
                    'Irregular power readings reported; labs and classrooms may be affected.',
                    'View Details'
                  )
                }
              >
                VIEW
              </button>
              <button
                className="btn-dispatch"
                type="button"
                onClick={() =>
                  openActionModal(
                    'Power Fluctuation - Main Academic Block',
                    'Irregular power readings reported; labs and classrooms may be affected.',
                    'Dispatch Alert'
                  )
                }
              >
                DISPATCH ALERT
              </button>
            </div>
          </div>
          <div className="dashboard-row">
            <div>
              <span>Network Downtime - Computer Labs</span>
              <div className="dashboard-row-desc">
                Network outage reported across computing labs during session hours.
              </div>
            </div>
            <div className="dashboard-row-actions">
              <button
                className="btn-view"
                type="button"
                onClick={() =>
                  openActionModal(
                    'Network Downtime - Computer Labs',
                    'Network outage reported across computing labs during session hours.',
                    'View Details'
                  )
                }
              >
                VIEW
              </button>
              <button
                className="btn-dispatch"
                type="button"
                onClick={() =>
                  openActionModal(
                    'Network Downtime - Computer Labs',
                    'Network outage reported across computing labs during session hours.',
                    'Dispatch Alert'
                  )
                }
              >
                DISPATCH ALERT
              </button>
            </div>
          </div>
          <div className="dashboard-row">
            <div>
              <span>Transport Delay - Bus Route 5</span>
              <div className="dashboard-row-desc">
                Morning bus experiencing delays; students may arrive late to classes.
              </div>
            </div>
            <div className="dashboard-row-actions">
              <button
                className="btn-view"
                type="button"
                onClick={() =>
                  openActionModal(
                    'Transport Delay - Bus Route 5',
                    'Morning bus experiencing delays; students may arrive late to classes.',
                    'View Details'
                  )
                }
              >
                VIEW
              </button>
              <button
                className="btn-dispatch"
                type="button"
                onClick={() =>
                  openActionModal(
                    'Transport Delay - Bus Route 5',
                    'Morning bus experiencing delays; students may arrive late to classes.',
                    'Dispatch Alert'
                  )
                }
              >
                DISPATCH ALERT
              </button>
            </div>
          </div>
          <div className="dashboard-row">
            <div>
              <span>Health Concern - Hostel Block A</span>
              <div className="dashboard-row-desc">
                Multiple students reported unwell; needs medical team follow-up.
              </div>
            </div>
            <div className="dashboard-row-actions">
              <button
                className="btn-view"
                type="button"
                onClick={() =>
                  openActionModal(
                    'Health Concern - Hostel Block A',
                    'Multiple students reported unwell; needs medical team follow-up.',
                    'View Details'
                  )
                }
              >
                VIEW
              </button>
              <button
                className="btn-dispatch"
                type="button"
                onClick={() =>
                  openActionModal(
                    'Health Concern - Hostel Block A',
                    'Multiple students reported unwell; needs medical team follow-up.',
                    'Dispatch Alert'
                  )
                }
              >
                DISPATCH ALERT
              </button>
            </div>
          </div>
          <div className="dashboard-row">
            <div>
              <span>Fire Drill Alert - Administrative Block</span>
              <div className="dashboard-row-desc">
                Scheduled fire drill; requires coordination with security and staff.
              </div>
            </div>
            <div className="dashboard-row-actions">
              <button
                className="btn-view"
                type="button"
                onClick={() =>
                  openActionModal(
                    'Fire Drill Alert - Administrative Block',
                    'Scheduled fire drill; requires coordination with security and staff.',
                    'View Details'
                  )
                }
              >
                VIEW
              </button>
              <button
                className="btn-dispatch"
                type="button"
                onClick={() =>
                  openActionModal(
                    'Fire Drill Alert - Administrative Block',
                    'Scheduled fire drill; requires coordination with security and staff.',
                    'Dispatch Alert'
                  )
                }
              >
                DISPATCH ALERT
              </button>
            </div>
          </div>
          <div className="dashboard-row">
            <div>
              <span>CCTV Offline - North Gate</span>
              <div className="dashboard-row-desc">
                Security camera feed lost at main entry gate; security risk flagged.
              </div>
            </div>
            <div className="dashboard-row-actions">
              <button
                className="btn-view"
                type="button"
                onClick={() =>
                  openActionModal(
                    'CCTV Offline - North Gate',
                    'Security camera feed lost at main entry gate; security risk flagged.',
                    'View Details'
                  )
                }
              >
                VIEW
              </button>
              <button
                className="btn-dispatch"
                type="button"
                onClick={() =>
                  openActionModal(
                    'CCTV Offline - North Gate',
                    'Security camera feed lost at main entry gate; security risk flagged.',
                    'Dispatch Alert'
                  )
                }
              >
                DISPATCH ALERT
              </button>
            </div>
          </div>
          <div className="dashboard-row">
            <div>
              <span>Lab Safety Compliance Pending</span>
              <div className="dashboard-row-desc">
                Some science labs pending completion of mandatory safety checks.
              </div>
            </div>
            <div className="dashboard-row-actions">
              <button
                className="btn-view"
                type="button"
                onClick={() =>
                  openActionModal(
                    'Lab Safety Compliance Pending',
                    'Some science labs pending completion of mandatory safety checks.',
                    'View Details'
                  )
                }
              >
                VIEW
              </button>
              <button
                className="btn-dispatch"
                type="button"
                onClick={() =>
                  openActionModal(
                    'Lab Safety Compliance Pending',
                    'Some science labs pending completion of mandatory safety checks.',
                    'Dispatch Alert'
                  )
                }
              >
                DISPATCH ALERT
              </button>
            </div>
          </div>
          <div className="dashboard-row">
            <div>
              <span>Emergency Maintenance - Girls Hostel</span>
              <div className="dashboard-row-desc">
                Water leakage reported in hostel block; urgent maintenance required.
              </div>
            </div>
            <div className="dashboard-row-actions">
              <button
                className="btn-view"
                type="button"
                onClick={() =>
                  openActionModal(
                    'Emergency Maintenance - Girls Hostel',
                    'Water leakage reported in hostel block; urgent maintenance required.',
                    'View Details'
                  )
                }
              >
                VIEW
              </button>
              <button
                className="btn-dispatch"
                type="button"
                onClick={() =>
                  openActionModal(
                    'Emergency Maintenance - Girls Hostel',
                    'Water leakage reported in hostel block; urgent maintenance required.',
                    'Dispatch Alert'
                  )
                }
              >
                DISPATCH ALERT
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )

  const renderActiontables = () => (
    <section className="dashboard-grid">
      <div className="dashboard-card dashboard-card-wide">
        <div className="welcome-bar">
          <div>
            <p className="welcome-label">Action Tables</p>
            <h2 className="welcome-title">Operational Reports Hub</h2>
            <p className="welcome-subtitle">
              Quick access to all 28 operational report domains connected to your HOI Assistant.
            </p>
          </div>
        </div>
      </div>

      <div className="dashboard-card dashboard-card-wide">
        <div className="dashboard-card-body actiontables-grid">
          {[
            // Tiles that already have forms wired
            { key: 'academics_reports', label: 'Academics Reports' },

            { key: 'engineering_reports', label: 'Engineering Reports' },
            { key: 'hostel_reports', label: 'Hostel Reports' },
            { key: 'infra_operations_reports', label: 'Infra Operations Reports' },
            { key: 'it_infra_reports', label: 'IT Infra Reports' },
            { key: 'new_institution_reports', label: 'New Institution Reports' },
            { key: 'research_reports', label: 'Research Reports' },
            { key: 'safety_reports', label: 'Safety Reports' },

            // Remaining tiles
            { key: 'accreditation_reports', label: 'Accreditation Reports' },
            { key: 'ahs', label: 'AHS' },
            { key: 'security_reports', label: 'Security Reports' },
            { key: 'affiliations_reports', label: 'Affiliations Reports' },
            { key: 'incubation_reports', label: 'Incubation Reports' },
            { key: 'branding_reports', label: 'Branding Reports' },
            { key: 'transport_reports', label: 'Transport Reports' },
            { key: 'representation_reports', label: 'Representation Reports' },
            { key: 'pharmacy_reports', label: 'Pharmacy Reports' },
            { key: 'nursing_reports', label: 'Nursing Reports' },
            { key: 'placement_reports', label: 'Placement Reports' },
            { key: 'purchases_reports', label: 'Purchases Reports' },
            { key: 'finance_reports', label: 'Finance Reports' },
            { key: 'budget_reports', label: 'Budget Reports' },
            { key: 'events_management_reports', label: 'Events Management Reports' },
            { key: 'guest_service_reports', label: 'Guest Service Reports' },
            { key: 'hr_reports', label: 'HR Reports' },
            { key: 'mess_management_reports', label: 'Mess Management Reports' },
            { key: 'internship_reports', label: 'Internship Reports' },
          ].map(({ key, label }) => {
            const hasForm =
              key === 'academics_reports' ||
              key === 'engineering_reports' ||
              key === 'hostel_reports' ||
              key === 'infra_operations_reports' ||
              key === 'it_infra_reports' ||
              key === 'new_institution_reports' ||
              key === 'research_reports' ||
              key === 'safety_reports'

            return (
              <button
                key={key}
                type="button"
                className="actiontable-tile"
                onClick={() => {
                  if (!hasForm) return

                  if (key === 'academics_reports') {
                    window.location.href = '/tables/Acadamics/public/index.html'
                  } else if (key === 'engineering_reports') {
                    window.location.href = '/tables/Engineering/public/index.html'
                  } else if (key === 'hostel_reports') {
                    window.location.href = '/tables/Hostel/public/index.html'
                  } else if (key === 'infra_operations_reports') {
                    window.location.href = '/tables/InfraOperations/public/index.html'
                  } else if (key === 'it_infra_reports') {
                    window.location.href = '/tables/It_Infra.html'
                  } else if (key === 'new_institution_reports') {
                    window.location.href = '/tables/new_institution.html'
                  } else if (key === 'research_reports') {
                    window.location.href = '/tables/research.html'
                  } else if (key === 'safety_reports') {
                    window.location.href = '/tables/safety.html'
                  }
                }}
              >
                <span className="actiontable-title">{label}</span>
                <span className="actiontable-subtitle">
                  {hasForm ? 'Open in HOI Assistant' : 'Coming soon'}
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )

  const renderReports = () => (
    <section className="dashboard-grid">
      <div className="dashboard-card dashboard-card-wide">
        <div className="welcome-bar">
          <div>
            <p className="welcome-label">Reports</p>
            <h2 className="welcome-title">Analytics &amp; Insights (Sample)</h2>
            <p className="welcome-subtitle">
              This area can later show charts and detailed academic / operational reports.
            </p>
          </div>
        </div>
      </div>
    </section>
  )

  const renderSettings = () => (
    <section className="dashboard-grid">
      <div className="dashboard-card dashboard-card-wide">
        <div className="welcome-bar">
          <div>
            <p className="welcome-label">Settings</p>
            <h2 className="welcome-title">Institution Console (Sample)</h2>
            <p className="welcome-subtitle">Configure campus preferences, roles and notification rules here.</p>
          </div>
        </div>
      </div>
    </section>
  )

  const renderSection = () => {
    switch (activeSection) {
      case 'activity':
        return renderActivityOnly()
      case 'approvals':
        return renderApprovalsOnly()
      case 'alerts':
        return renderAlertsOnly()
      case 'reports':
        return renderReports()
      case 'actiontables':
        return renderActiontables()
      case 'settings':
        return renderSettings()
      default:
        return renderOverview()
    }
  }

  return (
    <div className="dashboard-page">
      <div className="dashboard-shell">
        <aside className="dashboard-sidebar">
          <div className="sidebar-logo">
            <img src="/clg-logo.png" alt="Sri Shanmugha Educational Institutions" />
          </div>
          <nav className="sidebar-nav">
            <span className="sidebar-section-label">OVERVIEW</span>
            <button
              className={
                'sidebar-nav-item' + (activeSection === 'overview' ? ' sidebar-nav-item-active' : '')
              }
              type="button"
              onClick={() => setActiveSection('overview')}
            >
              Overview
            </button>
            <span className="sidebar-section-label">DASHBOARD</span>
            <button
              className={
                'sidebar-nav-item' + (activeSection === 'activity' ? ' sidebar-nav-item-active' : '')
              }
              type="button"
              onClick={() => setActiveSection('activity')}
            >
              Today&apos;s Activity
            </button>
            <button
              className={
                'sidebar-nav-item' + (activeSection === 'approvals' ? ' sidebar-nav-item-active' : '')
              }
              type="button"
              onClick={() => setActiveSection('approvals')}
            >
              Pending Approvals
            </button>
            <button
              className={
                'sidebar-nav-item' + (activeSection === 'alerts' ? ' sidebar-nav-item-active' : '')
              }
              type="button"
              onClick={() => setActiveSection('alerts')}
            >
              Alarming Attentions
            </button>
            <span className="sidebar-section-label">MORE</span>
            <button
              className={
                'sidebar-nav-item' + (activeSection === 'reports' ? ' sidebar-nav-item-active' : '')
              }
              type="button"
              onClick={() => setActiveSection('reports')}
            >
              Reports
            </button>
            <button
              className={
                'sidebar-nav-item' + (activeSection === 'actiontables' ? ' sidebar-nav-item-active' : '')
              }
              type="button"
              onClick={() => setActiveSection('actiontables')}
            >
              Actiontables
            </button>
            <button
              className={
                'sidebar-nav-item' + (activeSection === 'settings' ? ' sidebar-nav-item-active' : '')
              }
              type="button"
              onClick={() => setActiveSection('settings')}
            >
              Settings
            </button>
          </nav>

          <button className="sidebar-logout" type="button" onClick={onLogout}>
            Logout
          </button>
        </aside>

        <div className="dashboard-content">
          <header className="dashboard-topbar">
            <div>
              <h1 className="dashboard-title">HOI ACTIVITY DASHBOARD</h1>
              <p className="dashboard-subtitle">Quick snapshot for Head of Institution</p>
            </div>
            <div className="dashboard-topbar-right">
              <span className="dashboard-user-label">Head of Institution</span>
              <img src="/aakam-logo.png" alt="aakam 360" className="dashboard-topbar-logo" />
            </div>
          </header>

          <main className="dashboard-main">
            {renderSection()}

            {isActionModalOpen && (
              <div className="action-modal-backdrop" onClick={closeActionModal}>
                <div className="action-modal" onClick={(e) => e.stopPropagation()}>
                  <div className="action-modal-header">
                    <h2 className="action-modal-title">{actionTitle}</h2>
                    <button
                      type="button"
                      className="chatbot-modal-close"
                      onClick={closeActionModal}
                    >
                      ✕
                    </button>
                  </div>
                  <div className="action-modal-body">{actionDescription}</div>
                  <div className="action-modal-footer">
                    <button
                      className="action-btn-cancel"
                      type="button"
                      onClick={closeActionModal}
                    >
                      Cancel
                    </button>
                    <button
                      className="action-btn-primary"
                      type="button"
                      onClick={closeActionModal}
                    >
                      {actionPrimaryLabel}
                    </button>
                  </div>
                </div>
              </div>
            )}

            <button
              className="chatbot-fab"
              type="button"
              onClick={() => {
                setIsChatOpen(true)
                setIsChatMaximized(false)
              }}
            >
              Open Chatbot
            </button>

            {isChatOpen && (
              <div
                className={
                  'chatbot-modal-backdrop' + (isChatMaximized ? ' chatbot-modal-backdrop-max' : '')
                }
                onClick={() => setIsChatOpen(false)}
              >
                <div
                  className={'chatbot-modal' + (isChatMaximized ? ' chatbot-modal-max' : '')}
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="chatbot-modal-header">
                    <h2>Campus Assistant</h2>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <button
                        type="button"
                        className="chatbot-modal-close"
                        onClick={() => setIsChatMaximized((prev) => !prev)}
                      >
                        {isChatMaximized ? '▢' : '⬜'}
                      </button>
                      <button
                        type="button"
                        className="chatbot-modal-close"
                        onClick={() => setIsChatOpen(false)}
                      >
                        ✕
                      </button>
                    </div>
                  </div>

                  <div className="chatbot-messages">
                    {messages.map((m, idx) => (
                      <div
                        key={idx}
                        className={
                          m.from === 'user' ? 'chatbot-msg chatbot-msg-user' : 'chatbot-msg chatbot-msg-bot'
                        }
                      >
                        {m.text}
                      </div>
                    ))}
                    {isTyping && (
                      <div className="chatbot-msg chatbot-msg-bot chatbot-typing">
                        <span className="typing-dot" />
                        <span className="typing-dot" />
                        <span className="typing-dot" />
                      </div>
                    )}
                    <div ref={messagesEndRef} />
                  </div>

                  <div className="chatbot-input-row">
                    <input
                      className="chatbot-input"
                      type="text"
                      placeholder="How can I help you?"
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyDown={handleKeyDown}
                    />
                    <button
                      className="chatbot-send-btn"
                      type="button"
                      onClick={handleSend}
                      disabled={isSending}
                    >
                      ➤
                    </button>
                  </div>

                  <button className="chatbot-logout" type="button" onClick={onLogout}>
                    Logout
                  </button>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  )
}

export default DashboardPage