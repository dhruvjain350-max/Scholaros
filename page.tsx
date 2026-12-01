"use client";

import { useEffect, useMemo, useState } from "react";

type Task = { id: number; title: string; subject: string; due: string; done: boolean; priority: string };
type Note = { id: number; title: string; body: string; subject: string };

const copy = {
  en: {
    greeting: "Good evening", subtitle: "A little progress every day adds up.",
    overview: "Overview", planner: "Study planner", tasks: "My tasks", focus: "Focus room",
    notes: "Notes", exams: "Exams", ai: "AI doubt solver", settings: "Settings",
    today: "Today at a glance", tasksToday: "Tasks to finish", studyTime: "Study time",
    streak: "Day streak", completion: "Weekly completion", quick: "Quick actions",
    addTask: "Add a task", startFocus: "Start focus session", askAI: "Ask ScholarOS AI",
    upcoming: "Upcoming", subjects: "Your subjects", recent: "Recent activity",
    taskPlaceholder: "What do you need to do?", add: "Add task", allDone: "You're all caught up.",
    focusTitle: "Make room for deep work", focusDesc: "One session. One goal. No distractions.",
    start: "Start", pause: "Pause", reset: "Reset", notesTitle: "Your learning space",
    notePlaceholder: "Write a note or idea…", saveNote: "Save note", aiTitle: "Let's solve that doubt.",
    aiDesc: "Ask a question and get a clear, step-by-step explanation.",
    question: "Type your question here…", send: "Ask question", language: "Language",
    english: "English", hindi: "हिन्दी", dashboard: "Dashboard", noTasks: "No tasks yet. Add one to get started."
  },
  hi: {
    greeting: "शुभ संध्या", subtitle: "हर दिन की छोटी प्रगति बड़ी सफलता बनती है।",
    overview: "अवलोकन", planner: "स्टडी प्लानर", tasks: "मेरे कार्य", focus: "फोकस रूम",
    notes: "नोट्स", exams: "परीक्षाएँ", ai: "AI डाउट सॉल्वर", settings: "सेटिंग्स",
    today: "आज का सारांश", tasksToday: "बाकी कार्य", studyTime: "पढ़ाई का समय",
    streak: "लगातार दिन", completion: "साप्ताहिक प्रगति", quick: "त्वरित विकल्प",
    addTask: "कार्य जोड़ें", startFocus: "फोकस शुरू करें", askAI: "ScholarOS AI से पूछें",
    upcoming: "आगामी", subjects: "आपके विषय", recent: "हाल की गतिविधि",
    taskPlaceholder: "आपको क्या करना है?", add: "जोड़ें", allDone: "आपके सभी कार्य पूरे हैं।",
    focusTitle: "गहरी पढ़ाई के लिए समय निकालें", focusDesc: "एक सत्र, एक लक्ष्य, बिना किसी रुकावट के।",
    start: "शुरू करें", pause: "रोकें", reset: "रीसेट", notesTitle: "आपकी पढ़ाई की जगह",
    notePlaceholder: "नोट या विचार लिखें…", saveNote: "नोट सेव करें", aiTitle: "आइए आपका सवाल हल करें।",
    aiDesc: "सवाल पूछें और आसान भाषा में चरण-दर-चरण उत्तर पाएँ।",
    question: "अपना सवाल यहाँ लिखें…", send: "सवाल पूछें", language: "भाषा",
    english: "English", hindi: "हिन्दी", dashboard: "डैशबोर्ड", noTasks: "अभी कोई कार्य नहीं है।"
  }
};

const nav = [
  ["overview", "⌂"], ["planner", "▦"], ["tasks", "✓"], ["focus", "◷"],
  ["notes", "▤"], ["exams", "◇"], ["ai", "✳"]
] as const;

