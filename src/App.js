// App.js — Data Concierge Frontend
// Stack: React 18 + CSS-in-JS (no Tailwind required)
// Run: npx create-react-app data-concierge && replace src/App.js
//   OR: npm create vite@latest data-concierge -- --template react && replace src/App.jsx

import { useState, useRef, useEffect, useCallback } from "react";
import { Analytics } from '@vercel/analytics/react';

const API_URL = "https://project-9u5pi.vercel.app/api/consultar";

const DEFAULT_SUGGESTIONS = [
  "¿Cuántas tiendas activas hay en Colombia?",
  "Muestra las dark kitchens suspendidas",
  "¿Qué marcas pertenecen al Top 100?",
  "Tiendas del gerente Ricardo",
];

// ── Styles ────────────────────────────────────────────────────────────────────
const styles = {
  root: {
    fontFamily: "'DM Sans', system-ui, sans-serif",
    background: "#f8f7f4",
    minHeight: "100vh",
    color: "#1a1a2e",
  },
  shell: {
    maxWidth: 780,
    margin: "0 auto",
    padding: "2.5rem 1.5rem 5rem",
  },
  header: {
    textAlign: "center",
    marginBottom: "2.5rem",
  },
  eyebrow: {
    fontSize: 11,
    fontWeight: 500,
    letterSpacing: "0.12em",
    textTransform: "uppercase",
    color: "#a09cac",
    marginBottom: 8,
  },
  title: {
    fontFamily: "'DM Serif Display', Georgia, serif",
    fontSize: "2.3rem",
    fontWeight: 400,
    lineHeight: 1.15,
    marginBottom: 6,
    color: "#1a1a2e",
  },
  titleEm: {
    fontStyle: "italic",
    color: "#e8b86d",
  },
  subtitle: {
    fontSize: 14,
    color: "#6b6878",
    fontWeight: 300,
  },
  tableBadge: {
    display: "inline-block",
    background: "#f0ede8",
    border: "0.5px solid rgba(0,0,0,0.14)",
    borderRadius: 4,
    padding: "2px 8px",
    fontSize: 11,
    fontFamily: "'Courier New', monospace",
    color: "#6b6878",
    marginLeft: 8,
    verticalAlign: "middle",
  },
  serverBadge: {
    display: "inline-flex",
    alignItems: "center",
    gap: 5,
    background: "#eaf3de",
    border: "0.5px solid #639922",
    borderRadius: 99,
    padding: "3px 12px",
    fontSize: 11,
    fontWeight: 500,
    color: "#3b6d11",
    marginTop: 10,
  },
  serverDot: {
    width: 6,
    height: 6,
    borderRadius: "50%",
    background: "#639922",
  },
  searchCard: {
    background: "#ffffff",
    border: "0.5px solid rgba(0,0,0,0.14)",
    borderRadius: 12,
    padding: "1.25rem",
    marginBottom: "1rem",
  },
  searchRow: {
    display: "flex",
    gap: 10,
    alignItems: "flex-start",
  },
  textarea: {
    flex: 1,
    fontFamily: "'DM Sans', system-ui, sans-serif",
    fontSize: 15,
    fontWeight: 300,
    color: "#1a1a2e",
    background: "#f8f7f4",
    border: "0.5px solid rgba(0,0,0,0.14)",
    borderRadius: 8,
    padding: "12px 16px",
    resize: "none",
    minHeight: 56,
    outline: "none",
    lineHeight: 1.5,
    transition: "border-color 0.15s, background 0.15s",
  },
  textareaFocus: {
    borderColor: "#e8b86d",
    background: "#ffffff",
  },
  btnSend: {
    background: "#1a1a2e",
    color: "#fff",
    border: "none",
    borderRadius: 8,
    padding: "14px 20px",
    fontFamily: "'DM Sans', system-ui, sans-serif",
    fontSize: 13,
    fontWeight: 500,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: 7,
    whiteSpace: "nowrap",
    minHeight: 56,
    transition: "background 0.15s",
  },
  btnSendDisabled: {
    background: "#a09cac",
    cursor: "not-allowed",
  },
  suggestionsRow: {
    display: "flex",
    flexWrap: "wrap",
    gap: 7,
    marginTop: "1rem",
    alignItems: "center",
  },
  suggLabel: {
    fontSize: 11,
    fontWeight: 500,
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    color: "#a09cac",
    marginRight: 3,
  },
  chip: {
    background: "#ffffff",
    border: "0.5px solid rgba(0,0,0,0.14)",
    borderRadius: 99,
    padding: "6px 14px",
    fontSize: 12.5,
    fontWeight: 400,
    color: "#6b6878",
    cursor: "pointer",
    fontFamily: "'DM Sans', system-ui, sans-serif",
    transition: "all 0.15s",
  },
  resultsArea: {
    display: "flex",
    flexDirection: "column",
    gap: 12,
  },
  resultCard: {
    background: "#ffffff",
    border: "0.5px solid rgba(0,0,0,0.14)",
    borderRadius: 12,
    overflow: "hidden",
    animation: "fadeIn 0.3s ease",
  },
  cardHeader: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    padding: "14px 18px",
    borderBottom: "0.5px solid rgba(0,0,0,0.09)",
    background: "#f8f7f4",
  },
  cardLabel: {
    fontSize: 11,
    fontWeight: 500,
    letterSpacing: "0.1em",
    textTransform: "uppercase",
    color: "#6b6878",
  },
  cardBody: {
    padding: 18,
  },
  explicacion: {
    fontSize: 15,
    fontWeight: 300,
    color: "#1a1a2e",
    lineHeight: 1.65,
  },
  advertenciaBox: {
    background: "#faeeda",
    border: "0.5px solid #ba7517",
    borderRadius: 8,
    padding: "12px 16px",
    marginTop: 14,
    display: "flex",
    gap: 10,
    alignItems: "flex-start",
  },
  advertenciaText: {
    fontSize: 13,
    color: "#633806",
    fontWeight: 400,
    lineHeight: 1.55,
  },
  sqlSection: {
    marginTop: 14,
  },
  sqlHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  sqlTitle: {
    fontSize: 11,
    fontWeight: 500,
    letterSpacing: "0.1em",
    textTransform: "uppercase",
    color: "#a09cac",
  },
  btnCopy: {
    background: "#f8f7f4",
    border: "0.5px solid rgba(0,0,0,0.14)",
    borderRadius: 6,
    padding: "5px 12px",
    fontSize: 12,
    fontWeight: 500,
    color: "#6b6878",
    cursor: "pointer",
    fontFamily: "'DM Sans', system-ui, sans-serif",
    display: "flex",
    alignItems: "center",
    gap: 5,
    transition: "all 0.15s",
  },
  btnCopied: {
    color: "#3b6d11",
    borderColor: "#639922",
    background: "#eaf3de",
  },
  sqlBlock: {
    background: "#f7f6f3",
    border: "0.5px solid #e0ddd7",
    borderRadius: 8,
    padding: "14px 16px",
    fontFamily: "'Courier New', 'Menlo', monospace",
    fontSize: 12.5,
    color: "#1a1a2e",
    whiteSpace: "pre-wrap",
    wordBreak: "break-word",
    lineHeight: 1.65,
    margin: 0,
  },
  chatArea: {
    display: "flex",
    flexDirection: "column",
    gap: 8,
    marginBottom: 12,
  },
  bubbleUser: {
    padding: "10px 16px",
    borderRadius: 8,
    fontSize: 14,
    lineHeight: 1.55,
    maxWidth: "85%",
    background: "#1a1a2e",
    color: "#fff",
    alignSelf: "flex-end",
    marginLeft: "auto",
    fontWeight: 300,
  },
  bubbleAssistant: {
    padding: "10px 16px",
    borderRadius: 8,
    fontSize: 14,
    lineHeight: 1.55,
    maxWidth: "85%",
    background: "#f8f7f4",
    border: "0.5px solid rgba(0,0,0,0.14)",
    color: "#1a1a2e",
    fontWeight: 300,
  },
  needLabel: {
    fontSize: 11,
    fontWeight: 500,
    letterSpacing: "0.07em",
    textTransform: "uppercase",
    color: "#0c447c",
    marginBottom: 5,
    opacity: 0.7,
  },
  replyHint: {
    fontSize: 12,
    color: "#a09cac",
    fontWeight: 300,
  },
  emptyState: {
    textAlign: "center",
    padding: "3rem 1rem",
    color: "#a09cac",
    fontSize: 14,
    fontWeight: 300,
  },
  errorBanner: {
    background: "#fcebeb",
    border: "0.5px solid #e24b4a",
    borderRadius: 8,
    padding: "10px 14px",
    fontSize: 13,
    color: "#791f1f",
    marginBottom: 12,
  },
};

