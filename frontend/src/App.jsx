import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useDragControls } from "framer-motion";
import {
  BarChart3,
  Brain,
  CheckCircle2,
  ChevronRight,
  CircleDot,
  Code2,
  FolderKanban,
  LayoutDashboard,
  Loader2,
  Lock,
  Maximize2,
  MessageSquareText,
  Minus,
  Power,
  Search,
  Sparkles,
  TerminalSquare,
  UserRoundSearch,
  X,
} from "lucide-react";
import {
  Bar,
  BarChart,
  PolarAngleAxis,
  PolarGrid,
  Radar as RadarShape,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { getGithubProfile } from "./api/github";
import "./App.css";

const bootLines = [
  "Powering Pulse kernel",
  "Loading intelligence drivers",
  "Mounting repository index",
  "Syncing developer graph",
  "Calibrating recruiter model",
  "Rendering Pulse OS desktop",
];

const apps = [
  { id: "overview", title: "Mission Control", icon: LayoutDashboard },
  { id: "dna", title: "Developer DNA", icon: Brain },
  { id: "analytics", title: "Analytics", icon: BarChart3 },
  { id: "projects", title: "Projects", icon: FolderKanban },
  { id: "recruiter", title: "Recruiter", icon: UserRoundSearch },
  { id: "interview", title: "Interview Mode", icon: MessageSquareText },
  { id: "ai", title: "AI Report", icon: Sparkles },
  { id: "terminal", title: "Terminal", icon: TerminalSquare },
];

const windowLayouts = {
  overview: { width: 880, x: -120, y: 18 },
  analytics: { width: 820, x: 80, y: 46 },
  terminal: { width: 760, x: 130, y: 94 },
  dna: { width: 620, x: -190, y: 62 },
  projects: { width: 760, x: 92, y: 52 },
  recruiter: { width: 640, x: -160, y: 76 },
  interview: { width: 780, x: 20, y: 38 },
  ai: { width: 720, x: 120, y: 70 },
};

function App() {
  const [screen, setScreen] = useState("login");
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState("");

  async function analyze(username) {
    const cleanUsername = username.trim();
    if (!cleanUsername) return;

    setError("");
    setScreen("boot");
    const bootDelay = new Promise((resolve) => setTimeout(resolve, 4200));

    try {
      const [data] = await Promise.all([getGithubProfile(cleanUsername), bootDelay]);
      setProfile(data);
      setScreen("desktop");
    } catch (err) {
      setError(err.message || "Pulse could not complete the scan.");
      setScreen("login");
    }
  }

  return (
    <AnimatePresence mode="wait">
      {screen === "login" && <LoginScreen key="login" onAnalyze={analyze} error={error} />}
      {screen === "boot" && <BootScreen key="boot" />}
      {screen === "desktop" && profile && (
        <PulseDesktop key="desktop" profile={profile} onShutdown={() => setScreen("login")} />
      )}
    </AnimatePresence>
  );
}

function LoginScreen({ onAnalyze, error }) {
  const [username, setUsername] = useState("");

  function submit(event) {
    event.preventDefault();
    onAnalyze(username);
  }

  return (
    <motion.main className="osScreen loginScreen" exit={{ opacity: 0 }} transition={{ duration: 0.45 }}>
      <AuroraBackground />
      <section className="loginPanel">
        <motion.div
          className="loginOrb"
          initial={{ scale: 0.82, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <Lock size={34} />
        </motion.div>
        <motion.h1 initial={{ y: 18, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
          Pulse OS
        </motion.h1>
        <motion.p initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }}>
          Sign in with a developer handle to launch the intelligence desktop.
        </motion.p>
        <motion.form
          className="loginForm"
          onSubmit={submit}
          initial={{ y: 14, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div className="loginInput">
            <Search size={19} />
            <input
              autoFocus
              autoComplete="off"
              placeholder="Enter GitHub Username"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
            />
            <button type="submit">
              Boot
              <ChevronRight size={18} />
            </button>
          </div>
          {error && <span className="errorText">{error}</span>}
        </motion.form>
      </section>
    </motion.main>
  );
}

function BootScreen() {
  const [line, setLine] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setLine((value) => Math.min(value + 1, bootLines.length - 1)), 620);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.main
      className="osScreen bootScreen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
    >
      <AuroraBackground />
      <section className="bootCard">
        <div className="bootLogo">
          <Loader2 size={42} />
          <strong>PULSE</strong>
        </div>
        <div className="bootLines">
          {bootLines.map((item, index) => (
            <motion.div
              key={item}
              className={index <= line ? "bootLine active" : "bootLine"}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: index <= line ? 1 : 0.22, x: 0 }}
            >
              <CheckCircle2 size={16} />
              <span>{item}</span>
            </motion.div>
          ))}
        </div>
        <div className="bootProgress">
          <motion.span
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 4, ease: "easeInOut" }}
          />
        </div>
      </section>
    </motion.main>
  );
}

