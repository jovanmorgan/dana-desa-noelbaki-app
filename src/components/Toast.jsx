import React, { useEffect } from "react";
import { CheckCircle2, XCircle, Info } from "lucide-react";
import "../styles/toast.css";

const ICONS = {
  success: <CheckCircle2 size={20} />,
  error: <XCircle size={20} />,
  info: <Info size={20} />,
};

export default function Toast({ toast, onClose }) {
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(onClose, toast.duration || 2200);
    return () => clearTimeout(t);
  }, [toast, onClose]);

  if (!toast) return null;

  return (
    <div className={`nb-toast nb-toast--${toast.type || "info"}`} role="status">
      {ICONS[toast.type || "info"]}
      <div>
        <strong>{toast.title}</strong>
        {toast.text && <p>{toast.text}</p>}
      </div>
    </div>
  );
}
