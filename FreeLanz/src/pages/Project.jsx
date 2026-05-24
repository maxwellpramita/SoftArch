import { useState, useEffect } from "react";

function getIcon(id, cls) {
  if (cls === "completed") return "✓";
  return `0${id}`;
}

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800;900&display=swap');

  /* ── FIX LAYOUT: Mengunci agar halaman Project berada di paling atas dan tidak ketimpa ── */
  .flz-page-wrapper {
    background-color: #f4f6fa !important;
    color: #333333 !important;
    font-family: 'Inter', sans-serif !important;
    min-height: 100vh !important;
    width: 100% !important;
    display: flex !important;
    flex-direction: column !important;
    align-items: center !important;
    position: relative !important;
    z-index: 999 !important;
    box-sizing: border-box !important;
  }

  .flz-page-wrapper * {
    box-sizing: border-box !important;
  }

  .flz-page-wrapper .flz-container {
    width: 100% !important;
    max-width: 1000px !important;
    padding: 30px 20px !important;
  }

  /* HEADER & NAVBAR */
  .flz-page-wrapper .flz-header {
    width: 100% !important;
    background-color: #000066 !important;
  }

  .flz-page-wrapper .flz-navbar {
    display: flex !important;
    justify-content: space-between !important;
    align-items: center !important;
    padding: 15px 5% !important;
    width: 100% !important;
  }

  .flz-page-wrapper .flz-logo {
    color: #ccff00 !important;
    font-size: 24px !important;
    font-weight: 900 !important;
    font-style: italic !important;
    letter-spacing: -1px !important;
  }

  .flz-page-wrapper .flz-nav-links {
    display: flex !important;
    list-style: none !important;
    gap: 25px !important;
    padding: 0 !important;
    margin: 0 !important;
  }

  .flz-page-wrapper .flz-nav-links a {
    text-decoration: none !important;
    color: white !important;
    font-size: 12px !important;
    font-weight: 700 !important;
    transition: 0.3s !important;
    letter-spacing: 0.5px !important;
    cursor: pointer !important;
  }

  .flz-page-wrapper .flz-nav-links a.active {
    color: #ccff00 !important;
  }

  .flz-page-wrapper .flz-user-profile {
    display: flex !important;
    align-items: center !important;
    gap: 10px !important;
    font-size: 12px !important;
    font-weight: 700 !important;
    color: white !important;
    cursor: pointer !important;
  }

  .flz-page-wrapper .flz-user-icon {
    width: 32px !important;
    height: 32px !important;
    background-color: #e0e0e0 !important;
    border-radius: 50% !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    color: #333 !important;
    font-size: 14px !important;
  }

  /* ── FIX: WARNA PROGRESS BAR DINAMIS TIAP CARD ── */
  .flz-page-wrapper .flz-fill.in-progress-fill { background: #ccff00 !important; }
  .flz-page-wrapper .flz-fill.revision-fill { background: #0055ff !important; }
  .flz-page-wrapper .flz-fill.completed-fill { background: #22c55e !important; }

  /* ── FIX: WARNA STATUS PILL DINAMIS TIAP CARD ── */
  .flz-page-wrapper .flz-status-pill.in-progress { background: #ccff00 !important; color: black !important; }
  .flz-page-wrapper .flz-status-pill.revision { background: #0055ff !important; color: white !important; }
  .flz-page-wrapper .flz-status-pill.completed { background: #e6f9ed !important; color: #22c55e !important; }

  /* DETAIL BOX */
  .flz-page-wrapper .flz-detail-box {
    background: white !important;
    border-radius: 12px !important;
    padding: 25px !important;
    margin-top: 20px !important;
    border: 2px solid #000066 !important;
    box-shadow: 0 4px 15px rgba(0,0,0,0.05) !important;
  }
  .flz-page-wrapper .flz-detail-header {
    display: flex !important;
    justify-content: space-between !important;
    align-items: center !important;
    border-bottom: 1px solid #eee !important;
    padding-bottom: 10px !important;
    margin-bottom: 15px !important;
  }
  .flz-page-wrapper .flz-close-detail {
    background: none !important;
    border: none !important;
    color: #ff0055 !important;
    font-weight: bold !important;
    cursor: pointer !important;
  }

  /* HERO CARD */
  .flz-page-wrapper .flz-hero-card {
    background: white !important;
    border-radius: 12px !important;
    padding: 25px !important;
    box-shadow: 0 4px 15px rgba(0,0,0,0.02) !important;
    margin-bottom: 25px !important;
    margin-top: 10px !important;
    width: 100% !important;
  }

  .flz-page-wrapper .flz-project-status {
    background: #0e056d !important;
    color: white !important;
    display: inline-flex !important;
    align-items: center !important;
    padding: 5px 14px !important;
    border-radius: 20px !important;
    font-size: 10px !important;
    font-weight: 800 !important;
    margin-bottom: 15px !important;
    letter-spacing: 0.5px !important;
  }

  .flz-page-wrapper .flz-project-status::before {
    content: "" !important;
    width: 8px !important;
    height: 8px !important;
    background: #ccff00 !important;
    border-radius: 50% !important;
    margin-right: 8px !important;
  }

  .flz-page-wrapper .flz-hero-main {
    display: flex !important;
    justify-content: space-between !important;
    align-items: center !important;
  }

  .flz-page-wrapper .flz-hero-title h1 {
    color: #111111 !important;
    font-size: 32px !important;
    margin: 0 !important;
    font-weight: 900 !important;
    letter-spacing: -0.5px !important;
  }

  .flz-page-wrapper .flz-hero-title p {
    color: #7c7c9c !important;
    font-size: 13px !important;
    margin: 8px 0 0 0 !important;
  }

  .flz-page-wrapper .flz-collab-card {
    border: 1px solid #eeeeee !important;
    padding: 10px 15px !important;
    border-radius: 10px !important;
    display: flex !important;
    align-items: center !important;
    gap: 12px !important;
    background: #fafafa !important;
  }

  .flz-page-wrapper .flz-collab-info span { font-size: 11px !important; display: block !important; color: #888 !important; }
  .flz-page-wrapper .flz-collab-info strong { font-size: 13px !important; color: #111 !important; }

  .flz-page-wrapper .flz-avatar-circle {
    width: 35px !important;
    height: 35px !important;
    border-radius: 50% !important;
    overflow: hidden !important;
  }
  .flz-page-wrapper .flz-avatar-circle img {
    width: 100% !important;
    height: 100% !important;
    object-fit: cover !important;
  }

  /* STEPPER */
  .flz-page-wrapper .flz-stepper-card {
    background: white !important;
    border-radius: 12px !important;
    padding: 30px 40px !important;
    box-shadow: 0 4px 15px rgba(0,0,0,0.02) !important;
    margin-bottom: 25px !important;
    width: 100% !important;
  }

  .flz-page-wrapper .flz-stepper {
    display: flex !important;
    justify-content: space-between !important;
    position: relative !important;
  }

  .flz-page-wrapper .flz-stepper::before {
    content: "" !important;
    position: absolute !important;
    top: 20px !important;
    left: 5% !important;
    right: 5% !important;
    height: 3px !important;
    background: #0055ff !important;
    z-index: 1 !important;
  }

  .flz-page-wrapper .flz-step {
    position: relative !important;
    z-index: 2 !important;
    text-align: center !important;
    width: 100px !important;
  }

  .flz-page-wrapper .flz-step-icon {
    width: 40px !important;
    height: 40px !important;
    background: white !important;
    border: 3px solid #0055ff !important;
    color: #0055ff !important;
    border-radius: 50% !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    margin: 0 auto 10px !important;
    font-weight: 800 !important;
    font-size: 14px !important;
  }

  .flz-page-wrapper .flz-step.completed .flz-step-icon {
    background: #000066 !important;
    border-color: #000066 !important;
    color: white !important;
  }

  .flz-page-wrapper .flz-step.active .flz-step-icon {
    background: white !important;
    border: 3px solid #0055ff !important;
    color: #0055ff !important;
    box-shadow: 0 0 10px rgba(0, 85, 255, 0.3) !important;
  }

  .flz-page-wrapper .flz-step.todo .flz-step-icon {
    background: white !important;
    border: 3px solid #dddddd !important;
    color: #999999 !important;
  }

  .flz-page-wrapper .flz-step p { font-size: 11px !important; font-weight: 700 !important; color: #0055ff !important; margin: 0 !important; }
  .flz-page-wrapper .flz-step.completed p { color: #000066 !important; }
  .flz-page-wrapper .flz-step.todo p { color: #999999 !important; }

  /* FINAL PROJECT */
  .flz-page-wrapper .flz-final-project-card {
    background: #000066 !important;
    border-radius: 12px !important;
    padding: 30px !important;
    color: white !important;
    margin-bottom: 35px !important;
    box-shadow: 0 4px 15px rgba(0,0,0,0.05) !important;
    width: 100% !important;
  }

  .flz-page-wrapper .flz-final-project-card h2 {
    font-size: 20px !important;
    font-weight: 800 !important;
    margin-top: 0 !important;
    margin-bottom: 20px !important;
  }

  .flz-page-wrapper .flz-file-download-container {
    display: flex !important;
    gap: 20px !important;
    margin-bottom: 25px !important;
  }

  .flz-page-wrapper .flz-file-box {
    background: white !important;
    color: black !important;
    flex: 1 !important;
    padding: 15px 20px !important;
    border-radius: 8px !important;
    display: flex !important;
    justify-content: space-between !important;
    align-items: center;
  }

  .flz-page-wrapper .flz-file-info h4 {
    margin: 0 !important;
    font-size: 13px !important;
    font-weight: 800 !important;
  }

  .flz-page-wrapper .flz-file-info span {
    font-size: 10px !important;
    color: #888 !important;
  }

  .flz-page-wrapper .flz-download-btn {
    color: #333 !important;
    font-size: 14px !important;
    cursor: pointer !important;
  }

  .flz-page-wrapper .flz-action-buttons {
    display: flex !important;
    justify-content: center !important;
    gap: 15px !important;
  }

  .flz-page-wrapper .flz-btn {
    padding: 10px 30px !important;
    border-radius: 8px !important;
    font-size: 12px !important;
    font-weight: 800 !important;
    border: none !important;
    cursor: pointer !important;
    min-width: 120px !important;
  }

  .flz-page-wrapper .flz-btn-revisi {
    background: white !important;
    color: black !important;
  }

  .flz-page-wrapper .flz-btn-approve {
    background: #ccff00 !important;
    color: black !important;
  }

  /* WORK PROJECT SECTION */
  .flz-page-wrapper .flz-work-section {
    width: 100% !important;
  }

  .flz-page-wrapper .flz-work-title {
    color: #000066 !important;
    font-size: 22px !important;
    font-weight: 900 !important;
    margin-bottom: 15px !important;
  }

  .flz-page-wrapper .flz-tabs {
    border-bottom: 2px solid #e2e8f0 !important;
    margin-bottom: 20px !important;
    display: flex !important;
    gap: 40px !important;
  }

  .flz-page-wrapper .flz-tab {
    padding-bottom: 12px !important;
    font-size: 11px !important;
    font-weight: 800 !important;
    cursor: pointer !important;
    color: #94a3b8 !important;
    position: relative !important;
  }

  .flz-page-wrapper .flz-tab.active {
    color: #000066 !important;
  }

  .flz-page-wrapper .flz-tab.active::after {
    content: "" !important;
    position: absolute !important;
    bottom: -2px !important;
    left: 0 !important;
    width: 100% !important;
    height: 2px !important;
    background: #000066 !important;
  }

  /* PROJECT CARDS */
  .flz-page-wrapper .flz-project-list {
    display: flex !important;
    flex-direction: column !important;
    gap: 12px !important;
  }

  .flz-page-wrapper .flz-project-card {
    background: white !important;
    border-radius: 8px !important;
    padding: 18px 24px !important;
    display: flex !important;
    justify-content: space-between !important;
    align-items: center !important;
    box-shadow: 0 2px 8px rgba(0,0,0,0.01) !important;
    border: 1px solid #edf2f7 !important;
  }

  .flz-page-wrapper .flz-card-left { flex: 1 !important; }

  .flz-page-wrapper .flz-card-left h3 {
    font-size: 14px !important;
    margin: 0 !important;
    color: #1a202c !important;
    display: flex !important;
    align-items: center !important;
    gap: 8px !important;
    font-weight: 800 !important;
  }

  .flz-page-wrapper .flz-tag-small {
    font-size: 9px !important;
    background: #edf2f7 !important;
    color: #718096 !important;
    padding: 2px 6px !important;
    border-radius: 4px !important;
    font-weight: 600 !important;
  }

  .flz-page-wrapper .flz-card-left p {
    font-size: 11px !important;
    color: #7c7c9c !important;
    margin: 6px 0 12px !important;
  }

  .flz-page-wrapper .flz-progress-container {
    display: flex !important;
    align-items: center !important;
    gap: 12px !important;
    font-size: 10px !important;
    color: #718096 !important;
    font-weight: 700 !important;
  }

  .flz-page-wrapper .flz-bar {
    width: 120px !important;
    height: 5px !important;
    background: #edf2f7 !important;
    border-radius: 3px !important;
    overflow: hidden !important;
  }

  .flz-page-wrapper .flz-fill { height: 100% !important; }

  .flz-page-wrapper .flz-card-right {
    display: flex !important;
    align-items: center !important;
    gap: 25px !important;
  }

  .flz-page-wrapper .flz-card-date {
    font-size: 11px !important;
    color: #7c7c9c !important;
    text-align: right !important;
  }

  .flz-page-wrapper .flz-card-date span {
    display: block !important;
    font-size: 9px !important;
    color: #a0aec0 !important;
  }

  .flz-page-wrapper .flz-team-avatars { display: flex !important; align-items: center !important; }

  .flz-page-wrapper .flz-team-avatars img {
    width: 24px !important;
    height: 24px !important;
    border-radius: 50% !important;
    border: 2px solid white !important;
    margin-left: -6px !important;
  }

  .flz-page-wrapper .flz-status-pill {
    padding: 6px 12px !important;
    border-radius: 6px !important;
    font-size: 9px !important;
    font-weight: 800 !important;
    text-decoration: none !important;
    letter-spacing: 0.5px !important;
    text-align: center !important;
    min-width: 80px !important;
    display: inline-block !important;
  }

  /* MODAL */
  .flz-modal-overlay {
    position: fixed !important;
    top: 0 !important; left: 0 !important;
    width: 100% !important; height: 100% !important;
    background: rgba(0,0,0,0.5) !important;
    display: flex !important;
    justify-content: center !important;
    align-items: center !important;
    z-index: 99999 !important;
    opacity: 0 !important;
    pointer-events: none !important;
    transition: opacity 0.3s ease !important;
  }

  .flz-modal-overlay.show {
    opacity: 1 !important;
    pointer-events: auto !important;
  }

  .flz-modal-content {
  width: 100% !important;
  max-width: 420px !important;
  background: white !important;
  border-radius: 16px !important;
  padding: 35px 25px 25px !important;
  box-sizing: border-box !important;
  text-align: center !important;
  box-shadow: 0 10px 40px rgba(0,0,0,0.25) !important;
  transform: scale(1) !important;
  transition: all 0.3s ease !important;
  position: relative !important;
  z-index: 100000 !important;
  }

  .flz-modal-title {
  font-size: 28px !important;
  font-weight: 800 !important;
  margin-bottom: 10px !important;
  color: #111 !important;
}

.flz-modal-desc {
  font-size: 16px !important;
  color: #666 !important;
  margin-bottom: 20px !important;
}

.flz-stars-container {
  display: flex !important;
  justify-content: center !important;
  gap: 8px !important;
  margin-bottom: 20px !important;
}

.flz-stars-container i {
  font-size: 28px !important;
  color: #ccc !important;
  cursor: pointer !important;
}

.flz-stars-container i.selected {
  color: gold !important;
}

.flz-feedback-textarea {
  width: 100% !important;
  min-height: 100px !important;
  border: 1px solid #ddd !important;
  border-radius: 10px !important;
  padding: 12px !important;
  resize: none !important;
  margin-bottom: 20px !important;
  font-family: inherit !important;
}

.flz-modal-action-btn {
  background: #ccff00 !important;
  color: black !important;
  border: none !important;
  padding: 12px 24px !important;
  border-radius: 10px !important;
  font-weight: 800 !important;
  cursor: pointer !important;
}

.flz-modal-close-btn {
  position: absolute !important;
  top: 10px !important;
  right: 15px !important;
  background: none !important;
  border: none !important;
  font-size: 22px !important;
  cursor: pointer !important;
}

.flz-success-icon-circle {
  width: 70px !important;
  height: 70px !important;
  border-radius: 50% !important;
  background: #ccff00 !important;
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  margin: 0 auto 20px !important;
}

.flz-success-icon-circle i {
  font-size: 30px !important;
  color: black !important;
}
`;

const STEPS = [
  { id: 1, label: "Request" },
  { id: 2, label: "In Progress" },
  { id: 3, label: "Review" },
  { id: 4, label: "Completed" },
];

const FILES = [
  { name: "UI/UX Project", type: "ZIP File" },
  { name: "Assets", type: "ZIP File" },
];

const PROJECTS = [
  {
    id: "coffee",
    title: "MOBILE APP COFFEE",
    tag: "MOBILE",
    desc: "Developing a coffee ordering and delivery service system application.",
    progress: 25,
    deadline: "Dec 30, 2025",
    avatars: [1, 2, 3],
    status: "IN PROGRESS",
    statusType: "in-progress",
    category: "ONGOING",
    isGlobal: true,
  },
  {
    id: "p1",
    title: "CLOUDSCALE AI INTERFACE",
    tag: "UI/UX",
    desc: "Developing a data-heavy dashboard for enterprise AI monitoring.",
    progress: 65,
    deadline: "Dec 12, 2025",
    avatars: [11, 12],
    status: "IN PROGRESS",
    statusType: "in-progress",
    category: "ONGOING",
  },
  {
    id: "p2",
    title: "Z-CRYPT WALLET DESIGN",
    tag: "MOBILE",
    desc: "Designing a secure and minimal crypto wallet for mobile platforms.",
    progress: 30,
    deadline: "Jan 05, 2026",
    avatars: [21],
    status: "NEED REVISION",
    statusType: "revision",
    category: "ONGOING",
  },
  {
    id: "p3",
    title: "E-MOTION AD CAMPAIGN",
    tag: "3D Animation",
    desc: "Global motion graphics campaign for an electric vehicle startup.",
    progress: 100,
    deadline: "Dec 01, 2025",
    avatars: [31, 32],
    localStorage: "4",
    status: "COMPLETED",
    statusType: "completed",
    category: "COMPLETED",
  },
];

function getStepProgress(step) {
  if (step === 4) return 100;
  if (step === 3) return 80;
  if (step === 2) return 60;
  return 25;
}

function getStepStatus(step) {
  if (step === 4) {
    return { status: "COMPLETED", statusType: "completed" };
  }

  return { status: "IN PROGRESS", statusType: "in-progress" };
}

function getProjectDisplay(project, currentStep) {
  if (!project?.isGlobal) {
    return {
      progress: project.progress,
      status: project.status,
      statusType: project.statusType,
    };
  }

  return {
    progress: getStepProgress(currentStep),
    ...getStepStatus(currentStep),
  };
}

function Stepper({ currentStep }) {
  const getStepClass = (id) => {
    if (id === 4) {
      if (currentStep === 4) return "completed";
      return "todo";
    }

    if (id < currentStep) return "completed";
    if (id === currentStep) return "active";
    return "todo";
  };

  return (
    <div className="flz-stepper">
      {STEPS.map(({ id, label }) => {
        const cls = getStepClass(id);
        return (
          <div key={id} className={`flz-step ${cls}`}>
            <div className="flz-step-icon">{getIcon(id, cls)}</div>
            <p>{label}</p>
          </div>
        );
      })}
    </div>
  );
}

function ProjectCard({ project, progress, status, statusType, onClick }) {
  const getFillClass = (type) => {
    if (type === "revision") return " revision-fill";
    if (type === "completed") return " completed-fill";
    return " in-progress-fill";
  };

  return (
    <div
      className="flz-project-card"
      onClick={onClick}
      style={{ cursor: "pointer" }}
    >
      <div className="flz-card-left">
        <h3>
          {project.title} <span className="flz-tag-small">{project.tag}</span>
        </h3>
        <p>{project.desc}</p>
        <div className="flz-progress-container">
          <div className="flz-bar">
            <div
              className={`flz-fill${getFillClass(statusType)}`}
              style={{ width: `${progress}%` }}
            />
          </div>
          <span>{progress}% Done</span>
        </div>
      </div>
      <div className="flz-card-right">
        <div className="flz-card-date">
          <span>Deadline</span>
          {project.deadline}
        </div>
        <div className="flz-team-avatars">
          {project.avatars.map((img) => (
            <img
              key={img}
              src={`https://i.pravatar.cc/30?img=${img}`}
              alt="user"
            />
          ))}
        </div>
        <span className={`flz-status-pill ${statusType}`}>{status}</span>
      </div>
    </div>
  );
}

function Modal({
  show,
  modalState,
  onClose,
  onAction,
  onStarClick,
  feedback,
  onFeedbackChange,
}) {
  const isSuccess = modalState === "success";

  return (
    <div className={`flz-modal-overlay${show ? " show" : ""}`}>
      <div className={`flz-modal-content state-${modalState}`}>
        <button className="flz-modal-close-btn" onClick={onClose}>
          &times;
        </button>

        {isSuccess && (
          <div className="flz-success-icon-circle">
            <i className="fas fa-check"></i>
          </div>
        )}

        <h3 className="flz-modal-title">
          {isSuccess ? "Project Completed" : "Rate Your Experience"}
        </h3>

        <button className="flz-modal-action-btn" onClick={onAction}>
          {isSuccess ? "Great!" : "Submit"}
        </button>
      </div>
    </div>
  );
}

export default function FreeLanZDashboard({
  onChangePage,
  currentPage,
  isRated: propsIsRated,
}) {
  const [activeTab, setActiveTab] = useState("ONGOING");
  const [selectedProject, setSelectedProject] = useState(PROJECTS[0]);
  const [globalStep, setGlobalStep] = useState(1);
  const [badgeText, setBadgeText] = useState("PROJECT ON TRACK");
  const [modalShow, setModalShow] = useState(false);
  const [modalShown, setModalShown] = useState(false);
  const [modalState, setModalState] = useState("success");
  const [stars, setStars] = useState(0);
  const [feedback, setFeedback] = useState("");

  const [isRated, setIsRated] = useState(
    () => propsIsRated || !!localStorage.getItem("isProjectRated"),
  );

  useEffect(() => {
    setIsRated(propsIsRated || !!localStorage.getItem("isProjectRated"));
  }, [propsIsRated]);

  const applyStep = (step) => {
    setGlobalStep(step);
    if (step === 4) {
      setBadgeText("PROJECT COMPLETED");
      const isSpecialProject = selectedProject?.isGlobal;
      const isRatedAlready =
        isRated || localStorage.getItem("isProjectRated") === "true";

      if (isSpecialProject && !isRatedAlready) {
        setTimeout(() => {
          setModalShow(true);
          setModalShown(true);
          setModalState("success");
          setStars(0);
          setFeedback("");
        }, 400);
      } else {
        setModalShow(false);
        setModalShown(false);
      }
    } else {
      setBadgeText("PROJECT ON TRACK");
      setModalShow(false);
      setModalShown(false);
    }
  };

  useEffect(() => {
    const savedStep = parseInt(localStorage.getItem("projectStep") || "1");
    applyStep(savedStep);
  }, []);

  useEffect(() => {
    const handler = (e) => {
      if (e.key === "projectStep" && e.newValue) {
        applyStep(parseInt(e.newValue));
      }
    };
    window.addEventListener("storage", handler);
    return () => window.removeEventListener("storage", handler);
  }, [selectedProject, isRated]);

  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href =
      "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css";
    document.head.appendChild(link);
    return () => document.head.removeChild(link);
  }, []);

  useEffect(() => {
    // Cek apakah proyek yang dipilih adalah yang sudah dinilai
    const ratingStatus = localStorage.getItem("isProjectRated") === "true";
    setIsRated(ratingStatus);
  }, [selectedProject]);

  const handleModalAction = () => {
    if (modalState === "success") {
      // Jika tombol "Great!" diklik setelah sukses
      if (onChangePage) {
        onChangePage("rating");
      }
    } else {
      // Logika saat user submit rating
      localStorage.setItem("isProjectRated", "true");
      setIsRated(true); // Update state agar stepper langsung tercentang
      setModalShow(false);
    }
  };

  const getActiveStepperStep = () => {
    if (!selectedProject) return 1;
    if (selectedProject.isGlobal) return globalStep;

    if (
      selectedProject.status === "COMPLETED" ||
      selectedProject.progress === 100
    )
      return 4;
    if (selectedProject.status === "NEED REVISION") return 2;
    if (selectedProject.progress >= 70) return 3;
    if (selectedProject.progress > 0) return 2;
    return 1;
  };

  const currentStep = getActiveStepperStep();
  const selectedProjectDisplay = getProjectDisplay(
    selectedProject,
    currentStep,
  );
  const handleCloseModal = () => setModalShow(false);

  return (
    <div className="flz-page-wrapper">
      <style>{styles}</style>

      {/* HEADER */}
      <header className="flz-header">
        <nav className="flz-navbar">
          <div className="flz-logo">FreeLanZ</div>
          <ul className="flz-nav-links">
            <li>
              <a
                href="#explore"
                className={currentPage === "explore" ? "active" : ""}
                onClick={(e) => {
                  e.preventDefault();
                  onChangePage?.("explore");
                }}
              >
                EXPLORE
              </a>
            </li>
            <li>
              <a
                href="#chat"
                className={currentPage === "chat" ? "active" : ""}
                onClick={(e) => {
                  e.preventDefault();
                  onChangePage?.("chat");
                }}
              >
                CHAT
              </a>
            </li>
            <li>
              <a
                href="#project"
                className={currentPage === "project" ? "active" : ""}
                onClick={(e) => {
                  e.preventDefault();
                  onChangePage?.("project");
                }}
              >
                PROJECT
              </a>
            </li>
          </ul>
          <div className="flz-user-profile">
            <span>LINATA SATORO</span>
            <div className="flz-user-icon">
              <i className="fas fa-user"></i>
            </div>
          </div>
        </nav>
      </header>

      {/* MAIN CONTENT */}
      <div className="flz-container">
        {/* HERO CARD (DINAMIS MENGIKUTI SELECTION) */}
        <div className="flz-hero-card">
          <div className="flz-project-status">
            {selectedProject?.isGlobal
              ? badgeText
              : `STATUS: ${selectedProject?.status}`}
          </div>
          <div className="flz-hero-main">
            <div className="flz-hero-title">
              <h1>
                {selectedProject ? selectedProject.title : "MOBILE APP COFFEE"}
              </h1>
              <p>Project #FLZ-2024-001 • Last Update: 10m ago</p>
            </div>
            <div className="flz-collab-card">
              <div className="flz-collab-info">
                <span>Collaboration with</span>
                <strong>
                  {selectedProject?.isGlobal
                    ? "Elena Visions"
                    : "External Client"}
                </strong>
              </div>
              <div className="flz-avatar-circle">
                <img
                  src={`https://i.pravatar.cc/40?img=${selectedProject?.avatars[0] || 32}`}
                  alt="User Avatar"
                />
              </div>
            </div>
          </div>
        </div>

        {/* STEPPER CARD */}
        <div className="flz-stepper-card">
          <Stepper
            currentStep={currentStep}
            isRated={currentStep === 4 && isRated}
          />
        </div>
        {/* FINAL PROJECT CARD (DAPAT DISESUAIKAN ATAU DISIPATKAN KHUSUS KOPI) */}
        <div className="flz-final-project-card">
          <h2>Final Project Documentation</h2>
          <div className="flz-file-download-container">
            {FILES.map((file) => (
              <div className="flz-file-box" key={file.name}>
                <div className="flz-file-info">
                  <h4>{file.name}</h4>
                  <span>{file.type}</span>
                </div>
                <div className="flz-download-btn">
                  <i className="fas fa-download"></i>
                </div>
              </div>
            ))}
          </div>
          <div className="flz-action-buttons">
            <button className="flz-btn flz-btn-revisi">Revisi</button>
            <button className="flz-btn flz-btn-approve">
              <i className="fas fa-check"></i> Approve
            </button>
          </div>
        </div>

        {/* WORK PROJECT */}
        <div className="flz-work-section">
          <div className="flz-work-title">WORK PROJECT</div>
          <div className="flz-tabs">
            <div
              className={`flz-tab${activeTab === "ONGOING" ? " active" : ""}`}
              onClick={() => setActiveTab("ONGOING")}
            >
              ONGOING ({PROJECTS.filter((p) => p.category === "ONGOING").length}
              )
            </div>
            <div
              className={`flz-tab${activeTab === "COMPLETED" ? " active" : ""}`}
              onClick={() => setActiveTab("COMPLETED")}
            >
              COMPLETED (
              {PROJECTS.filter((p) => p.category === "COMPLETED").length})
            </div>
          </div>

          <div className="flz-project-list">
            {PROJECTS.filter((p) => p.category === activeTab).map((p) => {
              const dynamicProject = getProjectDisplay(p, currentStep);
              return (
                <ProjectCard
                  key={p.id}
                  project={p}
                  progress={dynamicProject.progress}
                  status={dynamicProject.status}
                  statusType={dynamicProject.statusType}
                  onClick={() => setSelectedProject(p)}
                />
              );
            })}
          </div>

          {selectedProject && (
            <div className="flz-detail-box">
              <div className="flz-detail-header">
                <h2
                  style={{
                    margin: 0,
                    color: "#000066",
                    fontSize: "18px",
                    fontWeight: "900",
                  }}
                >
                  DETAIL: {selectedProject.title}
                </h2>
                <button
                  className="flz-close-detail"
                  onClick={() => setSelectedProject(null)}
                >
                  [X]
                </button>
              </div>
              <p style={{ fontSize: "13px", color: "#555" }}>
                {selectedProject.desc}
              </p>
              <div
                style={{
                  display: "flex",
                  gap: "20px",
                  fontSize: "12px",
                  marginTop: "15px",
                }}
              >
                <div>
                  <strong>Status:</strong>{" "}
                  {selectedProjectDisplay.status || "IN PROGRESS"}
                </div>
                <div>
                  <strong>Progress:</strong> {selectedProjectDisplay.progress}%
                  Done
                </div>
                <div>
                  <strong>Deadline:</strong> {selectedProject.deadline}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* MODAL */}
      <Modal
        show={modalShow}
        modalState={modalState}
        onClose={handleCloseModal}
        onAction={handleModalAction}
        stars={stars}
        onStarClick={setStars}
        feedback={feedback}
        onFeedbackChange={setFeedback}
      />
    </div>
  );
}
