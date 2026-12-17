import { Download, FileSpreadsheet, RotateCcw, Upload } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useAtlas } from "../atlas/context";
import { exportAnkiCsv } from "../store/anki";
import { applySpellSetting } from "../store/session";
import { isMastered } from "../store/srs";
import { clearKnown, dayKey, exportBackup, importBackup, resetProgress, store, useStore, type Settings } from "../store/store";
import { Heatmap } from "../ui/Heatmap";
import { OfflinePacks } from "../ui/OfflinePacks";
import { toast } from "../ui/Toast";
import "../styles/me-extras.css";
import { streakOf } from "./Today";

export function Me({ privateAvailable }: { privateAvailable: boolean }) {
  const atlas = useAtlas();
  const progress = useStore((s) => s.progress);
  const settings = useStore((s) => s.settings);
  const saveError = useStore((s) => s.saveError);
  const file = useRef<HTMLInputElement>(null);
  const [customDaily, setCustomDaily] = useState(() => String(settings.dailyNew));
  useEffect(() => {
    setCustomDaily(String(settings.dailyNew));
  }, [settings.dailyNew]);

  const stats = useMemo(() => {
    const cards = Object.values(progress.cards);
    const days = Object.values(progress.days);
    const r = days.reduce((n, d) => n + d.r, 0);
    const c = days.reduce((n, d) => n + d.c, 0);
    const t = days.reduce((n, d) => n + d.t, 0);
    const now = Date.now();
    const forecast = Array.from({ length: 7 }, (_, i) => {
      const end = new Date();
      end.setHours(23, 59, 59, 999);
      end.setDate(end.getDate() + i);
      const start = new Date(end);
      start.setHours(0, 0, 0, 0);
      return cards.filter((x) => (i === 0 ? x.due <= end.getTime() : x.due >= start.getTime() && x.due <= end.getTime())).length;
    });
    void now;
    return { learned: cards.length, mastered: cards.filter(isMastered).length, reviews: r, accuracy: r ? Math.round((c / r) * 100) : 0, minutes: Math.round(t / 60), forecast };
  }, [progress]);

  const set = (patch: Partial<Settings>) => store.settings(patch);
  const download = () => {
    const blob = new Blob([exportBackup()], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `word-atlas-backup-${dayKey()}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  };
  const downloadAnki = () => {
    const { csv, count } = exportAnkiCsv(atlas, progress);
    if (!count) return toast("還沒有已學或收藏的詞，先去學幾個吧。", "warn");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `word-atlas-anki-${dayKey()}.csv`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    toast(`已匯出 ${count} 個詞（Anki CSV）`, "ok");
  };
  const restore = async (f: File) => {
    if (f.size > 30 * 1024 * 1024) return toast("檔案太大，不像是學習備份。", "warn");
    const existing = Object.keys(store.get().progress.cards).length;
    if (existing && !confirm(`匯入備份會覆蓋當前 ${existing} 個詞的學習記錄，確定繼續？`)) return;
    const r = importBackup(await f.text());
    toast(r.ok ? `已恢復 ${r.cards} 個詞的記憶` : r.error, r.ok ? "ok" : "warn");
  };
  const maxF = Math.max(1, ...stats.forecast);

  return (
    <div className="page me">
      <header className="page-head">
        <p className="eyebrow">我的</p>
        <h1 className="display">你的星空</h1>
      </header>

      <dl className="stat-strip">
        <div>
          <dt>連續學習</dt>
          <dd>
            {streakOf(progress.days)}
            <small>天</small>
          </dd>
        </div>
        <div>
          <dt>已點亮</dt>
          <dd>{stats.learned.toLocaleString()}</dd>
        </div>
        <div>
          <dt>長期記住</dt>
          <dd>{stats.mastered.toLocaleString()}</dd>
        </div>
        <div>
          <dt>首次正確率</dt>
          <dd>
            {stats.accuracy}
            <small>%</small>
          </dd>
        </div>
        <div>
          <dt>學習時長</dt>
          <dd>
            {stats.minutes}
            <small>分鐘</small>
          </dd>
        </div>
      </dl>

      <section className="panel starlight-panel">
        <Heatmap days={progress.days} />
      </section>

      <div className="me-grid">
        <section className="panel">
          <h3 className="eyebrow">未來 7 天的複習量</h3>
          <ol className="forecast">
            {stats.forecast.map((n, i) => (
              <li key={i}>
                <span style={{ height: `${(n / maxF) * 100}%` }} />
                <b>{n}</b>
                <small>{i === 0 ? "今天" : i === 1 ? "明天" : `+${i}`}</small>
              </li>
            ))}
          </ol>
        </section>

        <section className="panel settings">
          <h3 className="eyebrow">學習設定</h3>
          <Field label="每日新詞" hint="複習不設上限，算法只安排快要遺忘的詞。">
            <div className="daily-new-control">
              <div className="segmented">
                {[5, 10, 15, 20, 30, 50].map((n) => (
                  <button key={n} className={settings.dailyNew === n ? "is-on" : ""} onClick={() => set({ dailyNew: n })}>
                    {n}
                  </button>
                ))}
              </div>
              <label className="daily-new-custom">
                <span>自訂</span>
                <input
                  type="number"
                  min={1}
                  max={100}
                  inputMode="numeric"
                  aria-label="自訂每日新詞數"
                  value={customDaily}
                  onChange={(e) => {
                    const raw = e.target.value;
                    setCustomDaily(raw);
                    const n = parseInt(raw, 10);
                    if (Number.isFinite(n) && n >= 1 && n <= 100) set({ dailyNew: n });
                  }}
                  onBlur={() => {
                    const n = parseInt(customDaily, 10);
                    if (!Number.isFinite(n)) {
                      setCustomDaily(String(settings.dailyNew));
                    } else {
                      const clamped = Math.max(1, Math.min(100, Math.round(n)));
                      set({ dailyNew: clamped });
                      setCustomDaily(String(clamped));
                    }
                  }}
                />
              </label>
            </div>
          </Field>
          <Field label="從哪個難度開始" hint="跳過已經熟悉的低級別詞。">
            <div className="segmented">
              {atlas.cefr.map((l, i) => (
                <button key={l} className={settings.startLevel === i ? "is-on" : ""} onClick={() => set({ startLevel: i })}>
                  {l}
                </button>
              ))}
            </div>
          </Field>
          <Field label="目標記憶率" hint="越高複習越頻繁。90% 是大多數人的甜點。">
            <div className="segmented">
              {[0.85, 0.9, 0.95].map((n) => (
                <button key={n} className={settings.retention === n ? "is-on" : ""} onClick={() => set({ retention: n })}>
                  {Math.round(n * 100)}%
                </button>
              ))}
            </div>
          </Field>
          <Field label="發音">
            <div className="segmented">
              <button className={settings.accent === "uk" ? "is-on" : ""} onClick={() => set({ accent: "uk" })}>
                英式
              </button>
              <button className={settings.accent === "us" ? "is-on" : ""} onClick={() => set({ accent: "us" })}>
                美式
              </button>
            </div>
          </Field>
          <Field label="外觀">
            <div className="segmented">
              {(
                [
                  ["system", "跟隨系統"],
                  ["light", "淺色"],
                  ["dark", "深色"],
                ] as const
              ).map(([k, l]) => (
                <button key={k} className={settings.theme === k ? "is-on" : ""} onClick={() => set({ theme: k })}>
                  {l}
                </button>
              ))}
            </div>
          </Field>
          <Toggle label="自動播放發音" on={settings.autoplay} set={(v) => set({ autoplay: v })} />
          <Toggle label="介面音效" on={settings.sfx} set={(v) => set({ sfx: v })} />
          <Toggle label="開屏動畫（每天一次）" on={settings.splash} set={(v) => set({ splash: v })} />
          <Toggle
            label="複習時加入拼寫題"
            on={settings.spell}
            set={(v) => {
              set({ spell: v });
              if (!v) {
                const nextSettings = { ...store.get().settings, spell: false };
                store.progress((p) => applySpellSetting(atlas, p, nextSettings));
              }
            }}
          />
          {privateAvailable && (
            <Field label="詞庫" hint="私人詞庫只在本機開發伺服器中可用，不會被打包發佈。">
              <div className="segmented">
                <button className={settings.dataset === "open" ? "is-on" : ""} onClick={() => set({ dataset: "open" })}>
                  開放圖鑑
                </button>
                <button className={settings.dataset === "private" ? "is-on" : ""} onClick={() => set({ dataset: "private" })}>
                  私人 8000
                </button>
              </div>
            </Field>
          )}
        </section>

        <section className="panel">
          <h3 className="eyebrow">資料與離線</h3>
          <p className="muted">進度只存在這臺裝置的瀏覽器裡：沒有帳號，沒有伺服器。換裝置時，匯出備份再匯入即可。</p>
          {saveError && <p className="warn-text">瀏覽器拒絕儲存（可能是無痕模式或空間已滿）。請儘快匯出備份。</p>}
          <div className="data-actions">
            <button className="btn btn-ghost" onClick={download}>
              <Download size={18} /> 匯出備份
            </button>
            <button className="btn btn-ghost" onClick={downloadAnki}>
              <FileSpreadsheet size={18} /> 匯出 Anki CSV
            </button>
            <button className="btn btn-ghost" onClick={() => file.current?.click()}>
              <Upload size={18} /> 匯入備份
            </button>
            <input ref={file} type="file" accept="application/json,.json" hidden onChange={(e) => e.target.files?.[0] && restore(e.target.files[0]).finally(() => (e.target.value = ""))} />
            <button
              className="btn btn-ghost btn-danger"
              onClick={() => {
                if (confirm("確定清空這個詞庫的全部學習記錄？此操作無法撤銷，建議先匯出備份。")) {
                  resetProgress();
                  toast("學習記錄已清空");
                }
              }}
            >
              <RotateCcw size={18} /> 清空記錄
            </button>
          </div>
          {(progress.known?.length ?? 0) > 0 && (
            <div className="known-row">
              <span>
                手動標熟：<b>{progress.known!.length}</b> 詞
              </span>
              <button
                type="button"
                className="btn btn-ghost known-row-btn"
                onClick={() => {
                  const count = progress.known?.length ?? 0;
                  if (confirm(`確定將這 ${count} 個手動標熟的詞全部恢復為待學？`)) {
                    clearKnown();
                    toast("已全部恢復為待學", "ok");
                  }
                }}
              >
                全部恢復待學
              </button>
            </div>
          )}
          <OfflinePacks />
        </section>
      </div>
    </div>
  );
}

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div className="field">
      <div>
        <b>{label}</b>
        {hint && <small>{hint}</small>}
      </div>
      {children}
    </div>
  );
}

function Toggle({ label, on, set }: { label: string; on: boolean; set: (v: boolean) => void }) {
  return (
    <label className="field toggle">
      <b>{label}</b>
      <input type="checkbox" role="switch" checked={on} onChange={(e) => set(e.target.checked)} />
      <span className="switch" aria-hidden="true" />
    </label>
  );
}
