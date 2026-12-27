import { useState } from 'react'
import './App.css'

const  activities = [
  { icon: "🧩",
    title: "Memory Match",
    description: "Match familiar pictures and exercise visual memory.",
    duration: "5 min",
    color: "peach",
  },
  {
    icon: "🔢",
    title: "Sequence Recall",
    description: "Recall a sequence of numbers or symbols in the correct order.",
    duration: "10 min",
    color: "lavender"
  },
  {
    icon: "🌻",
    title: "Object Recall",
    description: "Remember and recall a list of objects or items.",
    duration: "7 min",
    color: "yellow"
  },
];

const navigation = [
  { icon: "🏠", title: "Home" },
  { icon: "♡", title: "Memories" },
  { icon: "✿", title: "Activities" },
  { icon: "▤", title: "Stories" },
  { icon: "☀", title: "Daily Moments" },
];

function App() {
  const [mode, setMode] = useState("participant")
  const [activePage, setActivePage] = useState("Home")

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">✿</div>
          <div>
            <h1>mindgarden</h1>
            <p>A little care, every day</p>
          </div>
        </div>
          <div className="profile-card">
            <div className="avatar">🌷</div>
            <div>
              <strong>Welcome back!</strong>
              <p>Your garden is growing</p>
            </div>
          </div>
          <p className="nav-heading">YOUR SPACE</p>
          <nav className="navigation">
            {navigation.map((item) => (
              <button
                key={item.title}
                className={'nav-item ' + (activePage === item.title ? "active" : "")}
                onClick={() => setActivePage(item.title)}
              >
                <span className="nav-icon">{item.icon}</span>
                {item.title}
              </button>
            ))}
          </nav>
          <div className="sidebar-bottom">
            <div className="garden-note">
              <span>🌱</span>
              <strong>Small steps matter.</strong>
              <p>Every moment spent here is a moment well spent.</p>
            </div>
            <p className="sidebar-footer">Made with care ♡  © 2026 MindGarden. All rights reserved.</p>
        </div>
        </aside>
      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb">
            My Garden <span>/</span> {activePage}
          </div>

          <div className="topbar-right">
            <span className="today-label">A lovely day to grow 🌿 </span>
            <button className="profile-button">A</button>
          </div>
        </header>
        <div className="page-container">
          <section className="welcome-section">
            <div>
              <p className="eyebrow">YOUR PERSONAL GARDEN</p>
              <h2>
                A little sunshine,
                <br />
                a little growth. <span>☀️</span>
              </h2>
              <p className="welcome-description">
                Welcome to your happy place. Take your time, explore and enjoy the little things today.
              </p>
            </div>
            <div className="welcome-illustration">
              <div className="sun">☀</div>
              <div className="flower flower-one">🌼</div>
              <div className="flower flower-two">🌷</div>
              <div className="flower flower-three">🌸</div>
              <div className="leaf">🍃</div>
            </div>
          </section>
          <section className="mode-section">
            <div>
              <h3>Your space, your way</h3>
              <p>Choose how you would like to explore MindGarden.</p>
            </div>
            <div className="mode-switch">
              <button
                className={mode === "participant" ? "selected" : ""}
                onClick={() => setMode("participant")}
              >
                🌷 Participant
              </button>
              <button
                className={mode === "caregiver" ? "selected" : ""}
                onClick={() => setMode("caregiver")}
              >
                🌸 Caregiver
              </button>
            </div>
          </section>

          {mode ==="participant" ? (
            <>
              <section className="daily-card">
                <div className="daily-icon">🌻</div>
                <div className="daily-text">
                  <span className="section-tag">A GENTLE REMINDER</span>
                  <h3>Make today your own </h3>
                  <p>
                    There's no rush. Pick an activity, revisit a memory, or simply enjoy your time here. Every moment is a chance to nurture your mind and spirit.
                  </p>
                </div>
                <div className="daily-decoration">🌿</div>
              </section>
              <section className="activities-section">
                <div className="section-header">
                  <div>
                    <p className="eyebrow">EXPLORE AND ENJOY</p>
                    <h3>Something fun for today</h3>
                  </div>
                  <button
                    className="text-button"
                    onClick={() => setActivePage("Activities")}
                  >
                    View all →
                  </button>
                </div>
                <div className="activity-grid">
                    {activities.map((activity) => (
                      <article 
                        className={'activity-card ' + activity.color}
                        key={activity.title}
                      >
                        <div className="activity-icon">{activity.icon}</div>
                        <span className="duration">
                          ◷ {activity.duration}
                        </span>
                        <h4>{activity.title}</h4>
                        <p>{activity.description}</p>
                        <button 
                          className="play-button"
                          onClick={() => setActivePage("Activities")}
                        >
                          Let's begin →
                        </button>
                      </article>
                    ))}
                </div>    
              </section>
              <section className="bottom-grid">
                <article className="memory-card">
                  <div className="small-card-icon">📷</div>
                  <div>
                    <p className="eyebrow">YOUR PRECIOUS MEMORIES</p>
                    <h3>Revisit your favorite moments</h3>
                    <p>
                      Take a stroll down memory lane and relive the moments that bring you joy. Your memories are a treasure trove of happiness.
                    </p>
                    <button onClick={() => setActivePage("Memories")}>
                      Explore Memories →
                    </button>
                  </div>
                </article>
                <article className="story-card">
                  <div className="small-card-icon">📖</div>
                  <div>
                    <p className="eyebrow">YOUR PERSONAL STORIES</p>
                    <h3>Let's turn a page.</h3>
                    <p>Discover familiar stories and lovely moments.</p>
                    <button onClick={() => setActivePage("Stories")}>
                      Read a story →
                    </button>
                  </div>
                </article>
              </section>
            </>
          ) : (
            <section className="caregiver-panel">
              <div className="daily-icon">💚</div>
              <p className="eyebrow">CAREGIVER'S SPACE</p>
              <h3>A little support goes a long way</h3>
              <p>
                This space will help caregivers organise memories, prepare activities and support meaningful moments.
              </p>
              <div className="caregiver-actions">
                <button onClick={() => setActivePage("Memories")}>
                  Manage Memories → 
                </button>
                <button onClick={() => setActivePage("Activities")}>
                  Manage Activities →  
              </button>
              </div>
            </section>
          )}
      <footer className="page-footer">
      <span>mindgarden</span>
      <span>Growing together, one day at a time ♡</span>
      </footer>
    </div>
  </main>
  </div>
    
  );
}

export default App