export default function Home() {
  const [lang, setLang] = useState<"en" | "hi">("en");
  const [page, setPage] = useState("overview");
  const [tasks, setTasks] = useState<Task[]>([]);
  const [notes, setNotes] = useState<Note[]>([]);
  const [taskText, setTaskText] = useState("");
  const [subject, setSubject] = useState("Accountancy");
  const [due, setDue] = useState("");
  const [noteTitle, setNoteTitle] = useState("");
  const [noteBody, setNoteBody] = useState("");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState("");
  const [seconds, setSeconds] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [timerMode, setTimerMode] = useState("Focus");
  const [mounted, setMounted] = useState(false);
  const t = copy[lang];

  useEffect(() => {
    try {
      const savedTasks = localStorage.getItem("scholaros_tasks");
      const savedNotes = localStorage.getItem("scholaros_notes");
      const savedLang = localStorage.getItem("scholaros_lang");
      if (savedTasks) setTasks(JSON.parse(savedTasks));
      if (savedNotes) setNotes(JSON.parse(savedNotes));
      if (savedLang === "hi" || savedLang === "en") setLang(savedLang);
    } catch {}
    setMounted(true);
  }, []);

  useEffect(() => { if (mounted) localStorage.setItem("scholaros_tasks", JSON.stringify(tasks)); }, [tasks, mounted]);
  useEffect(() => { if (mounted) localStorage.setItem("scholaros_notes", JSON.stringify(notes)); }, [notes, mounted]);
  useEffect(() => { if (mounted) localStorage.setItem("scholaros_lang", lang); }, [lang, mounted]);

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => setSeconds(s => {
      if (s <= 1) { setRunning(false); return 0; }
      return s - 1;
    }), 1000);
    return () => clearInterval(timer);
  }, [running]);

  const pending = tasks.filter(x => !x.done).length;
  const completed = tasks.filter(x => x.done).length;
  const progress = tasks.length ? Math.round(completed / tasks.length * 100) : 0;
  const clock = `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;

  function addTask() {
    if (!taskText.trim()) return;
    setTasks(old => [{ id: Date.now(), title: taskText.trim(), subject, due, done: false, priority: "Normal" }, ...old]);
    setTaskText(""); setDue("");
  }
  function addNote() {
    if (!noteTitle.trim() || !noteBody.trim()) return;
    setNotes(old => [{ id: Date.now(), title: noteTitle.trim(), body: noteBody.trim(), subject }, ...old]);
    setNoteTitle(""); setNoteBody("");
  }
  async function askAI() {
    if (!question.trim()) return;
    setAiLoading(true); setAiError(""); setAnswer("");
    try {
      const res = await fetch("/api/ai", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ question, subject, language: lang === "hi" ? "Hindi" : "English" }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "AI service unavailable.");
      setAnswer(data.answer);
    } catch (e) { setAiError(e instanceof Error ? e.message : "Something went wrong."); }
    finally { setAiLoading(false); }
  }

  const title = ({ overview: t.dashboard, planner: t.planner, tasks: t.tasks, focus: t.focus, notes: t.notes, exams: t.exams, ai: t.ai, settings: t.settings } as Record<string,string>)[page] || t.dashboard;

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <button className="brand" onClick={() => setPage("overview")} aria-label="ScholarOS home">
          <span className="brand-mark">S</span><span>Scholar<span className="brand-light">OS</span><small>YOUR ACADEMIC SPACE</small></span>
        </button>
        <div className="nav-label">WORKSPACE</div>
        <nav className="nav-list">
          {nav.map(([key, icon]) => <button key={key} className={`nav-item ${page === key ? "active" : ""}`} onClick={() => setPage(key)}>
            <span className="nav-icon">{icon}</span><span>{t[key as keyof typeof t]}</span>{key === "tasks" && pending > 0 && <b className="nav-count">{pending}</b>}
          </button>)}
        </nav>
        <div className="sidebar-bottom">
          <div className="upgrade-card"><div className="upgrade-icon">✦</div><strong>Your goals, in focus.</strong><p>Build a study routine that works for you.</p><button onClick={() => setPage("focus")}>Open focus room ↗</button></div>
          <button className="nav-item" onClick={() => setPage("settings")}><span className="nav-icon">⚙</span>{t.settings}</button>
          <div className="profile"><div className="avatar">S</div><div><strong>Student</strong><small>Free workspace</small></div><span className="profile-dots">···</span></div>
        </div>
      </aside>

      <section className="main-panel">
        <header className="topbar">
          <div className="breadcrumb"><span>ScholarOS</span><i>/</i><strong>{title}</strong></div>
          <div className="top-actions">
            <span className="today-date">{new Date().toLocaleDateString(lang === "hi" ? "hi-IN" : "en-IN", { weekday: "short", day: "numeric", month: "short" })}</span>
            <button className="language-toggle" onClick={() => setLang(lang === "en" ? "hi" : "en")}>{lang === "en" ? "हिन्दी" : "English"}</button>
            <button className="icon-button" onClick={() => setPage("settings")} aria-label="Settings">⚙</button>
          </div>
        </header>

        <div className="content">
          {page === "overview" && <>
            <div className="welcome-row"><div><div className="eyebrow">YOUR PERSONAL STUDY SPACE</div><h1>{t.greeting}, <span>Student.</span></h1><p>{t.subtitle}</p></div><div className="date-pill">✧ &nbsp; Keep showing up</div></div>
            <div className="stats-grid">
              <div className="stat-card"><div className="stat-top"><span>{t.tasksToday}</span><span className="stat-symbol blue">✓</span></div><strong>{pending.toString().padStart(2,"0")}</strong><small>{completed} completed so far</small><div className="mini-line"><i style={{width:`${progress}%`}}/></div></div>
              <div className="stat-card"><div className="stat-top"><span>{t.studyTime}</span><span className="stat-symbol purple">◷</span></div><strong>00<span className="stat-unit">h</span> 00<span className="stat-unit">m</span></strong><small>Focus sessions will appear here</small><div className="mini-line purple-line"><i style={{width:"12%"}}/></div></div>
              <div className="stat-card"><div className="stat-top"><span>{t.streak}</span><span className="stat-symbol orange">✦</span></div><strong>01 <span className="stat-unit">day</span></strong><small>Start building your consistency</small><div className="streak-dots"><i/><i/><i/><i/><i/><i/><i/></div></div>
            </div>
            <div className="dashboard-grid">
              <section className="panel-card task-panel"><div className="section-heading"><div><h2>{t.today}</h2><p>Your priorities, all in one place.</p></div><button className="text-button" onClick={() => setPage("tasks")}>View all ↗</button></div>
                <div className="task-list">{tasks.slice(0,4).map(task => <div className={`task-row ${task.done ? "is-done" : ""}`} key={task.id}><button className="check-circle" onClick={() => setTasks(old => old.map(x => x.id === task.id ? {...x, done: !x.done} : x))}>{task.done ? "✓" : ""}</button><div className="task-info"><strong>{task.title}</strong><small>{task.subject}{task.due ? ` · ${task.due}` : ""}</small></div><span className="priority-dot"/></div>)}{tasks.length === 0 && <div className="empty-state"><span>✧</span><strong>{t.noTasks}</strong><small>A clear mind starts with a clear plan.</small></div>}</div>
                <button className="add-inline" onClick={() => setPage("tasks")}>＋ {t.addTask}</button>
              </section>
              <section className="panel-card focus-card"><div className="section-heading"><div><h2>{t.focus}</h2><p>Protect your attention.</p></div><span className="focus-orb">◉</span></div><div className="focus-clock">{clock}</div><div className="focus-mode">{timerMode} SESSION</div><div className="timer-actions"><button className="primary-button" onClick={() => setRunning(!running)}>{running ? t.pause : t.start}</button><button className="secondary-button" onClick={() => {setRunning(false);setSeconds(timerMode === "Focus" ? 1500 : 300);}}>↺</button></div><div className="timer-modes"><button className={timerMode === "Focus" ? "selected" : ""} onClick={() => {setTimerMode("Focus");setRunning(false);setSeconds(1500);}}>Focus 25m</button><button className={timerMode === "Break" ? "selected" : ""} onClick={() => {setTimerMode("Break");setRunning(false);setSeconds(300);}}>Break 5m</button></div></section>
            </div>
            <div className="bottom-grid"><section className="panel-card"><div className="section-heading"><div><h2>{t.quick}</h2><p>Pick up where you need to.</p></div></div><div className="quick-grid"><button onClick={() => setPage("tasks")}><span className="quick-icon blue-bg">＋</span><strong>{t.addTask}</strong><small>Capture a priority</small></button><button onClick={() => setPage("focus")}><span className="quick-icon violet-bg">◷</span><strong>{t.startFocus}</strong><small>Make time for deep work</small></button><button onClick={() => setPage("ai")}><span className="quick-icon mint-bg">✳</span><strong>{t.askAI}</strong><small>Get unstuck, step by step</small></button></div></section>
              <section className="panel-card progress-card"><div className="section-heading"><div><h2>{t.completion}</h2><p>A simple view of your momentum.</p></div></div><div className="progress-wrap"><div className="progress-ring" style={{background:`conic-gradient(#7599ff ${progress*3.6}deg, #252b38 0deg)`}}><div><strong>{progress}%</strong><small>DONE</small></div></div><div className="progress-copy"><strong>{completed} of {tasks.length} tasks</strong><p>{tasks.length ? "Every completed task moves you forward." : "Add your first task to see your progress."}</p></div></div></section></div>
          </>}

          {page === "tasks" && <><div className="page-heading"><div className="eyebrow">STAY ON TOP OF IT</div><h1>{t.tasks}</h1><p>Turn the things you need to do into things you’ve done.</p></div><section className="panel-card form-card"><h2>{t.addTask}</h2><div className="form-row"><input value={taskText} onChange={e=>setTaskText(e.target.value)} onKeyDown={e=>e.key==="Enter"&&addTask()} placeholder={t.taskPlaceholder}/><select value={subject} onChange={e=>setSubject(e.target.value)}><option>Accountancy</option><option>Economics</option><option>Mathematics</option><option>Science</option><option>Business Studies</option><option>Other</option></select><input type="date" value={due} onChange={e=>setDue(e.target.value)}/><button className="primary-button" onClick={addTask}>{t.add}</button></div></section><section className="panel-card"><div className="section-heading"><div><h2>All tasks</h2><p>{pending} remaining · {completed} completed</p></div></div>{tasks.map(task=><div className={`task-row ${task.done?"is-done":""}`} key={task.id}><button className="check-circle" onClick={()=>setTasks(old=>old.map(x=>x.id===task.id?{...x,done:!x.done}:x))}>{task.done?"✓":""}</button><div className="task-info"><strong>{task.title}</strong><small>{task.subject}{task.due?` · Due ${task.due}`:""}</small></div><button className="delete-button" onClick={()=>setTasks(old=>old.filter(x=>x.id!==task.id))}>Delete</button></div>)}{tasks.length===0&&<div className="empty-state">{t.noTasks}</div>}</section></>}

          {page === "planner" && <><div className="page-heading"><div className="eyebrow">MAKE A PLAN, MAKE PROGRESS</div><h1>{t.planner}</h1><p>A flexible place to map out your study week.</p></div><section className="panel-card"><div className="section-heading"><div><h2>Your study priorities</h2><p>Use tasks to build your personal timetable.</p></div></div><div className="planner-days">{["MON","TUE","WED","THU","FRI","SAT","SUN"].map((d,i)=><div className="planner-day" key={d}><span>{d}</span><strong>{i+1}</strong><i className={i<3?"has-event":""}/></div>)}</div><div className="hint-box">✦ &nbsp; Tip: Add due dates to your tasks to organize your upcoming study sessions. A full calendar scheduler can be added in the next iteration.</div><button className="primary-button" onClick={()=>setPage("tasks")}>＋ Add study task</button></section></>}

          {page === "focus" && <><div className="page-heading"><div className="eyebrow">PROTECT YOUR ATTENTION</div><h1>{t.focus}</h1><p>Small, intentional sessions create lasting momentum.</p></div><section className="panel-card big-focus"><div className="focus-orb large">◉</div><h2>{t.focusTitle}</h2><p>{t.focusDesc}</p><div className="focus-clock large-clock">{clock}</div><div className="focus-mode">{timerMode.toUpperCase()} SESSION</div><div className="timer-actions"><button className="primary-button" onClick={()=>setRunning(!running)}>{running?t.pause:t.start}</button><button className="secondary-button" onClick={()=>{setRunning(false);setSeconds(timerMode==="Focus"?1500:300);}}>{t.reset}</button></div><div className="timer-modes"><button className={timerMode==="Focus"?"selected":""} onClick={()=>{setTimerMode("Focus");setRunning(false);setSeconds(1500);}}>Focus · 25 min</button><button className={timerMode==="Break"?"selected":""} onClick={()=>{setTimerMode("Break");setRunning(false);setSeconds(300);}}>Break · 5 min</button></div></section></>}

          {page === "notes" && <><div className="page-heading"><div className="eyebrow">THINK IT. WRITE IT. REMEMBER IT.</div><h1>{t.notes}</h1><p>{t.notesTitle}.</p></div><section className="panel-card form-card"><h2>Create a note</h2><div className="form-stack"><input value={noteTitle} onChange={e=>setNoteTitle(e.target.value)} placeholder="Note title"/><select value={subject} onChange={e=>setSubject(e.target.value)}><option>Accountancy</option><option>Economics</option><option>Mathematics</option><option>Science</option><option>Business Studies</option><option>Other</option></select><textarea value={noteBody} onChange={e=>setNoteBody(e.target.value)} placeholder={t.notePlaceholder}/><button className="primary-button" onClick={addNote}>{t.saveNote}</button></div></section><div className="notes-grid">{notes.map(note=><article className="panel-card note-card" key={note.id}><div className="note-subject">{note.subject}</div><h3>{note.title}</h3><p>{note.body}</p><button className="delete-button" onClick={()=>setNotes(old=>old.filter(n=>n.id!==note.id))}>Delete note</button></article>)}</div>{notes.length===0&&<div className="empty-state">Your notes will appear here.</div>}</>}

          {page === "exams" && <><div className="page-heading"><div className="eyebrow">PREPARE WITH PURPOSE</div><h1>{t.exams}</h1><p>Keep important dates and milestones in view.</p></div><section className="panel-card form-card"><h2>Exam countdown</h2><p className="muted">Add an exam date as a task to keep it visible in your task list. Dedicated syllabus tracking is coming next.</p><button className="primary-button" onClick={()=>setPage("tasks")}>＋ Add exam reminder</button></section></>}

          {page === "ai" && <><div className="page-heading"><div className="eyebrow">YOUR PERSONAL LEARNING COMPANION</div><h1>{t.ai}</h1><p>{t.aiDesc}</p></div><section className="panel-card ai-panel"><div className="ai-welcome"><div className="ai-star">✳</div><h2>{t.aiTitle}</h2><p>Ask in your own words. ScholarOS AI will help you understand the why, not just the answer.</p></div><div className="form-stack"><label>Subject</label><select value={subject} onChange={e=>setSubject(e.target.value)}><option>Accountancy</option><option>Economics</option><option>Business Studies</option><option>Mathematics</option><option>Science</option><option>Computer Science</option><option>Other</option></select><textarea className="question-box" value={question} onChange={e=>setQuestion(e.target.value)} placeholder={t.question}/><button className="primary-button" disabled={aiLoading||!question.trim()} onClick={askAI}>{aiLoading?"Thinking…":`✳  ${t.send}`}</button></div>{aiError&&<div className="error-box">{aiError}</div>}{answer&&<div className="answer-box"><div className="answer-label">SCHOLAROS AI · EXPLANATION</div><p>{answer}</p></div>}<div className="hint-box">Free local AI setup: install Ollama on your computer, then run <code>ollama pull qwen2.5:3b</code>. See README for details. AI is not connected until setup is complete.</div></section></>}

          {page === "settings" && <><div className="page-heading"><div className="eyebrow">MAKE IT YOURS</div><h1>{t.settings}</h1><p>Personalize your ScholarOS workspace.</p></div><section className="panel-card settings-card"><h2>Preferences</h2><div className="setting-row"><div><strong>{t.language}</strong><small>Choose your interface language</small></div><select value={lang} onChange={e=>setLang(e.target.value as "en"|"hi")}><option value="en">English</option><option value="hi">हिन्दी</option></select></div><div className="setting-row"><div><strong>Data storage</strong><small>Your tasks and notes are stored in this browser on this device.</small></div><span className="status-pill">Local storage</span></div><div className="setting-row"><div><strong>Privacy</strong><small>This starter does not create an account or send your notes to a server.</small></div><span className="status-pill">On-device</span></div><button className="secondary-button" onClick={()=>{if(confirm("Clear all local ScholarOS tasks and notes?")){setTasks([]);setNotes([]);}}}>Clear my local data</button></section></>}
          <footer className="footer">Made for the curious. <span>ScholarOS © {new Date().getFullYear()}</span></footer>
        </div>
      </section>
    </main>
  );
}