// ── Spinner SVG ───────────────────────────────────────────────────────────────
function Spinner() {
  return (
    <svg
      width="16" height="16"
      viewBox="0 0 16 16"
      fill="none"
      style={{ animation: "spin 0.7s linear infinite" }}
    >
      <circle cx="8" cy="8" r="6" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
      <path d="M8 2a6 6 0 016 6" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

// ── CopyIcon ──────────────────────────────────────────────────────────────────
function CopyIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
      <rect x="5" y="5" width="9" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.2" />
      <path d="M3 11H2a1 1 0 01-1-1V2a1 1 0 011-1h8a1 1 0 011 1v1" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
      <path d="M2 8l4 4 8-8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// ── StatusDot ─────────────────────────────────────────────────────────────────
function StatusDot({ status }) {
  const colors = { success: "#639922", need_info: "#378add", error: "#e24b4a" };
  return (
    <div style={{
      width: 8, height: 8, borderRadius: "50%", flexShrink: 0,
      background: colors[status] || colors.error,
    }} />
  );
}

// ── SqlBlock ──────────────────────────────────────────────────────────────────
function SqlBlock({ sql }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(sql).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div style={styles.sqlSection}>
      <div style={styles.sqlHeader}>
        <span style={styles.sqlTitle}>Snowflake SQL</span>
        <button
          style={{ ...styles.btnCopy, ...(copied ? styles.btnCopied : {}) }}
          onClick={handleCopy}
        >
          {copied ? <CheckIcon /> : <CopyIcon />}
          {copied ? "¡Copiado!" : "Copiar SQL"}
        </button>
      </div>
      <pre style={styles.sqlBlock}>{sql}</pre>
    </div>
  );
}

// ── ResultCard ────────────────────────────────────────────────────────────────
function ResultCard({ question, data }) {
  const labels = {
    success: "Consulta generada",
    need_info: "Necesito más información",
    error: "Error",
  };

  return (
    <div style={styles.resultCard}>
      <div style={styles.cardHeader}>
        <StatusDot status={data.status} />
        <span style={styles.cardLabel}>{labels[data.status] || "Respuesta"}</span>
      </div>
      <div style={styles.cardBody}>
        {data.status === "need_info" ? (
          <>
            <div style={styles.chatArea}>
              <div style={styles.bubbleUser}>{question}</div>
              <div style={styles.bubbleAssistant}>
                <div style={styles.needLabel}>Necesito más datos</div>
                {data.explicacion}
              </div>
            </div>
            <p style={styles.replyHint}>Responde en el buscador de arriba para continuar la conversación.</p>
          </>
        ) : (
          <>
            <p style={styles.explicacion}>{data.explicacion}</p>
            {data.advertencia && (
              <div style={styles.advertenciaBox}>
                <span style={{ fontSize: 14, flexShrink: 0, marginTop: 1 }}>⚠</span>
                <span style={styles.advertenciaText}>{data.advertencia}</span>
              </div>
            )}
            {data.sql && <SqlBlock sql={data.sql} />}
          </>
        )}
      </div>
    </div>
  );
}

// ── Main App ──────────────────────────────────────────────────────────────────
export default function App() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [suggestions, setSuggestions] = useState(DEFAULT_SUGGESTIONS);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [focused, setFocused] = useState(false);
  const textareaRef = useRef(null);
  const conversationHistory = useRef([]);

  // Load Google Fonts
  useEffect(() => {
    const link = document.createElement("link");
    link.href = "https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);

    // Inject keyframes
    const style = document.createElement("style");
    style.textContent = `
      @keyframes fadeIn { from { opacity:0; transform: translateY(6px); } to { opacity:1; transform:none; } }
      @keyframes spin { to { transform: rotate(360deg); } }
      @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
      * { box-sizing: border-box; margin: 0; padding: 0; }
      body { background: #f8f7f4; }
      textarea:focus { outline: none; }
    `;
    document.head.appendChild(style);
  }, []);

  const handleSend = useCallback(async () => {
    const question = query.trim();
    if (!question || loading) return;

    setLoading(true);
    setError(null);
    setQuery("");

    conversationHistory.current.push({ role: "user", content: question });

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          pregunta: question,
          historial: conversationHistory.current.slice(0, -1),
        }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.explicacion || `HTTP ${res.status}`);
      }

      const data = await res.json();

      conversationHistory.current.push({
        role: "assistant",
        content: JSON.stringify(data),
      });

      setResults((prev) => [{ question, data, id: Date.now() }, ...prev]);

      if (data.preguntas_sugeridas?.length > 0) {
        setSuggestions(data.preguntas_sugeridas);
      }
    } catch (err) {
      conversationHistory.current.pop();
      const msg = err.message.includes("fetch")
        ? "No se pudo conectar con localhost:3001. Verifica que el servidor esté corriendo."
        : err.message;
      setError(msg);
      setResults((prev) => [{
        question,
        data: {
          status: "error",
          sql: null,
          explicacion: msg,
          advertencia: null,
          preguntas_sugeridas: DEFAULT_SUGGESTIONS,
        },
        id: Date.now(),
      }, ...prev]);
    } finally {
      setLoading(false);
      textareaRef.current?.focus();
    }
  }, [query, loading]);

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleChip = (text) => {
    setQuery(text);
    textareaRef.current?.focus();
  };

  return (
    <div style={styles.root}>
      <div style={styles.shell}>

        {/* Header */}
        <div style={styles.header}>
          <div style={styles.eyebrow}>Backend · localhost:3001</div>
          <h1 style={styles.title}>
            Data <em style={styles.titleEm}>Concierge</em>
          </h1>
          <p style={styles.subtitle}>
            Tu consultor de datos inteligente
            <span style={styles.tableBadge}>A_SCORECARD_REST4</span>
          </p>
          <div style={{ display: "flex", justifyContent: "center", marginTop: 10 }}>
            <div style={styles.serverBadge}>
              <div style={{ ...styles.serverDot, animation: "pulse 2s infinite" }} />
              Servidor local activo en :3001
            </div>
          </div>
        </div>

        {/* Error Banner */}
        {error && (
          <div style={styles.errorBanner}>{error}</div>
        )}

        {/* Search Card */}
        <div style={styles.searchCard}>
          <div style={styles.searchRow}>
            <textarea
              ref={textareaRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              onFocus={() => setFocused(true)}
              onBlur={() => setFocused(false)}
              placeholder="¿Qué información necesitas hoy?"
              rows={2}
              style={{
                ...styles.textarea,
                ...(focused ? styles.textareaFocus : {}),
              }}
            />
            <button
              onClick={handleSend}
              disabled={loading || !query.trim()}
              style={{
                ...styles.btnSend,
                ...((loading || !query.trim()) ? styles.btnSendDisabled : {}),
              }}
            >
              {loading ? (
                <>
                  <Spinner />
                  Consultando…
                </>
              ) : (
                "Consultar"
              )}
            </button>
          </div>

          {/* Suggestions */}
          <div style={styles.suggestionsRow}>
            <span style={styles.suggLabel}>Prueba:</span>
            {suggestions.map((s, i) => (
              <button
                key={i}
                style={styles.chip}
                onClick={() => handleChip(s)}
                onMouseEnter={(e) => {
                  e.target.style.borderColor = "#e8b86d";
                  e.target.style.color = "#1a1a2e";
                  e.target.style.background = "#f5e6c8";
                }}
                onMouseLeave={(e) => {
                  e.target.style.borderColor = "rgba(0,0,0,0.14)";
                  e.target.style.color = "#6b6878";
                  e.target.style.background = "#ffffff";
                }}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Results */}
        <div style={styles.resultsArea}>
          {results.length === 0 ? (
            <div style={styles.emptyState}>
              <div style={{ fontSize: "2rem", marginBottom: 8, opacity: 0.4 }}>◈</div>
              <div>Escribe una pregunta para generar tu consulta SQL</div>
            </div>
          ) : (
            results.map((r) => (
              <ResultCard key={r.id} question={r.question} data={r.data} />
            ))
          )}
        </div>

      </div>
	    <Analytics />
    </div>
  );
}
