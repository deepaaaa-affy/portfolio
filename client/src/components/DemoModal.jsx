import { useEffect, useRef } from "react";
import Icon from "./Icon.jsx";
import GarbageDemo from "../demos/GarbageDemo.jsx";
import GharKhojDemo from "../demos/GharKhojDemo.jsx";
import CarCareDemo from "../demos/CarCareDemo.jsx";

const demos = { garbage: GarbageDemo, gharkhoj: GharKhojDemo, carcare: CarCareDemo };

export default function DemoModal({ project, onClose }) {
  const Demo = demos[project.demo];
  const closeRef = useRef(null);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label={`${project.title} demo`} onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal__box" style={{ "--accent": project.accent }}>
        <header className="modal__head">
          <div>
            <p className="eyebrow">Interactive preview</p>
            <h3>{project.title}</h3>
          </div>
          <div className="modal__links">
            {project.liveUrl && (
              <a className="btn btn--small btn--ghost" href={project.liveUrl} target="_blank" rel="noreferrer">
                Full site <Icon name="external" size={14} />
              </a>
            )}
            <button ref={closeRef} className="icon-btn" onClick={onClose} aria-label="Close demo">
              <Icon name="close" />
            </button>
          </div>
        </header>
        <div className="modal__body">
          {Demo ? <Demo /> : <p>Demo coming soon.</p>}
        </div>
        <footer className="modal__foot muted small">
          A simplified version of the real project's main flow, built for this portfolio. The look differs from the real app; data stays in this page and resets when you close it.
        </footer>
      </div>
    </div>
  );
}