function PulseDesktop({ profile, onShutdown }) {
  const [activeApps, setActiveApps] = useState(["overview"]);
  const [focusedApp, setFocusedApp] = useState("overview");
  const [time, setTime] = useState("");

  useEffect(() => {
    const tick = () =>
      setTime(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, []);

  function openApp(appId) {
    setActiveApps((items) => (items.includes(appId) ? items : [...items, appId]));
    setFocusedApp(appId);
  }

  function closeApp(appId) {
    setActiveApps((items) => items.filter((item) => item !== appId));
    setFocusedApp((current) => (current === appId ? "overview" : current));
  }

  return (
    <motion.main
      className="osDesktop"
      initial={{ opacity: 0, scale: 1.02 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
    >
      <AuroraBackground />
      <DesktopTopbar profile={profile} time={time} onShutdown={onShutdown} />
      <DesktopIcons openApp={openApp} />
      <DesktopIntelligenceLayer profile={profile} openApp={openApp} />
      <section className="windowStage">
        <AnimatePresence>
          {activeApps.map((appId, index) => (
            <PulseWindow
              key={appId}
              appId={appId}
              profile={profile}
              index={index}
              focused={focusedApp === appId}
              onFocus={() => setFocusedApp(appId)}
              onClose={() => closeApp(appId)}
            />
          ))}
        </AnimatePresence>
      </section>
      <Dock activeApps={activeApps} focusedApp={focusedApp} openApp={openApp} />
    </motion.main>
  );
}

function DesktopTopbar({ profile, time, onShutdown }) {
  return (
    <header className="desktopTopbar">
      <div className="menuBrand">
        <span className="pulseDot" />
        <strong>Pulse OS</strong>
      </div>
      <div className="statusPill">
        <CircleDot size={13} />
        Connected
      </div>
      <div className="topbarProfile">
        <img src={profile.avatar} alt={profile.username} />
        <span>{profile.username}</span>
      </div>
      <time>{time}</time>
      <button type="button" className="powerButton" onClick={onShutdown} aria-label="Shutdown">
        <Power size={16} />
      </button>
    </header>
  );
}

function DesktopIcons({ openApp }) {
  return (
    <aside className="desktopIcons">
      {apps.slice(1).map((app) => {
        const Icon = app.icon;
        return (
          <button type="button" key={app.id} onDoubleClick={() => openApp(app.id)} onClick={() => openApp(app.id)}>
            <span>
              <Icon size={25} />
            </span>
            <em>{app.title}</em>
          </button>
        );
      })}
    </aside>
  );
}

function DesktopIntelligenceLayer({ profile, openApp }) {
  const topLanguages = (profile.languageSeries || []).slice(0, 4);

  return (
    <section className="desktopIntelligence" aria-label="Pulse OS desktop intelligence">
      <motion.div
        className="wallpaperCore"
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.25, duration: 0.8 }}
      >
        <div className="wallpaperRings">
          <span />
          <span />
          <span />
        </div>
        <div className="wallpaperIdentity">
          <span>Pulse AI Command Center</span>
          <h2>{profile.username}</h2>
          <p>{profile.identity}</p>
        </div>
        <button type="button" onClick={() => openApp("ai")}>
          <Sparkles size={17} />
          Open AI Report
        </button>
      </motion.div>

      <motion.aside
        className="signalShelf"
        initial={{ opacity: 0, x: 26 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.35, duration: 0.65 }}
      >
        <div className="shelfHeader">
          <span className="pulseDot" />
          {profile.offlineMode ? "Offline Intelligence" : "Live Intelligence"}
        </div>
        <div className="shelfScore">
          <strong>{profile.score}</strong>
          <span>Score</span>
        </div>
        <div className="shelfMetrics">
          <p>
            <span>{profile.repos}</span>
            Repos
          </p>
          <p>
            <span>{profile.totalStars}</span>
            Stars
          </p>
          <p>
            <span>{profile.followers}</span>
            Followers
          </p>
        </div>
        {profile.offlineMode && (
          <p className="offlineNotice">
            GitHub is rate-limiting requests. Pulse is showing a resilient demo pass until live access resets.
          </p>
        )}
        <div className="languageChips">
          {topLanguages.map((language) => (
            <button type="button" key={language.name} onClick={() => openApp("analytics")}>
              {language.name}
              <span>{language.percent}%</span>
            </button>
          ))}
        </div>
      </motion.aside>
    </section>
  );
}

function PulseWindow({ appId, profile, index, focused, onFocus, onClose }) {
  const app = apps.find((item) => item.id === appId);
  const Icon = app.icon;
  const layout = windowLayouts[appId] || { width: 760, x: index * 34, y: index * 24 };
  const dragControls = useDragControls();
  const [maximized, setMaximized] = useState(false);

  return (
    <motion.article
      className={[
        "pulseWindow",
        appId,
        focused ? "focused" : "",
        maximized ? "maximized" : "",
      ]
        .filter(Boolean)
        .join(" ")}
      style={{
        "--window-width": `${layout.width}px`,
        "--window-left": `calc(50% + ${layout.x + index * 18}px - ${layout.width / 2}px)`,
        "--window-y": `${layout.y + index * 12}px`,
        zIndex: focused ? 16 : index + 6,
      }}
      drag={!maximized}
      dragControls={dragControls}
      dragListener={false}
      dragMomentum={false}
      initial={{ opacity: 0, scale: 0.92, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.92, y: 20 }}
      transition={{ duration: 0.22 }}
      onMouseDown={onFocus}
    >
      <header
        className="windowChrome"
        onPointerDown={(event) => {
          onFocus();
          dragControls.start(event);
        }}
      >
        <div className="windowTraffic" onPointerDown={(event) => event.stopPropagation()}>
          <button type="button" onClick={onClose} aria-label="Close">
            <X size={11} />
          </button>
          <button type="button" onClick={onClose} aria-label="Minimize">
            <Minus size={11} />
          </button>
          <button type="button" onClick={() => setMaximized((value) => !value)} aria-label="Maximize">
            <Maximize2 size={11} />
          </button>
        </div>
        <div className="windowTitle">
          <Icon size={16} />
          <span>{app.title}</span>
        </div>
      </header>
      <div className="windowBody">{renderApp(appId, profile)}</div>
    </motion.article>
  );
}

function renderApp(appId, profile) {
  switch (appId) {
    case "overview":
      return <OverviewApp profile={profile} />;
    case "dna":
      return <DnaApp profile={profile} />;
    case "analytics":
      return <AnalyticsApp profile={profile} />;
    case "projects":
      return <ProjectsApp profile={profile} />;
    case "recruiter":
      return <RecruiterApp profile={profile} />;
    case "interview":
      return <InterviewApp profile={profile} />;
    case "ai":
      return <AiReportApp profile={profile} />;
    case "terminal":
      return <TerminalApp profile={profile} />;
    default:
      return null;
  }
}

function OverviewApp({ profile }) {
  return (
    <div className="overviewApp">
      <section className="profileCore">
        <div className="avatarOrbit">
          <span />
          <span />
          <img src={profile.avatar} alt={profile.username} />
        </div>
        <div>
          <h2>{profile.name}</h2>
          <p>{profile.identity}</p>
          <strong>{profile.score}</strong>
          <small>Developer Intelligence Score</small>
        </div>
      </section>
      <section className="statGrid">
        <StatCard label="Repositories" value={profile.repos} />
        <StatCard label="Stars" value={profile.totalStars} />
        <StatCard label="Followers" value={profile.followers} />
        <StatCard label="Primary" value={profile.primaryLanguage} />
      </section>
      <section className="miniNetwork">
        <h3>Repository Network</h3>
        <RepositoryNetwork nodes={profile.network || []} />
      </section>
    </div>
  );
}

function StatCard({ label, value }) {
  return (
    <div className="statCard">
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  );
}

function DnaApp({ profile }) {
  return (
    <div className="meterApp">
      <h3>Developer DNA</h3>
      {Object.entries(profile.dna || {}).map(([label, value]) => (
        <Meter key={label} label={label} value={value} />
      ))}
      <p className="appNote">Pulse reads this profile as {profile.identity.toLowerCase()}.</p>
    </div>
  );
}

function RecruiterApp({ profile }) {
  return (
    <div className="meterApp">
      <h3>Recruiter Intelligence</h3>
      {Object.entries(profile.recruiter || {}).map(([label, value]) => (
        <Meter key={label} label={label} value={value} />
      ))}
      <div className="verdictBox">
        <Sparkles size={20} />
        <strong>{profile.recommendation}</strong>
      </div>
      <button className="reportButton" type="button">
        Export recruiter brief
      </button>
    </div>
  );
}

function InterviewApp({ profile }) {
  const topProjects = (profile.repositories || []).slice(0, 3);
  const topLanguages = (profile.languageSeries || []).slice(0, 4).map((item) => item.name);

  return (
    <div className="interviewApp">
      <section className="pitchPanel">
        <span>60-second recruiter pitch</span>
        <h3>
          {profile.username} presents as a {profile.identity.toLowerCase()} with a visible strength in{" "}
          {profile.primaryLanguage}.
        </h3>
        <p>
          The profile shows project ownership across {profile.repos} repositories, practical stack breadth
          {topLanguages.length ? ` including ${topLanguages.join(", ")}` : ""}, and enough activity signal
          for a strong technical conversation.
        </p>
      </section>

      <section className="briefGrid">
        <InterviewCard
          title="Best talking points"
          items={[
            `Explain the architecture behind ${topProjects[0]?.name || "the strongest project"}.`,
            `Describe how ${profile.primaryLanguage} shaped the implementation choices.`,
            "Show how repository organization, documentation, and deployment improved over time.",
          ]}
        />
        <InterviewCard
          title="Questions to expect"
          items={[
            "Which project has the cleanest component structure and why?",
            "How would you scale the backend if real users started using it?",
            "What tradeoff did you make between visual polish and maintainability?",
          ]}
        />
        <InterviewCard
          title="Portfolio upgrades"
          items={[
            "Add one short architecture diagram to the top README.",
            "Add screenshots or demo GIFs for the top three projects.",
            "Pin the strongest repositories and make live URLs obvious.",
          ]}
        />
        <InterviewCard
          title="Recruiter lens"
          items={[
            `Recommendation: ${profile.recommendation}.`,
            `Current score: ${profile.score}/100.`,
            `Primary identity: ${profile.identity}.`,
          ]}
        />
      </section>
    </div>
  );
}

function InterviewCard({ title, items }) {
  return (
    <article className="interviewCard">
      <h4>{title}</h4>
      {items.map((item) => (
        <p key={item}>
          <CheckCircle2 size={15} />
          {item}
        </p>
      ))}
    </article>
  );
}

function Meter({ label, value }) {
  return (
    <div className="meter">
      <div>
        <span>{label}</span>
        <strong>{value}%</strong>
      </div>
      <div className="meterTrack">
        <motion.span
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 1.1, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}

function AnalyticsApp({ profile }) {
  const radarData = useMemo(
    () =>
      (profile.languageSeries?.length ? profile.languageSeries : [{ name: "Mixed", percent: 45 }]).map(
        (item) => ({ subject: item.name, score: Math.max(item.percent, 12) }),
      ),
    [profile.languageSeries],
  );

  return (
    <div className="analyticsApp">
      <section>
        <h3>Technology Radar</h3>
        <ResponsiveContainer width="100%" height={245}>
          <RadarChart data={radarData}>
            <PolarGrid stroke="rgba(255,255,255,0.14)" />
            <PolarAngleAxis dataKey="subject" tick={{ fill: "#d9fbff", fontSize: 11 }} />
            <RadarShape dataKey="score" stroke="#6ee7ff" fill="#6965ff" fillOpacity={0.45} />
          </RadarChart>
        </ResponsiveContainer>
      </section>
      <section>
        <h3>Language Distribution</h3>
        <ResponsiveContainer width="100%" height={245}>
          <BarChart data={(profile.languageSeries || []).slice(0, 7)} layout="vertical" margin={{ left: 4 }}>
            <XAxis type="number" hide />
            <YAxis dataKey="name" type="category" width={86} tick={{ fill: "#9fb4cf", fontSize: 11 }} />
            <Tooltip cursor={false} contentStyle={{ background: "#07111f", border: "1px solid #2b5472" }} />
            <Bar dataKey="percent" fill="#2fe6c8" radius={[0, 6, 6, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </section>
    </div>
  );
}

function ProjectsApp({ profile }) {
  return (
    <div className="projectsApp">
      {(profile.repositories || []).map((project) => (
        <a key={project.name} href={project.url} target="_blank" rel="noreferrer" className="projectCard">
          <div>
            <h3>{project.name}</h3>
            <p>{project.description}</p>
          </div>
          <span>{project.language}</span>
          <Code2 size={18} />
        </a>
      ))}
    </div>
  );
}

function AiReportApp({ profile }) {
  return (
    <div className="aiReportApp">
      <Typewriter lines={profile.insights || []} />
      <div className="recommendationStack">
        {(profile.recommendations || []).map((item) => (
          <p key={item}>
            <CheckCircle2 size={16} />
            {item}
          </p>
        ))}
      </div>
    </div>
  );
}

function Typewriter({ lines }) {
  const text = lines.join("\n\n");
  const [visibleText, setVisibleText] = useState("");

  useEffect(() => {
    let index = 0;
    let interval;
    const reset = setTimeout(() => {
      setVisibleText("");
      interval = setInterval(() => {
        index += 1;
        setVisibleText(text.slice(0, index));
        if (index >= text.length) clearInterval(interval);
      }, 15);
    }, 0);
    return () => {
      clearTimeout(reset);
      clearInterval(interval);
    };
  }, [text]);

  return (
    <pre className="typewriter">
      {visibleText}
      <span />
    </pre>
  );
}

function TerminalApp({ profile }) {
  const [history, setHistory] = useState([
    "Pulse terminal online. Commands: help, repos, languages, summary, score, projects, skills, clear",
  ]);
  const [command, setCommand] = useState("");
  const inputRef = useRef(null);

  const commands = {
    help: "Commands: repos, languages, summary, score, projects, skills, clear",
    repos: `${profile.username} has ${profile.repos} public repositories, ${profile.totalStars} stars, and ${profile.totalForks} forks.`,
    languages: `Stack signal: ${(profile.languageSeries || []).map((item) => item.name).join(", ") || "Mixed"}.`,
    summary: (profile.insights || []).join(" "),
    score: `Developer Intelligence Score: ${profile.score}. ${profile.recommendation}.`,
    projects: (profile.repositories || []).slice(0, 6).map((repo) => repo.name).join(" | "),
    skills: `${profile.identity}. Primary signal: ${profile.primaryLanguage}.`,
  };

  function runCommand(event) {
    event.preventDefault();
    const key = command.trim().toLowerCase();
    if (!key) return;
    if (key === "clear") {
      setHistory([]);
      setCommand("");
      return;
    }
    setHistory((items) => [...items, `pulse: ${command}`, commands[key] || "Unknown command. Type help."]);
    setCommand("");
  }

  return (
    <div className="terminalApp" onClick={() => inputRef.current?.focus()}>
      <div className="terminalHistory">
        {history.map((line, index) => (
          <p key={`${line}-${index}`}>{line}</p>
        ))}
      </div>
      <form className="terminalPrompt" onSubmit={runCommand}>
        <span>pulse:$</span>
        <input ref={inputRef} value={command} onChange={(event) => setCommand(event.target.value)} />
      </form>
    </div>
  );
}

function RepositoryNetwork({ nodes }) {
  return (
    <svg viewBox="0 0 140 92" role="img" aria-label="Repository network">
      {nodes.slice(1).map((node) => (
        <motion.line
          key={`line-${node.id}`}
          x1="70"
          y1="46"
          x2={node.x}
          y2={node.y}
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.55 }}
          transition={{ duration: 1.1 }}
        />
      ))}
      <circle className="networkCenter" cx="70" cy="46" r="7" />
      {nodes.map((node, index) => (
        <motion.circle
          key={node.id}
          className="networkNode"
          cx={node.x}
          cy={node.y}
          r={index === 0 ? 5.8 : 4.4}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: index * 0.06 }}
        >
          <title>{`${node.id} - ${node.group || "Mixed"} - ${node.stars} stars`}</title>
        </motion.circle>
      ))}
    </svg>
  );
}

function Dock({ activeApps, focusedApp, openApp }) {
  return (
    <nav className="dock" aria-label="Pulse OS dock">
      {apps.map((app) => {
        const Icon = app.icon;
        const active = activeApps.includes(app.id);
        return (
          <button
            key={app.id}
            type="button"
            className={focusedApp === app.id ? "dockIcon focused" : "dockIcon"}
            onClick={() => openApp(app.id)}
            aria-label={app.title}
          >
            <Icon size={24} />
            {active && <span />}
          </button>
        );
      })}
    </nav>
  );
}

function AuroraBackground() {
  return (
    <div className="aurora" aria-hidden="true">
      {Array.from({ length: 38 }, (_, index) => (
        <span key={index} style={{ "--i": index }} />
      ))}
    </div>
  );
}

export default App;
