import { useEffect, useMemo, useRef, useState } from "react";
import { MODULES, PHASES, PACING, isIncluded } from "./curriculum";

const STORE_KEY = "de-aie-tracker-v1";
const TRACK_VAR = { de: "var(--de)", aie: "var(--aie)", ops: "var(--ops)", fnd: "var(--fnd)", career: "var(--career)" };
const TYPE_LABEL = { theory: "lý thuyết", mini: "mini-project", capstone: "capstone", ops: "ops" };

// --- persistence (guarded so it degrades gracefully in sandboxes) ---
function loadState() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}
function saveState(state) {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(state));
  } catch {
    /* ignore — no persistence available */
  }
}

export default function App() {
  const [progress, setProgress] = useState(loadState); // { id: {status, score, notes} }
  const [pacing, setPacing] = useState("balanced");
  const [trackFilter, setTrackFilter] = useState("all");
  const [hideDone, setHideDone] = useState(false);
  const [openNotes, setOpenNotes] = useState({});
  const fileRef = useRef(null);

  useEffect(() => saveState(progress), [progress]);

  const get = (id) => progress[id] || { status: "todo", score: "", notes: "" };
  const patch = (id, delta) =>
    setProgress((p) => ({ ...p, [id]: { ...get(id), ...delta } }));

  // modules that count toward totals for the chosen pacing
  const included = useMemo(() => MODULES.filter((m) => isIncluded(m, pacing)), [pacing]);

  const stats = useMemo(() => {
    const totalDays = included.reduce((s, m) => s + m.days, 0);
    const doneDays = included.reduce((s, m) => s + (get(m.id).status === "done" ? m.days : 0), 0);
    const doneCount = included.filter((m) => get(m.id).status === "done").length;
    const pct = totalDays ? Math.round((doneDays / totalDays) * 100) : 0;
    return { totalDays, doneDays, doneCount, total: included.length, pct, remainDays: totalDays - doneDays };
  }, [included, progress]);

  // the next module to work on = first non-done in sequence
  const nextId = useMemo(() => {
    const m = included.find((mod) => get(mod.id).status !== "done");
    return m ? m.id : null;
  }, [included, progress]);

  const matchesFilters = (m) => {
    if (trackFilter !== "all") {
      if (trackFilter === "de" && !(m.track === "de" || m.track === "fnd")) return false;
      if (trackFilter === "aie" && m.track !== "aie") return false;
      if (trackFilter === "ops" && m.track !== "ops") return false;
    }
    if (hideDone && get(m.id).status === "done") return false;
    return true;
  };

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(progress, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `de-aie-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };
  const importJson = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        setProgress(JSON.parse(reader.result));
      } catch {
        alert("File không hợp lệ — cần một file JSON đã export từ tracker này.");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };
  const resetAll = () => {
    if (confirm("Xóa toàn bộ tiến độ? Không thể hoàn tác (nên export backup trước).")) setProgress({});
  };

  return (
    <div className="wrap">
      <header className="masthead">
        <p className="eyebrow">Lộ trình học · {stats.total} module</p>
        <h1 className="title">
          <span className="de-word">Data</span> &amp; <span className="aie-word">AI</span> Engineer — Tracker
        </h1>
        <p className="subtitle">
          Bám theo giáo trình, tick tiến độ, ghi nhật ký từng module. Tiến độ lưu ngay trên trình duyệt này.
        </p>

        <div className="readout">
          <div className="pct mono">{stats.pct}<span>%</span></div>
          <div className="stat-chips">
            <span className="chip">Module <b>{stats.doneCount}/{stats.total}</b></span>
            <span className="chip">Ngày học <b>{stats.doneDays}/{stats.totalDays}</b></span>
            <span className="chip">Còn lại <b>~{Math.ceil(stats.remainDays / 5)}</b> tuần</span>
          </div>
        </div>

        <div className="pipeline" role="img" aria-label={`Tiến độ tổng thể ${stats.pct}%`}>
          {included.map((m) => (
            <div
              key={m.id}
              className="seg"
              data-status={get(m.id).status}
              style={{ "--seg-color": TRACK_VAR[m.track] }}
              title={`${m.code} · ${m.title}`}
            />
          ))}
        </div>

        <div className="controls">
          <div className="control-group">
            <span className="control-label">Nhịp học</span>
            <div className="pill-row" role="group" aria-label="Cấu hình nhịp học">
              {Object.entries(PACING).map(([key, cfg]) => (
                <button key={key} className="pill" aria-pressed={pacing === key} onClick={() => setPacing(key)}>
                  {cfg.label}
                </button>
              ))}
            </div>
          </div>

          <div className="control-group">
            <span className="control-label">Mảng</span>
            <div className="pill-row" role="group" aria-label="Lọc theo mảng">
              {[["all", "Tất cả"], ["de", "DE"], ["aie", "AIE"], ["ops", "Ops"]].map(([key, label]) => (
                <button key={key} className="pill" aria-pressed={trackFilter === key} onClick={() => setTrackFilter(key)}>
                  {label}
                </button>
              ))}
            </div>
          </div>

          <button className="btn" aria-pressed={hideDone} onClick={() => setHideDone((v) => !v)}>
            {hideDone ? "Hiện đã xong" : "Ẩn đã xong"}
          </button>

          <div className="spacer" />

          <button className="btn" onClick={exportJson}>Export</button>
          <button className="btn" onClick={() => fileRef.current?.click()}>Import</button>
          <button className="btn" onClick={resetAll}>Reset</button>
          <input ref={fileRef} type="file" accept="application/json" className="file-hidden" onChange={importJson} />

          <p className="pacing-note">{PACING[pacing].note}</p>
        </div>
      </header>

      {PHASES.map((phase) => {
        const phaseMods = included.filter((m) => m.phase === phase.id);
        const visibleMods = phaseMods.filter(matchesFilters);
        if (phaseMods.length === 0) return null;

        const done = phaseMods.filter((m) => get(m.id).status === "done").length;
        const phasePct = Math.round((done / phaseMods.length) * 100);
        // color the phase bar by the dominant track of that phase
        const barColor = TRACK_VAR[phaseMods[0].track] || "var(--de)";

        return (
          <section className="phase" key={phase.id}>
            <div className="phase-head">
              <h2 className="phase-title">{phase.title}</h2>
              <div className="phase-bar"><i style={{ width: `${phasePct}%`, background: barColor }} /></div>
              <span className="phase-count mono">{done}/{phaseMods.length}</span>
            </div>

            {visibleMods.length === 0 ? (
              <p className="empty">— đã ẩn hết ở mảng/bộ lọc này —</p>
            ) : (
              <div className="cards">
                {visibleMods.map((m) => {
                  const st = get(m.id);
                  const isNext = m.id === nextId;
                  const scoreNum = Number(st.score);
                  const scoreClass = st.score === "" ? "" : scoreNum >= 70 ? "pass" : "fail";
                  return (
                    <article
                      className="card"
                      key={m.id}
                      data-done={st.status === "done"}
                      data-optional={!!m.optional}
                      data-next={isNext}
                      style={{ "--track-color": TRACK_VAR[m.track] }}
                    >
                      <div className="card-top">
                        <span className="code mono">{m.code}</span>
                        <div className="card-main">
                          <div className="card-title">
                            {m.title}
                            {isNext && <span className="badge next">tiếp theo</span>}
                            {TYPE_LABEL[m.type] && <span className={`badge ${m.type}`}>{TYPE_LABEL[m.type]}</span>}
                          </div>
                          <div className="card-desc">{m.desc}</div>
                        </div>
                        <span className="days mono">{m.days}d</span>
                      </div>

                      <div className="card-controls">
                        <div className="states" role="group" aria-label={`Trạng thái ${m.code}`}>
                          {[["todo", "Chưa"], ["learning", "Đang"], ["done", "Xong"]].map(([s, label]) => (
                            <button
                              key={s}
                              className="state-btn"
                              data-s={s}
                              aria-pressed={st.status === s}
                              style={{ "--track-color": TRACK_VAR[m.track] }}
                              onClick={() => patch(m.id, { status: s })}
                            >
                              {label}
                            </button>
                          ))}
                        </div>

                        {st.status !== "todo" && (
                          <label className="score-field">
                            điểm
                            <input
                              className={`mono ${scoreClass}`}
                              type="number"
                              min="0"
                              max="100"
                              placeholder="—"
                              value={st.score}
                              onChange={(e) => patch(m.id, { score: e.target.value })}
                            />
                          </label>
                        )}

                        <button
                          className="notes-toggle"
                          aria-expanded={!!openNotes[m.id]}
                          onClick={() => setOpenNotes((o) => ({ ...o, [m.id]: !o[m.id] }))}
                        >
                          Nhật ký {st.notes ? "•" : ""}
                        </button>
                      </div>

                      {openNotes[m.id] && (
                        <textarea
                          className="notes-area"
                          placeholder="Làm được gì, hỏng ở đâu, quyết định gì và vì sao... (nguyên liệu cho blog + phỏng vấn)"
                          value={st.notes}
                          onChange={(e) => patch(m.id, { notes: e.target.value })}
                        />
                      )}
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        );
      })}

      <footer className="foot">
        Tiến độ lưu cục bộ trên trình duyệt này (localStorage). Đổi máy/trình duyệt thì dùng{" "}
        <b>Export</b> rồi <b>Import</b> để mang theo. Không có server, không tài khoản, miễn phí.
      </footer>
    </div>
  );
}
