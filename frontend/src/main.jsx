import { useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

const CATS = { "": "All", home: "Home", outside: "Outside", bank: "Bank and hospital", study: "Study and work" };

function App() {
  const [q, setQ] = useState(""), [cat, setCat] = useState(""), [lang, setLang] = useState("mr");
  const [res, setRes] = useState(null), [msg, setMsg] = useState("");
  async function search(e) {
    e.preventDefault();
    if (q.trim().length < 2) return;
    setMsg("Searching…"); setRes(null);
    try {
      const r = await fetch("http://localhost:8000/search", { method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ q, category: cat, lang }) });
      if (!r.ok) throw new Error();
      const d = await r.json();
      setRes(d); setMsg(d.length ? `${d.length} results` : "No good match. Try other words or ask someone nearby.");
    } catch { setMsg("Search failed. Check that the backend is running."); }
  }
  return (
    <main>
      <h1>Saathi</h1>
      <form onSubmit={search}>
        <label>What do you need help with?
          <textarea value={q} maxLength={300} onChange={e => setQ(e.target.value)} />
        </label>
        <label>Category
          <select value={cat} onChange={e => setCat(e.target.value)}>
            {Object.entries(CATS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
        </label>
        <label>Answer language
          <select value={lang} onChange={e => setLang(e.target.value)}>
            <option value="mr">मराठी</option><option value="hi">हिन्दी</option><option value="en">English</option>
          </select>
        </label>
        <button>Find help</button>
      </form>
      <p role="status">{msg}</p>
      {res?.map(r => (
        <article key={r.id} lang={lang}>
          <h2>{r.title}</h2><p>{r.steps}</p><p><b>Aids:</b> {r.aids}</p>
          <blockquote>{r.say}</blockquote>
          <small>Source: {r.source}. Not yet verified by an expert.</small>
        </article>
      ))}
      <a className="sos" href="tel:112">Emergency: call 112</a>
    </main>
  );
}
createRoot(document.getElementById("root")).render(<App />);
