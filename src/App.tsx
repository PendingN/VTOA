import { Routes, Route, Link } from "react-router-dom";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Upload, Plus, Sparkles, LogIn, Mail, Lock, UserCheck, X } from "lucide-react";

type UploadType = "person" | "garment";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<MoltenLandingPage />} />
      <Route path="/try-on" element={<TryOnAlabasterPage />} />
    </Routes>
  );
}

function MoltenLandingPage() {
  const stageRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const blob1Ref = useRef<HTMLDivElement>(null);
  const blob2Ref = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLoginPanel, setShowLoginPanel] = useState(false);
  const [loginMessage, setLoginMessage] = useState("Sign in to unlock Try-On experience.");

  const resetTransforms = () => {
    if (titleRef.current) titleRef.current.style.transform = "translate3d(0,0,0)";
    if (blob1Ref.current) blob1Ref.current.style.transform = "translate3d(0,0,0) rotate(0deg)";
    if (blob2Ref.current) blob2Ref.current.style.transform = "translate3d(0,0,0) rotate(0deg)";
  };

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;

    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;

    const x = px * 24;
    const y = py * 24;

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      if (titleRef.current) {
        titleRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }
      if (blob1Ref.current) {
        blob1Ref.current.style.transform = `translate3d(${-x * 0.6}px, ${-y * 0.6}px, 0) rotate(${x * 0.5}deg)`;
      }
      if (blob2Ref.current) {
        blob2Ref.current.style.transform = `translate3d(${-x * 0.9}px, ${-y * 0.9}px, 0) rotate(${x * 0.9}deg)`;
      }
    });
  };

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const login = async () => {
    if (!email.trim() || !password.trim()) {
      setLoginMessage("Please enter both email and password.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setLoginMessage("Email format is not valid.");
      return;
    }

    setLoginLoading(true);
    setLoginMessage("Authenticating...");
    await new Promise((r) => setTimeout(r, 900));
    setLoginLoading(false);
    setIsLoggedIn(true);
    setLoginMessage("Signed in. You can start Try-On now.");
    setShowLoginPanel(false);
  };

  const logout = () => {
    setIsLoggedIn(false);
    setPassword("");
    setLoginMessage("You have signed out.");
    setShowLoginPanel(false);
  };

  return (
    <div className="molten-body">
      <div className="scanline" />
      <div className="tension-line tl-1" />
      <div className="tension-line tl-2" />

      <div className="stage" ref={stageRef} onMouseMove={onMouseMove} onMouseLeave={resetTransforms}>
        <div className="chrome-canvas">
          <div ref={blob1Ref} className="liquid-blob blob-a" />
          <div ref={blob2Ref} className="liquid-blob blob-b" />
        </div>

        <div className="landing-top-actions">
          <button
            onClick={() => {
              if (!isLoggedIn) setLoginMessage("Sign in to unlock Try-On experience.");
              setShowLoginPanel(true);
            }}
            className="cta-button cta-button-compact"
          >
            <LogIn size={14} />
            Dang nhap
          </button>

          {isLoggedIn ? (
            <button
              onClick={logout}
              className="cta-button cta-button-compact"
            >
              Sign out
            </button>
          ) : null}

          {isLoggedIn ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#e9f7ef] px-2 py-1 text-[10px] uppercase tracking-[0.08em] text-[#1f7a45]">
              <UserCheck size={11} />
              Online
            </span>
          ) : null}
        </div>

        <p className="fixed bottom-3 left-1/2 z-[120] -translate-x-1/2 text-[10px] md:text-[11px] tracking-[0.04em] text-white/45">
          © 2026 Virtual Try-On Project | Powered by IDM-VTON (CC BY-NC-SA 4.0)
        </p>

        <div className="content">
          <span className="mono">S19326_VTON / Prototype</span>
          <h1 ref={titleRef} className="product-title">
            IDM
            <br />
            VTON
          </h1>

          <div className="cta-container">
            <Link
              to="/try-on"
              onClick={(e) => {
                if (!isLoggedIn) {
                  e.preventDefault();
                  setLoginMessage("Please sign in first to continue.");
                  setShowLoginPanel(true);
                }
              }}
              className={`cta-button ${!isLoggedIn ? "cta-button-disabled" : ""}`}
            >
              TRY ON
              <ArrowRight size={16} />
            </Link>
          </div>

        </div>

        <div className="specs">
          <div className="spec-item">
            <div className="spec-label">MODEL PIPELINE</div>
            <div className="spec-value">Built on IDM-VTON Diffusion Framework</div>
          </div>
          <div className="spec-item">
            <div className="spec-label">VERSION</div>
            <div className="spec-value">v0.1</div>
          </div>
          <div className="spec-item">
            <div className="spec-label">STATUS</div>
            <div className="spec-value">READY FOR DEMO</div>
          </div>
        </div>
      </div>

      {showLoginPanel ? (
        <div className="landing-login-overlay" onClick={() => setShowLoginPanel(false)}>
          <div className="landing-login-card" onClick={(e) => e.stopPropagation()}>
            <div className="mb-3 flex items-center justify-between">
              <p className="text-[11px] uppercase tracking-[0.14em] font-semibold text-white/70">Account Login</p>
              <button
                onClick={() => setShowLoginPanel(false)}
                className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/20 text-white/70 hover:bg-white/10"
                aria-label="Close login panel"
              >
                <X size={13} />
              </button>
            </div>

            <div className="flex flex-col gap-3">
              <label className="landing-login-field">
                <Mail size={14} className="text-white/55" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="landing-login-input"
                />
              </label>

              <label className="landing-login-field">
                <Lock size={14} className="text-white/55" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  className="landing-login-input"
                />
              </label>

              <button
                onClick={login}
                disabled={loginLoading || isLoggedIn}
                className="landing-login-btn inline-flex h-10 items-center justify-center gap-2 rounded-full bg-white text-[13px] font-semibold text-black disabled:cursor-not-allowed disabled:opacity-65"
              >
                <LogIn size={14} />
                {loginLoading ? "Signing in..." : isLoggedIn ? "Signed in" : "Sign in"}
              </button>

              <p className="text-[11px] text-white/70">{loginMessage}</p>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function TryOnAlabasterPage() {
  const personInputRef = useRef<HTMLInputElement>(null);
  const garmentInputRef = useRef<HTMLInputElement>(null);

  const [personFile, setPersonFile] = useState<File | null>(null);
  const [garmentFile, setGarmentFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("READY FOR RENDER");

  const personPreview = useMemo(
    () => (personFile ? URL.createObjectURL(personFile) : null),
    [personFile]
  );
  const garmentPreview = useMemo(
    () => (garmentFile ? URL.createObjectURL(garmentFile) : null),
    [garmentFile]
  );

  const pick = (type: UploadType, file?: File) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) return alert("Please select image file.");
    if (type === "person") setPersonFile(file);
    else setGarmentFile(file);
    setStatus("READY FOR RENDER");
  };

  const generate = async () => {
    if (!personFile || !garmentFile) {
      alert("Please upload both person and garment images.");
      return;
    }
    setLoading(true);
    setStatus("PROCESSING...");
    await new Promise((r) => setTimeout(r, 1800));
    setLoading(false);
    setStatus("RENDER COMPLETE");
  };

  return (
    <div className="alabaster-root min-h-screen flex items-center justify-center p-0 md:p-4">
      <div className="app-container w-full h-screen md:h-[96vh] max-w-[1800px] md:rounded-[20px] overflow-hidden border border-black/5">
        <aside className="controls p-8 md:p-10 flex flex-col gap-8">
          <header>
            <p className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#86868b] mb-2">
              Virtual Try-On
            </p>
            <h1 className="text-[30px] md:text-[36px] tracking-[-0.02em] font-normal">
              IDM-VTON Diffusion
            </h1>
          </header>

          <div className="flex flex-col gap-5">
            <UploadBox
              title="Person Image"
              hint="Drop portrait here"
              preview={personPreview}
              onClick={() => personInputRef.current?.click()}
            />
            <input
              ref={personInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => pick("person", e.target.files?.[0])}
            />

            <UploadBox
              title="Garment Image"
              hint="Drop texture or apparel"
              preview={garmentPreview}
              onClick={() => garmentInputRef.current?.click()}
            />
            <input
              ref={garmentInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => pick("garment", e.target.files?.[0])}
            />

            <button
              onClick={generate}
              disabled={loading}
              className="generate-btn mt-2 h-14 md:h-16 rounded-full bg-black text-white text-[15px] md:text-[16px] font-medium flex items-center justify-center gap-2 disabled:opacity-70"
            >
              {loading ? "Processing Neural Weights..." : "Generate Visualization"}
              {!loading ? <Sparkles size={16} /> : null}
            </button>
          </div>

          <div className="mt-auto border-t border-black/5 pt-6">
            <p className="text-[10px] uppercase tracking-[0.1em] text-[#86868b]">
              Processing Core
            </p>
            <p className="text-[13px] font-medium mt-1">IDM-VTON Diffusion</p>
            <Link
              to="/"
              className="inline-block mt-4 text-xs uppercase tracking-[0.08em] text-black/60 hover:text-black"
            >
              ← Back to Landing
            </Link>
          </div>
        </aside>

        <main className="viewer relative p-6 md:p-10 flex items-center justify-center">
          <div className="w-full h-full max-w-[900px]">
            <div
              className={`result-container w-full h-full rounded-[28px] bg-white relative overflow-hidden transition-transform duration-300 ${loading ? "is-loading" : "hover:scale-[1.008]"}`}
            >
              <div className="status-badge absolute top-5 right-5 md:top-7 md:right-7 px-3 py-1.5 rounded-full border border-black/5 bg-white/75 backdrop-blur text-[10px] md:text-[11px] uppercase tracking-[0.08em] flex items-center gap-2">
                <span className={`status-dot ${loading ? "bg-amber-500 shadow-amber-300/60" : "bg-emerald-500 shadow-emerald-300/60"}`} />
                {status}
              </div>

              <div className="w-full h-full grid grid-cols-1 md:grid-cols-2">
                <PreviewPane label="Person" src={personPreview} />
                <PreviewPane label="Garment" src={garmentPreview} withBorder />
              </div>

              <div className="meta-overlay absolute bottom-5 left-5 md:bottom-7 md:left-7 flex gap-6">
                <MetaItem label="Resolution" value="Preview Mode" />
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

function UploadBox({
  title,
  hint,
  preview,
  onClick,
}: {
  title: string;
  hint: string;
  preview: string | null;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="upload-box relative h-[160px] md:h-[180px] rounded-[22px] border border-[#dfe5ff]/85 bg-[#f6f8ff]/70 backdrop-blur-[20px] flex flex-col items-center justify-center overflow-hidden"
    >
      {preview ? (
        <img src={preview} alt={title} className="absolute inset-0 h-full w-full object-cover" />
      ) : (
        <>
          <span className="text-[10px] uppercase tracking-[0.1em] text-[#86868b] mb-3">{title}</span>
          <Plus size={20} className="text-[#8c8c92]" />
          <span className="absolute bottom-4 text-[12px] text-[#86868b]">{hint}</span>
        </>
      )}

      {preview && (
        <div className="absolute inset-0 bg-black/20 flex items-end justify-between p-3">
          <span className="text-[10px] uppercase tracking-[0.08em] text-white/90">{title}</span>
          <span className="inline-flex items-center gap-1 rounded-full bg-white/90 px-2 py-1 text-[10px] uppercase tracking-[0.08em] text-black">
            <Upload size={11} />
            Replace
          </span>
        </div>
      )}
    </button>
  );
}

function PreviewPane({
  label,
  src,
  withBorder = false,
}: {
  label: string;
  src: string | null;
  withBorder?: boolean;
}) {
  return (
    <div className={`relative ${withBorder ? "md:border-l border-black/5" : ""}`}>
      <div className="absolute top-3 left-3 z-10 rounded-full bg-white/80 px-2 py-1 text-[10px] uppercase tracking-[0.08em] text-black/65">
        {label}
      </div>
      {src ? (
        <img src={src} alt={label} className="h-full w-full object-cover" />
      ) : (
        <div className="result-image h-full w-full" />
      )}
    </div>
  );
}

function MetaItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[9px] uppercase tracking-[0.1em] text-[#86868b]">{label}</p>
      <p className="text-[12px] md:text-[13px] font-medium text-black/80">{value}</p>
    </div>
  );
}