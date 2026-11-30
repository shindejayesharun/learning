window.AsyncVisual = window.AsyncVisual || {};

(function (ns) {
  function escHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  const PY_REGEX = /(#[^\n]*|f?r?"(?:\\.|[^"\\])*"|f?r?'(?:\\.|[^'\\])*'|\b(?:async|await|def|class|import|from|as|return|yield|if|elif|else|for|in|while|try|except\*?|finally|raise|with|pass|break|continue|and|or|not|is|lambda|global|nonlocal|True|False|None)\b|\b(?:print|len|range|enumerate|sorted|sum|min|max|isinstance|set|list|dict|int|str|float|Exception|BaseException|ValueError|TimeoutError|RuntimeError|CancelledError)\b|\b\d+(?:_\d+)*(?:\.\d+)?\b)/g;

  const PY_KW = new Set([
    "async","await","def","class","import","from","as","return","yield",
    "if","elif","else","for","in","while","try","except","except*","finally",
    "raise","with","pass","break","continue","and","or","not","is","lambda",
    "global","nonlocal","True","False","None"
  ]);

  function highlightPythonLine(line) {
    if (!line) return " ";
    let out = "";
    let lastIdx = 0;
    PY_REGEX.lastIndex = 0;
    let m;
    while ((m = PY_REGEX.exec(line)) !== null) {
      if (m.index > lastIdx) {
        out += escHtml(line.slice(lastIdx, m.index));
      }
      const tok = m[0];
      let cls = "tok-bi";
      if (tok.startsWith("#")) cls = "tok-com";
      else if (tok.startsWith('"') || tok.startsWith("'") || tok.startsWith('f"') || tok.startsWith("f'") || tok.startsWith('r"') || tok.startsWith("r'")) cls = "tok-str";
      else if (/^\d/.test(tok)) cls = "tok-num";
      else if (PY_KW.has(tok)) cls = "tok-kw";
      out += `<span class="${cls}">${escHtml(tok)}</span>`;
      lastIdx = PY_REGEX.lastIndex;
    }
    if (lastIdx < line.length) {
      out += escHtml(line.slice(lastIdx));
    }
    return out;
  }

  function highlightPythonBlock(code) {
    return String(code).split("\n").map(highlightPythonLine).join("\n");
  }

  class SimulatorController {
    constructor(containerEl, topic) {
      this.container = containerEl;
      this.topic = topic;
      this.simConfig = topic.sim;
      this.scenarioKey = this.simConfig.defaultScenario;
      this.tick = 0;
      this.playing = false;
      this.speed = 1;
      this.timerId = null;
      this.widgetCleanup = null;
      this.render();
    }

    destroy() {
      this.stop();
      if (this.widgetCleanup) {
        this.widgetCleanup();
        this.widgetCleanup = null;
      }
    }

    getScenario() {
      return this.simConfig.scenarios[this.scenarioKey];
    }

    stop() {
      this.playing = false;
      if (this.timerId) {
        clearInterval(this.timerId);
        this.timerId = null;
      }
      this.updatePlayBtn();
    }

    togglePlay() {
      if (this.playing) {
        this.stop();
      } else {
        const sc = this.getScenario();
        if (this.tick >= sc.maxTick) this.tick = 0;
        this.playing = true;
        this.updatePlayBtn();
        const intervalMs = Math.max(40, Math.round(120 / this.speed));
        this.timerId = setInterval(() => {
          const curSc = this.getScenario();
          if (this.tick < curSc.maxTick) {
            this.tick += 1;
            this.updateFrame();
          } else {
            this.stop();
          }
        }, intervalMs);
      }
    }

    step() {
      this.stop();
      const sc = this.getScenario();
      if (this.tick < sc.maxTick) {
        this.tick += 1;
        this.updateFrame();
      }
    }

    stepBack() {
      this.stop();
      if (this.tick > 0) {
        this.tick -= 1;
        this.updateFrame();
      }
    }

    reset() {
      this.stop();
      this.tick = 0;
      this.updateFrame();
    }

    setSpeed(val) {
      this.speed = Number(val) || 1;
      if (this.playing) {
        this.stop();
        this.togglePlay();
      }
    }

    switchScenario(key) {
      this.stop();
      this.scenarioKey = key;
      this.tick = 0;
      this.render();
      if (this.simConfig.engine !== "interview") {
        setTimeout(() => this.togglePlay(), 120);
      }
    }

    updatePlayBtn() {
      const btn = this.container.querySelector("#simPlayBtn");
      if (!btn) return;
      btn.innerHTML = this.playing ? "⏸ Pause" : "▶ Run / Play";
    }

    render() {
      if (this.widgetCleanup) {
        this.widgetCleanup();
        this.widgetCleanup = null;
      }

      const sc = this.getScenario();
      const scenarioKeys = Object.keys(this.simConfig.scenarios);
      const codeLines = sc.code.split("\n");

      const scenarioBtnsHtml = scenarioKeys
        .map((k) => {
          const item = this.simConfig.scenarios[k];
          const isActive = k === this.scenarioKey;
          const cls = isActive
            ? item.badge === "danger"
              ? "ctrl-btn danger-mode"
              : "ctrl-btn active-mode"
            : "ctrl-btn";
          return `<button class="${cls}" data-scenario="${k}">${escHtml(item.label)}</button>`;
        })
        .join("");

      const codeHtml = codeLines
        .map(
          (line, idx) =>
            `<div class="code-line" data-line="${idx + 1}"><span class="code-ptr"></span><span class="code-num">${idx + 1}</span><span>${highlightPythonLine(line)}</span></div>`
        )
        .join("");

      let interviewHtml = "";
      if (this.simConfig.engine === "interview" && sc.question) {
        interviewHtml = `
          <div class="widget-box" style="border-color: var(--purple); background: var(--purple-soft);">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <strong style="color:var(--purple)">🎯 Output Prediction: ${escHtml(sc.question)}</strong>
              <span style="font-size:11.5px;color:var(--text-secondary)">Predict first, then press Run to trace!</span>
            </div>
            <div class="quiz-options" style="margin-top:4px;">
              ${sc.options
                .map((opt, i) => `<button class="quiz-opt iv-opt" data-iv-idx="${i}">${escHtml(opt)}</button>`)
                .join("")}
            </div>
            <div id="ivFeedback" class="quiz-feedback hidden"></div>
          </div>
        `;
      }

      this.container.innerHTML = `
        <section class="workbench" aria-label="Interactive Execution Workbench">
          <div class="wb-header">
            <div class="wb-title">
              <span>⚡ Interactive Execution Workbench</span>
              <span style="font-weight:500;text-transform:none;color:var(--text-muted)">Full Runnable Program + Execution Controller + Event Loop &amp; Background I/O</span>
            </div>
            <div style="font-size:11.5px;font-family:var(--font-mono);color:var(--text-muted)">Space: Play/Pause · ←/→: Prev/Next</div>
          </div>

          <!-- Execution Controller -->
          <div class="wb-controller">
            <div class="ctrl-group">
              <button id="simPlayBtn" class="ctrl-btn primary">▶ Run / Play</button>
              <button id="simBackBtn" class="ctrl-btn" title="Step Backward 1 tick">⏮ Back</button>
              <button id="simStepBtn" class="ctrl-btn" title="Step Forward 1 tick">⏭ Step</button>
              <button id="simResetBtn" class="ctrl-btn" title="Reset to t=0">↺ Reset</button>
              <select id="simSpeedSel" class="speed-select" title="Playback Speed">
                <option value="0.5" ${this.speed === 0.5 ? "selected" : ""}>0.5x</option>
                <option value="1" ${this.speed === 1 ? "selected" : ""}>1x</option>
                <option value="2" ${this.speed === 2 ? "selected" : ""}>2x</option>
              </select>
            </div>
            <div class="ctrl-group">
              <span style="font-size:11.5px;color:var(--text-secondary);font-family:var(--font-mono)">Timeline:</span>
              <input id="simScrub" type="range" min="0" max="${sc.maxTick}" value="${this.tick}" style="width:140px;accent-color:var(--accent);" />
              <span id="simClockHud" style="font-size:12px;font-family:var(--font-mono);font-weight:700;color:var(--accent);min-width:58px;text-align:right;">t = 0.0s</span>
            </div>
          </div>

          <!-- Scenario Selector -->
          <div class="wb-scenarios">
            <span class="scenario-lbl">Scenario:</span>
            ${scenarioBtnsHtml}
          </div>

          <!-- Two-Column Workspace: Left = Full Program & Output | Right = Event Loop, Background I/O & Swimlanes -->
          <div class="wb-grid">
            <!-- Left Column: Full Runnable Program + Live Stdout -->
            <div class="wb-code-col">
              <div class="code-col-head">
                <span>📄 main.py (Full Runnable Program · ${codeLines.length} lines)</span>
                <button id="copySimCodeBtn" class="copy-btn">Copy Full Program</button>
              </div>
              <div class="code-scroll" id="simCodeLines">${codeHtml}</div>
              <div class="stdout-pane">
                <div class="stdout-head">
                  <span>🖥️ Live Console / Stdout</span>
                  <span id="consoleTickTag">t = 0.0s</span>
                </div>
                <div id="simConsoleOut"></div>
              </div>
            </div>

            <!-- Right Column: Event Loop (User-Space) + Background I/O (Kernel/Pools) + Swimlanes -->
            <div class="wb-runtime-col">
              ${interviewHtml}
              <div id="specialWidgetSlot"></div>

              <div class="hud-strip">
                <div class="hud-box"><div class="hud-lbl">Wall Time</div><div class="hud-val" id="hudTime">0.0s</div></div>
                <div class="hud-box"><div class="hud-lbl">CPU Cores</div><div class="hud-val">${sc.cores || 1}</div></div>
                <div class="hud-box"><div class="hud-lbl">Event Loop</div><div class="hud-val" id="hudLoopStatus" style="color:var(--green)">READY</div></div>
                <div class="hud-box"><div class="hud-lbl">Completed</div><div class="hud-val" id="hudDoneCount">0 / ${sc.tasks.length}</div></div>
              </div>

              <div class="phase-banner" id="loopPhaseBanner">Press Run / Play to trace execution</div>

              <!-- Proper Two-Zone Runtime Inspector -->
              <div class="runtime-zones">
                <!-- Zone 1: Event Loop (Main Thread User-Space) -->
                <div class="zone-card" id="eventLoopZoneCard">
                  <div class="zone-header">
                    <span>🔄 Event Loop (Thread 0)</span>
                    <span id="loopZoneBadge" style="font-family:var(--font-mono);color:var(--accent)">ACTIVE</span>
                  </div>
                  <div class="loop-cycle-bar">
                    <div class="loop-rotor" id="loopWheel"></div>
                    <div class="loop-steps-mini">
                      <span class="loop-step-pill" id="stepReady">① _ready</span>
                      <span class="loop-step-pill" id="stepPoll">② poll I/O</span>
                      <span class="loop-step-pill" id="stepWake">③ wake</span>
                    </div>
                  </div>
                  <div class="zone-row">
                    <span class="zone-row-lbl">⚡ RUNNING FRAME (User-Space CPU)</span>
                    <div class="pill-tray" id="qRunning"></div>
                  </div>
                  <div class="zone-row">
                    <span class="zone-row-lbl">📋 _ready (collections.deque)</span>
                    <div class="pill-tray" id="qReady"></div>
                  </div>
                  <div class="zone-row">
                    <span class="zone-row-lbl">⏰ _scheduled (Timer Min-Heap)</span>
                    <div class="pill-tray" id="qTimers"></div>
                  </div>
                </div>

                <!-- Zone 2: Background I/O & Offload Pools (Outside Event Loop) -->
                <div class="zone-card" id="bgIoZoneCard">
                  <div class="zone-header">
                    <span>🌐 Background I/O (Kernel / Pools)</span>
                    <span id="bgIoBadge" style="font-family:var(--font-mono);color:var(--amber)">0% PY CPU</span>
                  </div>
                  <div class="zone-row">
                    <span class="zone-row-lbl">🔌 OS Selector (epoll / kqueue / IOCP)</span>
                    <div class="pill-tray" id="qWaiting"></div>
                  </div>
                  <div class="zone-row">
                    <span class="zone-row-lbl">🧵 ThreadPool / ProcessPool Offload</span>
                    <div class="pill-tray" id="qOffload"></div>
                  </div>
                  <div class="zone-row">
                    <span class="zone-row-lbl">✅ Resolved / Done</span>
                    <div class="pill-tray" id="qDone"></div>
                  </div>
                </div>
              </div>

              <!-- Swimlane Execution Timeline -->
              <div class="swimlanes-box" id="swimlanesBox">
                ${sc.tasks
                  .map(
                    (t) => `
                  <div class="swimlane-row" data-task-id="${t.id}">
                    <div class="lane-name" title="${escHtml(t.name)}">${escHtml(t.name)}</div>
                    <div class="lane-track" id="track-${t.id}"></div>
                    <div class="lane-state" id="state-${t.id}" style="color:var(--text-muted)">IDLE</div>
                  </div>`
                  )
                  .join("")}
              </div>

              <div class="legend-bar">
                <div class="legend-item"><span class="legend-swatch seg-cpu"></span>Event Loop CPU</div>
                <div class="legend-item"><span class="legend-swatch seg-io"></span>Background I/O (Selector/Timer)</div>
                <div class="legend-item"><span class="legend-swatch seg-blocked"></span>Blocked / Error</div>
                <div class="legend-item"><span class="legend-swatch seg-thread"></span>Thread / Process Pool</div>
                <div class="legend-item"><span class="legend-swatch seg-cancelled"></span>Cancelled</div>
              </div>
            </div>
          </div>
        </section>
      `;

      // Bind controller events
      this.container.querySelector("#simPlayBtn").onclick = () => this.togglePlay();
      this.container.querySelector("#simBackBtn").onclick = () => this.stepBack();
      this.container.querySelector("#simStepBtn").onclick = () => this.step();
      this.container.querySelector("#simResetBtn").onclick = () => this.reset();
      this.container.querySelector("#simSpeedSel").onchange = (e) => this.setSpeed(e.target.value);
      this.container.querySelector("#simScrub").oninput = (e) => {
        this.stop();
        this.tick = Number(e.target.value);
        this.updateFrame();
      };
      this.container.querySelector("#copySimCodeBtn").onclick = (e) => {
        navigator.clipboard?.writeText(sc.code);
        e.target.textContent = "Copied!";
        setTimeout(() => (e.target.textContent = "Copy Full Program"), 1300);
      };

      this.container.querySelectorAll("[data-scenario]").forEach((btn) => {
        btn.onclick = () => this.switchScenario(btn.dataset.scenario);
      });

      if (this.simConfig.engine === "interview" && sc.question) {
        this.container.querySelectorAll(".iv-opt").forEach((btn) => {
          btn.onclick = () => {
            const idx = Number(btn.dataset.ivIdx);
            this.container.querySelectorAll(".iv-opt").forEach((b, i) => {
              b.classList.remove("correct", "wrong");
              if (i === sc.answerIndex) b.classList.add("correct");
              else if (i === idx) b.classList.add("wrong");
            });
            const fb = this.container.querySelector("#ivFeedback");
            fb.classList.remove("hidden");
            fb.innerHTML = `${idx === sc.answerIndex ? "✅ Correct!" : "❌ Not quite."} ${escHtml(sc.explanation)} <em>Press Run / Play to trace!</em>`;
          };
        });
      }

      this.mountSpecialWidget();
      this.updateFrame();
    }

    mountSpecialWidget() {
      const slot = this.container.querySelector("#specialWidgetSlot");
      if (!slot) return;
      const cfg = this.simConfig;

      if (cfg.engine === "sync_primitive") {
        if (cfg.primitive === "lock_race") this.mountLockRaceWidget(slot);
        else if (cfg.primitive === "semaphore") this.mountSemaphoreWidget(slot);
        else if (cfg.primitive === "event_cond") this.mountEventCondWidget(slot);
        else if (cfg.primitive === "queue_belt") this.mountQueueBeltWidget(slot);
      } else if (cfg.engine === "production") {
        if (cfg.prodWidget === "circuit_breaker") this.mountCircuitBreakerWidget(slot);
        else if (cfg.prodWidget === "token_bucket") this.mountTokenBucketWidget(slot);
        else if (cfg.prodWidget === "loop_lag") this.mountLoopLagWidget(slot);
        else if (cfg.prodWidget === "bounded") this.mountBoundedWidget(slot);
      } else if (cfg.engine === "architecture") {
        this.mountArchitectureWidget(slot, cfg.arch);
      }
    }

    mountLockRaceWidget(slot) {
      slot.innerHTML = `
        <div class="widget-box">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
            <strong>🔐 Interactive Lock &amp; Race Lab</strong>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button class="ctrl-btn danger-mode" id="raceNoLockBtn">Run WITHOUT Lock</button>
              <button class="ctrl-btn active-mode" id="raceLockBtn">Run WITH Lock</button>
            </div>
          </div>
          <div class="nodes-row">
            <div class="arch-node" id="lrWorker1"><div class="arch-node-title">Worker A (-$30)</div><div class="arch-node-sub" id="lrW1Sub">Idle</div></div>
            <div class="arch-node ok" id="lrVault"><div class="arch-node-title">Shared Balance</div><div class="arch-node-sub" id="lrBalVal" style="font-size:17px;font-weight:800;color:var(--green);">$100</div></div>
            <div class="arch-node" id="lrWorker2"><div class="arch-node-title">Worker B (-$40)</div><div class="arch-node-sub" id="lrW2Sub">Idle</div></div>
          </div>
          <div id="lrMsg" style="font-size:12px;color:var(--text-secondary);font-family:var(--font-mono);">Click either button to test await interleaving.</div>
        </div>
      `;
      const runRace = (useLock) => {
        const balEl = slot.querySelector("#lrBalVal");
        const w1 = slot.querySelector("#lrWorker1");
        const w2 = slot.querySelector("#lrWorker2");
        const w1s = slot.querySelector("#lrW1Sub");
        const w2s = slot.querySelector("#lrW2Sub");
        const vault = slot.querySelector("#lrVault");
        const msg = slot.querySelector("#lrMsg");
        balEl.textContent = "$100";
        balEl.style.color = "var(--green)";
        vault.className = "arch-node ok";
        if (!useLock) {
          w1.className = "arch-node active"; w1s.textContent = "Read 100 -> await";
          w2.className = "arch-node active"; w2s.textContent = "Read 100 -> await";
          msg.textContent = "Both read $100 before either wrote!";
          setTimeout(() => { balEl.textContent = "$70"; w1.className = "arch-node"; w1s.textContent = "Wrote $70"; }, 550);
          setTimeout(() => {
            balEl.textContent = "$60 (LOST $30!)";
            balEl.style.color = "var(--red)";
            vault.className = "arch-node danger";
            w2.className = "arch-node danger"; w2s.textContent = "Overwrote $60!";
            msg.textContent = "RACE BUG: Expected $30, got $60 across await!";
          }, 1150);
        } else {
          w1.className = "arch-node ok"; w1s.textContent = "LOCKED -> Read 100";
          w2.className = "arch-node warn"; w2s.textContent = "Waiting on Lock...";
          msg.textContent = "Worker A holds asyncio.Lock(); Worker B sleeps.";
          setTimeout(() => {
            balEl.textContent = "$70";
            w1.className = "arch-node"; w1s.textContent = "Wrote $70, Released";
            w2.className = "arch-node ok"; w2s.textContent = "LOCKED -> Read $70";
          }, 650);
          setTimeout(() => {
            balEl.textContent = "$30 (EXACT!)";
            balEl.style.color = "var(--green)";
            w2.className = "arch-node"; w2s.textContent = "Wrote $30";
            msg.textContent = "SAFE: Final balance = $30.";
          }, 1300);
        }
      };
      slot.querySelector("#raceNoLockBtn").onclick = () => runRace(false);
      slot.querySelector("#raceLockBtn").onclick = () => runRace(true);
    }

    mountSemaphoreWidget(slot) {
      let limit = 2, active = 0, queued = 0;
      slot.innerHTML = `
        <div class="widget-box">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
            <strong>🚦 Interactive Semaphore(N) Pool</strong>
            <div style="display:flex;align-items:center;gap:8px;">
              <label style="font-size:12px;color:var(--text-secondary)">N=<span id="semNVal">2</span></label>
              <input id="semNSlider" type="range" min="1" max="5" value="2" style="width:80px;accent-color:var(--accent)" />
              <button class="ctrl-btn primary" id="semBurstBtn">Fire 6 Tasks</button>
            </div>
          </div>
          <div class="queue-belt" id="semSlots"></div>
          <div id="semStatus" style="font-size:12px;font-family:var(--font-mono);color:var(--text-secondary)">Active: 0/2 | Queued: 0</div>
        </div>
      `;
      const renderSlots = () => {
        const box = slot.querySelector("#semSlots");
        box.innerHTML = "";
        for (let i = 0; i < limit; i++) {
          const el = document.createElement("div");
          el.className = `belt-slot ${i < active ? "filled" : ""}`;
          el.style.width = "70px";
          el.textContent = i < active ? "ACTIVE" : "FREE";
          box.appendChild(el);
        }
        slot.querySelector("#semStatus").textContent = `Active: ${active}/${limit} | Waiting: ${queued}`;
      };
      slot.querySelector("#semNSlider").oninput = (e) => {
        limit = Number(e.target.value);
        slot.querySelector("#semNVal").textContent = limit;
        renderSlots();
      };
      slot.querySelector("#semBurstBtn").onclick = () => {
        queued += 6;
        const pump = () => {
          while (active < limit && queued > 0) {
            queued--; active++;
            setTimeout(() => { active = Math.max(0, active - 1); pump(); renderSlots(); }, 850 + Math.random() * 450);
          }
          renderSlots();
        };
        pump();
      };
      renderSlots();
    }

    mountEventCondWidget(slot) {
      let isSet = false;
      let waiters = ["Task-1", "Task-2", "Task-3", "Task-4"];
      slot.innerHTML = `
        <div class="widget-box">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
            <strong>🚥 Event Gate &amp; Condition Notifier</strong>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button class="ctrl-btn primary" id="evSetBtn">event.set() / notify_all()</button>
              <button class="ctrl-btn" id="evOneBtn">cond.notify(1)</button>
              <button class="ctrl-btn danger-mode" id="evClearBtn">Reset</button>
            </div>
          </div>
          <div class="nodes-row">
            <div class="arch-node warn" id="evGateNode">
              <div class="arch-node-title" id="evGateState">GATE: RED — 4 Waiters Parked</div>
              <div class="arch-node-sub" id="evWaitersList">${waiters.join(", ")}</div>
            </div>
          </div>
        </div>
      `;
      const syncUi = () => {
        const node = slot.querySelector("#evGateNode");
        const st = slot.querySelector("#evGateState");
        const lst = slot.querySelector("#evWaitersList");
        if (waiters.length === 0 || isSet) {
          node.className = "arch-node ok";
          st.textContent = "GATE: GREEN — Waiters Released!";
          lst.textContent = "All waiters woken & scheduled onto _ready!";
        } else {
          node.className = "arch-node warn";
          st.textContent = `GATE: RED — ${waiters.length} Waiters Parked`;
          lst.textContent = `Sleeping: ${waiters.join(", ")}`;
        }
      };
      slot.querySelector("#evSetBtn").onclick = () => { isSet = true; waiters = []; syncUi(); };
      slot.querySelector("#evOneBtn").onclick = () => {
        if (waiters.length > 0) {
          const w = waiters.shift();
          syncUi();
          slot.querySelector("#evGateState").textContent = `notify(1) woke ${w}! (${waiters.length} waiting)`;
        }
      };
      slot.querySelector("#evClearBtn").onclick = () => { isSet = false; waiters = ["Task-1", "Task-2", "Task-3", "Task-4"]; syncUi(); };
    }

    mountQueueBeltWidget(slot) {
      const maxsize = 4;
      const items = ["J1", "J2"];
      let seq = 3;
      slot.innerHTML = `
        <div class="widget-box">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
            <strong>📦 Interactive Bounded Queue(maxsize=4)</strong>
            <div style="display:flex;gap:6px;">
              <button class="ctrl-btn primary" id="qPutBtn">await q.put()</button>
              <button class="ctrl-btn active-mode" id="qGetBtn">await q.get()</button>
            </div>
          </div>
          <div class="queue-belt" id="qBeltSlots"></div>
          <div id="qBeltMsg" style="font-size:12px;font-family:var(--font-mono);color:var(--text-secondary)">Queue: 2 / 4</div>
        </div>
      `;
      const draw = (note) => {
        const box = slot.querySelector("#qBeltSlots");
        box.innerHTML = "";
        for (let i = 0; i < maxsize; i++) {
          const d = document.createElement("div");
          d.className = `belt-slot ${i < items.length ? "filled" : ""}`;
          d.style.width = "54px";
          d.textContent = items[i] || "—";
          box.appendChild(d);
        }
        slot.querySelector("#qBeltMsg").textContent = note || `Queue: ${items.length} / ${maxsize}`;
      };
      slot.querySelector("#qPutBtn").onclick = () => {
        if (items.length >= maxsize) draw("FULL (4/4)! Producer suspended (Backpressure!)");
        else { items.push(`J${seq++}`); draw(`Put item -> ${items.length}/${maxsize}`); }
      };
      slot.querySelector("#qGetBtn").onclick = () => {
        if (items.length === 0) draw("EMPTY (0/4)! Consumer suspended waiting");
        else { const got = items.shift(); draw(`Got ${got} -> ${items.length}/${maxsize}`); }
      };
      draw();
    }

    mountCircuitBreakerWidget(slot) {
      let state = "CLOSED", failures = 0;
      slot.innerHTML = `
        <div class="widget-box">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
            <strong>🔌 Interactive Circuit Breaker</strong>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button class="ctrl-btn active-mode" id="cbOkBtn">200 OK</button>
              <button class="ctrl-btn danger-mode" id="cbFailBtn">Inject 503</button>
              <button class="ctrl-btn" id="cbCoolBtn">Cooldown → HALF-OPEN</button>
            </div>
          </div>
          <div class="nodes-row">
            <div class="arch-node ok" id="cbClosed"><div class="arch-node-title">CLOSED</div><div class="arch-node-sub">Normal</div></div>
            <div class="arch-node" id="cbOpen"><div class="arch-node-title">OPEN</div><div class="arch-node-sub">Fail-Fast 0.1ms</div></div>
            <div class="arch-node" id="cbHalf"><div class="arch-node-title">HALF-OPEN</div><div class="arch-node-sub">Probe</div></div>
          </div>
          <div id="cbMsg" style="font-size:12px;font-family:var(--font-mono);color:var(--text-secondary)">State: CLOSED | Failures: 0 / 3</div>
        </div>
      `;
      const sync = (txt) => {
        slot.querySelector("#cbClosed").className = `arch-node ${state === "CLOSED" ? "ok" : ""}`;
        slot.querySelector("#cbOpen").className = `arch-node ${state === "OPEN" ? "danger" : ""}`;
        slot.querySelector("#cbHalf").className = `arch-node ${state === "HALF-OPEN" ? "warn" : ""}`;
        slot.querySelector("#cbMsg").textContent = txt;
      };
      slot.querySelector("#cbFailBtn").onclick = () => {
        if (state === "OPEN") return sync("OPEN: Rejected in 0.1ms!");
        failures++;
        if (state === "HALF-OPEN" || failures >= 3) { state = "OPEN"; sync(`TRIPPED to OPEN after ${failures} failures!`); }
        else sync(`CLOSED | Failures: ${failures} / 3`);
      };
      slot.querySelector("#cbOkBtn").onclick = () => {
        if (state === "OPEN") return sync("OPEN: Blocked! Click Cooldown first.");
        failures = 0; state = "CLOSED"; sync("200 OK -> CLOSED (Healthy)");
      };
      slot.querySelector("#cbCoolBtn").onclick = () => { state = "HALF-OPEN"; sync("HALF-OPEN: Next call is a health probe"); };
    }

    mountTokenBucketWidget(slot) {
      let tokens = 10; const cap = 10;
      slot.innerHTML = `
        <div class="widget-box">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
            <strong>🪣 Dual Token Bucket (Capacity=10, Auto-Refill)</strong>
            <div style="display:flex;gap:6px;">
              <button class="ctrl-btn primary" id="tbSend1">Call LLM (cost=2)</button>
              <button class="ctrl-btn active-mode" id="tbBurst">Burst (cost=8)</button>
            </div>
          </div>
          <div class="meter-bar"><div id="tbFill" class="meter-fill" style="width:100%;background:var(--green)"></div></div>
          <div id="tbMsg" style="font-size:12px;font-family:var(--font-mono);color:var(--text-secondary)">Tokens: 10 / 10</div>
        </div>
      `;
      const draw = (note) => {
        const pct = Math.round((tokens / cap) * 100);
        const fill = slot.querySelector("#tbFill");
        if (!fill) return;
        fill.style.width = `${pct}%`;
        fill.style.background = pct > 40 ? "var(--green)" : pct > 15 ? "var(--amber)" : "var(--red)";
        slot.querySelector("#tbMsg").textContent = note || `Tokens: ${tokens} / ${cap}`;
      };
      const iv = setInterval(() => { if (tokens < cap) { tokens++; draw(); } }, 650);
      this.widgetCleanup = () => clearInterval(iv);
      const consume = (c) => {
        if (tokens >= c) { tokens -= c; draw(`Acquired ${c} tokens -> OK (${tokens}/${cap} left)`); }
        else draw(`Bucket low (${tokens}/${cap}) -> Sleeps OUTSIDE lock until refilled!`);
      };
      slot.querySelector("#tbSend1").onclick = () => consume(2);
      slot.querySelector("#tbBurst").onclick = () => consume(8);
    }

    mountLoopLagWidget(slot) {
      slot.innerHTML = `
        <div class="widget-box">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
            <strong>📈 Live Event Loop Lag Oscilloscope</strong>
            <div style="display:flex;gap:6px;">
              <button class="ctrl-btn danger-mode" id="lagInjectBlock">Inject time.sleep(0.25)</button>
              <button class="ctrl-btn active-mode" id="lagInjectCpu">Inject Heavy CPU</button>
            </div>
          </div>
          <canvas id="lagCanvas" class="osc-canvas" width="600" height="110"></canvas>
          <div id="lagStatus" style="font-size:12px;font-family:var(--font-mono);color:var(--green)">Loop Lag: 0.4 ms — Healthy</div>
        </div>
      `;
      const canvas = slot.querySelector("#lagCanvas");
      const ctx = canvas.getContext("2d");
      const samples = new Array(55).fill(0.5);
      let spikeVal = 0;
      const drawWave = () => {
        if (!canvas.isConnected) return;
        const next = spikeVal > 0 ? spikeVal : 0.3 + Math.random() * 0.9;
        spikeVal = Math.max(0, spikeVal * 0.45 - 5);
        samples.push(next);
        if (samples.length > 55) samples.shift();
        ctx.fillStyle = "#06090e";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.strokeStyle = next > 30 ? "#f85149" : "#3b82f6";
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        samples.forEach((v, i) => {
          const x = (i / (samples.length - 1)) * canvas.width;
          const y = Math.max(8, canvas.height - 10 - Math.min(v, 280) * 0.33);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });
        ctx.stroke();
        const status = slot.querySelector("#lagStatus");
        if (status) {
          status.style.color = next > 40 ? "var(--red)" : "var(--green)";
          status.textContent = next > 40
            ? `PYTHONASYNCIODEBUG: Slow callback ${next.toFixed(1)} ms (> 50ms)!`
            : `Loop Lag: ${next.toFixed(1)} ms — Healthy (< 10ms)`;
        }
      };
      const iv = setInterval(drawWave, 160);
      this.widgetCleanup = () => clearInterval(iv);
      slot.querySelector("#lagInjectBlock").onclick = () => { spikeVal = 250; };
      slot.querySelector("#lagInjectCpu").onclick = () => { spikeVal = 160; };
      drawWave();
    }

    mountBoundedWidget(slot) {
      let incoming = 500, workers = 20;
      slot.innerHTML = `
        <div class="widget-box">
          <strong>🛡️ Bounded vs Unbounded Concurrency</strong>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
            <div>
              <label style="font-size:12px;color:var(--text-secondary)">Items: <strong id="bndInVal">500</strong></label>
              <input id="bndInSlider" type="range" min="100" max="50000" step="100" value="500" style="width:100%;accent-color:var(--accent)" />
            </div>
            <div>
              <label style="font-size:12px;color:var(--text-secondary)">Workers: <strong id="bndWVal">20</strong></label>
              <input id="bndWSlider" type="range" min="5" max="100" step="5" value="20" style="width:100%;accent-color:var(--green)" />
            </div>
          </div>
          <div class="nodes-row">
            <div class="arch-node danger"><div class="arch-node-title">Unbounded gather()</div><div class="arch-node-sub" id="bndUnb"></div></div>
            <div class="arch-node ok"><div class="arch-node-title">Fixed Worker Pool</div><div class="arch-node-sub" id="bndBnd"></div></div>
          </div>
        </div>
      `;
      const update = () => {
        slot.querySelector("#bndInVal").textContent = incoming.toLocaleString();
        slot.querySelector("#bndWVal").textContent = workers;
        slot.querySelector("#bndUnb").textContent = `${incoming.toLocaleString()} tasks/sockets (~${((incoming * 3) / 1024).toFixed(1)} MB)`;
        slot.querySelector("#bndBnd").textContent = `${workers} tasks/sockets (~${workers * 3} KB flat!)`;
      };
      slot.querySelector("#bndInSlider").oninput = (e) => { incoming = Number(e.target.value); update(); };
      slot.querySelector("#bndWSlider").oninput = (e) => { workers = Number(e.target.value); update(); };
      update();
    }

    mountArchitectureWidget(slot, archType) {
      const maps = {
        fastapi: ["Client Burst", "Uvicorn Loop", "Async I/O / AnyIO", "Postgres / API"],
        httpx_pool: ["Coroutines", "Shared AsyncClient", "Warm TCP+TLS", "Upstream API"],
        sqlalchemy: ["Tasks", "1 AsyncSession/Task", "asyncpg Pool", "PostgreSQL"],
        redis_pipe: ["Commands", "redis.pipeline()", "1 TCP RTT", "Redis Server"],
        conn_pool: ["500 Reqs", "Pool Queue", "3 Warm Conns", "Database"],
        ws_sse: ["Browser", "reader / writer tasks", "Per-Client Queue", "Pub/Sub"],
        worker_pool: ["POST → 202", "Bounded Queue", "Worker Pool", "Background Jobs"],
        rag_dag: ["Embed Query", "TaskGroup (Vec+BM25)", "RRF Rerank", "TokenBucket → SSE"],
        prod_stack: ["Load Balancer", "4x uvloop Workers", "Breakers & Semaphores", "DB + Redis + LLM"],
        backend_flow: ["GET /dashboard", "Redis Cache", "TaskGroup + Breaker", "200 OK JSON"]
      };
      const steps = maps[archType] || maps.backend_flow;
      slot.innerHTML = `
        <div class="widget-box">
          <div style="font-size:11px;font-weight:700;color:var(--text-muted);text-transform:uppercase;">Architecture Request Pipeline</div>
          <div class="nodes-row" id="archNodesRow">
            ${steps.map((s, i) => `<div class="arch-node" data-arch-idx="${i}"><div class="arch-node-title">${escHtml(s)}</div><div class="arch-node-sub">Stage ${i + 1}</div></div>`).join("")}
          </div>
        </div>
      `;
    }

    updateFrame() {
      const sc = this.getScenario();
      const tSec = (this.tick / 10).toFixed(1);

      const scrub = this.container.querySelector("#simScrub");
      if (scrub) scrub.value = this.tick;
      const clockHud = this.container.querySelector("#simClockHud");
      if (clockHud) clockHud.textContent = `t = ${tSec}s`;
      const hudTime = this.container.querySelector("#hudTime");
      if (hudTime) hudTime.textContent = `${tSec}s`;
      const consoleTick = this.container.querySelector("#consoleTickTag");
      if (consoleTick) consoleTick.textContent = `t = ${tSec}s`;

      let activeEvt = sc.events[0] || {
        tick: 0, line: 1, phase: "Ready",
        running: [], ready: [], timers: [], waiting: [], offload: [], done: [], loopBlocked: false
      };
      const logsSoFar = [];
      for (const ev of sc.events) {
        if (ev.tick <= this.tick) {
          activeEvt = ev;
          if (ev.log) logsSoFar.push({ tick: ev.tick, ...ev.log });
        }
      }

      // Highlight code line + execution pointer
      this.container.querySelectorAll(".code-line").forEach((el) => {
        const isAct = Number(el.dataset.line) === activeEvt.line;
        el.classList.toggle("active", isAct);
        const ptr = el.querySelector(".code-ptr");
        if (ptr) ptr.textContent = isAct ? "▶" : "";
      });

      // Scroll active line into view softly if needed
      const activeLineEl = this.container.querySelector(".code-line.active");
      const codeScroll = this.container.querySelector("#simCodeLines");
      if (activeLineEl && codeScroll) {
        const top = activeLineEl.offsetTop - codeScroll.offsetTop;
        if (top < codeScroll.scrollTop || top > codeScroll.scrollTop + codeScroll.clientHeight - 40) {
          codeScroll.scrollTop = Math.max(0, top - 80);
        }
      }

      // Stdout
      const consoleOut = this.container.querySelector("#simConsoleOut");
      if (consoleOut) {
        consoleOut.innerHTML = logsSoFar.length
          ? logsSoFar.map((l) => `<div class="console-line ${l.type || ""}">[${(l.tick / 10).toFixed(1)}s] ${escHtml(l.text)}</div>`).join("")
          : `<div class="console-line info" style="opacity:0.65">Press Run / Play or Step to execute main.py...</div>`;
        consoleOut.scrollTop = consoleOut.scrollHeight;
      }

      // Loop & Background I/O Zones
      const blocked = !!activeEvt.loopBlocked;
      const wheel = this.container.querySelector("#loopWheel");
      if (wheel) {
        wheel.style.transform = `rotate(${blocked ? 0 : this.tick * 24}deg)`;
        wheel.classList.toggle("blocked", blocked);
      }

      const loopZone = this.container.querySelector("#eventLoopZoneCard");
      if (loopZone) loopZone.classList.toggle("blocked-zone", blocked);
      const loopBadge = this.container.querySelector("#loopZoneBadge");
      if (loopBadge) {
        loopBadge.textContent = blocked ? "FROZEN!" : this.tick >= sc.maxTick ? "IDLE" : "ACTIVE";
        loopBadge.style.color = blocked ? "var(--red)" : "var(--green)";
      }

      // Light up 3-step loop cycle indicator based on state
      const stepReady = this.container.querySelector("#stepReady");
      const stepPoll = this.container.querySelector("#stepPoll");
      const stepWake = this.container.querySelector("#stepWake");
      if (stepReady && stepPoll && stepWake) {
        const hasRun = (activeEvt.running || []).length > 0 || (activeEvt.ready || []).length > 0;
        const hasWait = (activeEvt.waiting || []).length > 0 || (activeEvt.timers || []).length > 0;
        stepReady.classList.toggle("lit", hasRun && !blocked);
        stepPoll.classList.toggle("lit", hasWait && !blocked);
        stepWake.classList.toggle("lit", this.tick > 0 && !blocked && (activeEvt.done || []).length > 0);
      }

      const phaseBanner = this.container.querySelector("#loopPhaseBanner");
      if (phaseBanner) {
        phaseBanner.textContent = activeEvt.phase || "";
        phaseBanner.classList.toggle("danger", blocked);
      }

      const hudStatus = this.container.querySelector("#hudLoopStatus");
      if (hudStatus) {
        hudStatus.textContent = blocked ? "BLOCKED!" : this.tick >= sc.maxTick ? "DONE" : "TICKING";
        hudStatus.style.color = blocked ? "var(--red)" : "var(--green)";
      }
      const hudDone = this.container.querySelector("#hudDoneCount");
      if (hudDone) hudDone.textContent = `${(activeEvt.done || []).length} / ${sc.tasks.length}`;

      const bgIoBadge = this.container.querySelector("#bgIoBadge");
      if (bgIoBadge) {
        const bgCount = (activeEvt.waiting || []).length + (activeEvt.offload || []).length;
        bgIoBadge.textContent = bgCount > 0 ? `${bgCount} IN FLIGHT (0% PY CPU)` : "IDLE";
      }

      // Split waiting items: timers (sleep/timer/timeout) vs OS selector I/O
      const rawWaiting = activeEvt.waiting || [];
      const timersList = activeEvt.timers || rawWaiting.filter((x) => /timer|sleep|timeout|budget|wait/i.test(x));
      const selectorList = activeEvt.timers ? rawWaiting : rawWaiting.filter((x) => !/timer|sleep|timeout|budget|wait/i.test(x));

      const renderPills = (id, list, cls) => {
        const el = this.container.querySelector(`#${id}`);
        if (!el) return;
        el.innerHTML =
          list && list.length
            ? list.map((name) => `<span class="rt-chip ${cls}">${escHtml(name)}</span>`).join("")
            : `<span style="font-size:11px;color:var(--text-muted)">—</span>`;
      };
      renderPills("qRunning", activeEvt.running, blocked ? "blocked" : "running");
      renderPills("qReady", activeEvt.ready, "ready");
      renderPills("qTimers", timersList, "io");
      renderPills("qWaiting", selectorList.length ? selectorList : rawWaiting, "io");
      renderPills("qOffload", activeEvt.offload, "offload");
      renderPills("qDone", activeEvt.done, "done");

      // Architecture pipeline stage sync
      const archNodes = this.container.querySelectorAll("#archNodesRow .arch-node");
      if (archNodes.length > 0) {
        const stageIdx = Math.min(archNodes.length - 1, Math.floor((this.tick / Math.max(1, sc.maxTick)) * archNodes.length));
        archNodes.forEach((n, i) => {
          n.className = "arch-node";
          if (blocked && i === stageIdx) n.classList.add("danger");
          else if (i < stageIdx) n.classList.add("ok");
          else if (i === stageIdx) n.classList.add("active");
        });
      }

      // Swimlane bars
      const maxTick = Math.max(1, sc.maxTick);
      sc.tasks.forEach((task) => {
        const track = this.container.querySelector(`#track-${task.id}`);
        const stateEl = this.container.querySelector(`#state-${task.id}`);
        if (!track) return;

        let html = "";
        let cursor = 0;
        let currentLabel = "IDLE";
        let currentColor = "var(--text-muted)";

        for (const seg of task.segments) {
          if (seg.start >= this.tick) break;
          if (seg.start > cursor) {
            const gapPct = ((Math.min(seg.start, this.tick) - cursor) / maxTick) * 100;
            html += `<div class="lane-seg seg-idle" style="width:${gapPct}%"></div>`;
          }
          const segEnd = Math.min(seg.end, this.tick);
          if (segEnd > seg.start) {
            const pct = ((segEnd - seg.start) / maxTick) * 100;
            const kindCls =
              seg.kind === "cpu" ? "seg-cpu"
              : seg.kind === "io" || seg.kind === "waiting" ? "seg-io"
              : seg.kind === "blocked" ? "seg-blocked"
              : seg.kind === "thread" ? "seg-thread"
              : seg.kind === "cancelled" ? "seg-cancelled"
              : "seg-idle";
            html += `<div class="lane-seg ${kindCls}" style="width:${pct}%" title="${escHtml(seg.label || seg.kind)}"></div>`;
            cursor = segEnd;
            currentLabel = seg.label || seg.kind.toUpperCase();
            currentColor =
              seg.kind === "cpu" ? "var(--green)"
              : seg.kind === "blocked" || seg.kind === "cancelled" ? "var(--red)"
              : seg.kind === "thread" ? "var(--purple)"
              : "var(--amber)";
          }
        }
        track.innerHTML = html;
        if (stateEl) {
          stateEl.textContent = currentLabel;
          stateEl.style.color = currentColor;
        }
      });
    }
  }

  function renderSandbox(mainStageEl, onBack) {
    mainStageEl.innerHTML = `
      <div class="doc-article">
        <div class="doc-breadcrumb">
          <button id="sbBackBtn">Documentation Overview</button> <span>/</span> <span>Live Loop Sandbox</span>
        </div>
        <div class="doc-title-row">
          <div>
            <h1>Live Event Loop &amp; Background I/O Sandbox</h1>
            <p class="doc-lead">Experiment with full runnable asyncio programs, concurrency limits, and blocking traps while inspecting the Event Loop &amp; OS Selector in real time.</p>
          </div>
        </div>
        <div class="wb-controller" style="border:1px solid var(--border);border-radius:var(--radius);margin-bottom:16px;">
          <div class="ctrl-group">
            <label style="font-size:12.5px;font-weight:600">Tasks:
              <select id="sbTasks" class="speed-select">
                <option value="3">3 Tasks</option>
                <option value="5" selected>5 Tasks</option>
                <option value="7">7 Tasks</option>
              </select>
            </label>
            <label style="font-size:12.5px;font-weight:600">Pattern:
              <select id="sbMode" class="speed-select">
                <option value="async">Async TaskGroup (Concurrent I/O)</option>
                <option value="sem2">Bounded Semaphore(2)</option>
                <option value="sync">Synchronous (Sequential Blocking)</option>
                <option value="block_trap">Async + time.sleep() Blocking Trap</option>
              </select>
            </label>
            <button id="sbGenerateBtn" class="ctrl-btn primary">⚡ Generate &amp; Run</button>
          </div>
        </div>
        <div id="sbMount"></div>
      </div>
    `;
    mainStageEl.querySelector("#sbBackBtn").onclick = onBack;

    let activeSim = null;
    const generate = () => {
      if (activeSim) activeSim.destroy();
      const count = Number(mainStageEl.querySelector("#sbTasks").value);
      const mode = mainStageEl.querySelector("#sbMode").value;
      const durations = [12, 8, 16, 10, 14, 9, 11].slice(0, count);
      const tasks = [];
      const events = [];
      let maxTick = 30;
      let code = "";

      if (mode === "sync") {
        let cur = 0;
        durations.forEach((d, i) => {
          tasks.push({
            id: `t${i}`, name: `job_${i + 1}(${(d / 10).toFixed(1)}s)`,
            segments: [{ start: cur, end: cur + 2, kind: "cpu", label: "START" }, { start: cur + 2, end: cur + d, kind: "blocked", label: "BLOCK" }]
          });
          events.push({
            tick: cur, line: 8, phase: `Blocking on job_${i + 1} — Event Loop N/A`,
            running: [`job_${i + 1}`], ready: [], waiting: [], done: Array.from({ length: i }, (_, k) => `job_${k + 1}`),
            loopBlocked: true, log: { text: `Running job_${i + 1} (${(d / 10).toFixed(1)}s)...`, type: "warn" }
          });
          cur += d;
        });
        maxTick = cur + 2;
        events.push({ tick: cur, line: 10, phase: `Finished sequentially in ${(cur / 10).toFixed(1)}s`, running: [], ready: [], waiting: [], done: tasks.map((_, i) => `job_${i + 1}`), loopBlocked: false, log: { text: `Total time: ${(cur / 10).toFixed(1)}s`, type: "err" } });
        code = `import time\n\ndef sync_job(idx: int, sec: float) -> None:\n    print(f"Running job_{idx} ({sec}s)...")\n    time.sleep(sec)\n\ndef main() -> None:\n    durations = [${durations.map((d) => (d / 10).toFixed(1)).join(", ")}]\n    for i, sec in enumerate(durations, 1):\n        sync_job(i, sec)\n\nif __name__ == "__main__":\n    main()`;
      } else if (mode === "async") {
        maxTick = Math.max(...durations) + 4;
        durations.forEach((d, i) => {
          tasks.push({
            id: `t${i}`, name: `job_${i + 1}(${(d / 10).toFixed(1)}s)`,
            segments: [{ start: i, end: i + 2, kind: "cpu", label: "START" }, { start: i + 2, end: d + 2, kind: "io", label: "BG I/O" }, { start: d + 2, end: d + 3, kind: "cpu", label: "DONE" }]
          });
        });
        events.push({ tick: 0, line: 10, phase: `TaskGroup schedules all ${count} coroutines onto _ready`, running: ["job_1"], ready: tasks.slice(1).map((_, i) => `job_${i + 2}`), waiting: [], done: [], log: { text: `Scheduled ${count} async jobs`, type: "info" } });
        events.push({ tick: 5, line: 5, phase: "All jobs parked in Background I/O (0% Python CPU)", running: [], ready: [], waiting: tasks.map((_, i) => `job_${i + 1}`), done: [], log: { text: "Background I/O running concurrently...", type: "info" } });
        events.push({ tick: maxTick - 1, line: 12, phase: `All ${count} finished in ${(maxTick / 10).toFixed(1)}s!`, running: [], ready: [], waiting: [], done: tasks.map((_, i) => `job_${i + 1}`), log: { text: `Total time: ~${(maxTick / 10).toFixed(1)}s!`, type: "ok" } });
        code = `import asyncio\n\nasync def async_job(idx: int, sec: float) -> None:\n    print(f"Start job_{idx}")\n    await asyncio.sleep(sec)\n    print(f"Done job_{idx}")\n\nasync def main() -> None:\n    durations = [${durations.map((d) => (d / 10).toFixed(1)).join(", ")}]\n    async with asyncio.TaskGroup() as tg:\n        for i, sec in enumerate(durations, 1):\n            tg.create_task(async_job(i, sec))\n\nif __name__ == "__main__":\n    asyncio.run(main())`;
      } else if (mode === "sem2") {
        const slotEnd = [0, 0];
        durations.forEach((d, i) => {
          const sIdx = slotEnd[0] <= slotEnd[1] ? 0 : 1;
          const start = slotEnd[sIdx];
          const end = start + d;
          slotEnd[sIdx] = end;
          const segs = [];
          if (start > 0) segs.push({ start: 0, end: start, kind: "waiting", label: "QUEUED" });
          segs.push({ start, end, kind: "io", label: `SLOT ${sIdx + 1}` });
          tasks.push({ id: `t${i}`, name: `job_${i + 1}`, segments: segs });
        });
        maxTick = Math.max(...slotEnd) + 2;
        events.push({ tick: 0, line: 5, phase: "Semaphore(2) limits active background I/O to 2 slots", running: ["job_1", "job_2"], ready: [], waiting: tasks.slice(2).map((_, i) => `job_${i + 3} (sem)`), done: [], log: { text: "2 active, others queued in Semaphore", type: "info" } });
        events.push({ tick: maxTick - 1, line: 10, phase: "All bounded tasks finished!", running: [], ready: [], waiting: [], done: tasks.map((_, i) => `job_${i + 1}`), log: { text: `Done in ${(maxTick / 10).toFixed(1)}s`, type: "ok" } });
        code = `import asyncio\n\nasync def bounded_job(sem: asyncio.Semaphore, idx: int, sec: float) -> None:\n    async with sem:\n        print(f"Slot acquired for job_{idx}")\n        await asyncio.sleep(sec)\n\nasync def main() -> None:\n    sem = asyncio.Semaphore(2)\n    durations = [${durations.map((d) => (d / 10).toFixed(1)).join(", ")}]\n    async with asyncio.TaskGroup() as tg:\n        for i, sec in enumerate(durations, 1):\n            tg.create_task(bounded_job(sem, i, sec))\n\nif __name__ == "__main__":\n    asyncio.run(main())`;
      } else {
        maxTick = 32;
        tasks.push({ id: "t0", name: "job_1 (time.sleep!)", segments: [{ start: 0, end: 22, kind: "blocked", label: "FROZEN LOOP!" }] });
        for (let i = 1; i < count; i++) {
          tasks.push({ id: `t${i}`, name: `job_${i + 1} (Starved)`, segments: [{ start: 0, end: 22, kind: "blocked", label: "STARVED" }, { start: 22, end: 30, kind: "io", label: "LATE" }] });
        }
        events.push({ tick: 1, line: 5, phase: "job_1 called blocking time.sleep(2.2) — Loop Frozen!", running: ["job_1 (blocking)"], ready: tasks.slice(1).map((_, i) => `job_${i + 2}`), waiting: [], done: [], loopBlocked: true, log: { text: "CRITICAL: Event loop frozen for 2.2s!", type: "err" } });
        events.push({ tick: 22, line: 9, phase: "Unblocked; starved tasks finally run", running: ["Starved tasks"], ready: [], waiting: [], done: ["job_1"], loopBlocked: false, log: { text: "All tasks delayed +2.2s!", type: "warn" } });
        code = `import asyncio\nimport time\n\nasync def buggy_job() -> None:\n    time.sleep(2.2)  # BUG: freezes entire event loop!\n\nasync def healthy_job(idx: int) -> None:\n    await asyncio.sleep(0.5)\n    print(f"job_{idx} finished")\n\nasync def main() -> None:\n    await asyncio.gather(buggy_job(), *(healthy_job(i) for i in range(2, ${count + 1})))\n\nif __name__ == "__main__":\n    asyncio.run(main())`;
      }

      activeSim = new SimulatorController(mainStageEl.querySelector("#sbMount"), {
        sim: {
          engine: "timeline",
          defaultScenario: "custom",
          scenarios: {
            custom: { label: `${mode.toUpperCase()} (${count} Tasks)`, badge: mode === "block_trap" || mode === "sync" ? "danger" : "ok", maxTick, cores: 1, code, tasks, events }
          }
        }
      });
      setTimeout(() => activeSim.togglePlay(), 80);
    };

    mainStageEl.querySelector("#sbGenerateBtn").onclick = generate;
    mainStageEl.querySelector("#sbMode").onchange = generate;
    mainStageEl.querySelector("#sbTasks").onchange = generate;
    generate();
    return () => { if (activeSim) activeSim.destroy(); };
  }

  ns.SimulatorController = SimulatorController;
  ns.renderSandbox = renderSandbox;
  ns.highlightPythonBlock = highlightPythonBlock;
  ns.escHtml = escHtml;
})(window.AsyncVisual);
