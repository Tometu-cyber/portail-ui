"use client";

/**
 * AlertDialog : alerte centrée qui demande de confirmer (« Supprimer la note ? »), au-dessus de
 * tout le reste. Couche et voile de la feuille modale, panneau en verre épais, deux boutons.
 * iOS : boutons côte à côte en pleine largeur, texte centré ; macOS : compacte, à droite.
 * Échap ou un toucher sur le voile annulent ; le focus va sur l'annulation.
 */
import { clsx } from "clsx";
import { useEffect, useId, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Button } from "./button.js";
import { appClass, type AppId } from "./ds.js";

export interface AlertDialogProps {
  open: boolean;
  title: string;
  message?: ReactNode;
  /** Libellé du bouton qui confirme (verbe d'abord : « Supprimer ») */
  confirmLabel: string;
  cancelLabel?: string;
  /** Action destructive : libellé en rouge (danger-text) au lieu d'un bouton plein */
  destructive?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
  /** mac : échelle macOS (13 px, boutons de 28 px) */
  platform?: "ios" | "mac";
  app?: AppId;
}

export function AlertDialog({
  open,
  title,
  message,
  confirmLabel,
  cancelLabel = "Annuler",
  destructive = false,
  onConfirm,
  onCancel,
  platform = "ios",
  app,
}: AlertDialogProps) {
  const uid = `pta${useId().replace(/[^A-Za-z0-9]/g, "")}`;
  const panelRef = useRef<HTMLDivElement>(null);
  const onCancelRef = useRef(onCancel);
  useEffect(() => {
    onCancelRef.current = onCancel;
  });
  const mac = platform === "mac";

  useEffect(() => {
    if (!open) return;
    const before = document.activeElement as HTMLElement | null;
    panelRef.current?.querySelector<HTMLElement>(".pt-alert-cancel")?.focus();
    // capture : l'alerte est au premier plan, Échap ne ferme qu'elle
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onCancelRef.current();
      }
      if (e.key === "Tab" && panelRef.current) {
        const els = Array.from(panelRef.current.querySelectorAll<HTMLElement>("button"));
        const i = els.indexOf(document.activeElement as HTMLElement);
        e.preventDefault();
        els[(i + (e.shiftKey ? -1 : 1) + els.length) % els.length]?.focus();
      }
    };
    document.addEventListener("keydown", onKey, true);
    return () => {
      document.removeEventListener("keydown", onKey, true);
      before?.focus?.();
    };
  }, [open]);

  if (!open || typeof document === "undefined") return null;
  const size = mac ? "small" : "regular";
  return createPortal(
    <div className={clsx("pt-root pt-sheet-layer pt-alert-layer", mac ? "is-mac" : "is-ios", appClass(app))}>
      <div className="pt-sheet-dim" onClick={onCancel} />
      <div
        ref={panelRef}
        role="alertdialog"
        aria-modal="true"
        aria-labelledby={`${uid}-t`}
        aria-describedby={message != null ? `${uid}-m` : undefined}
        className="pt-alert pt-glass-thick"
      >
        <h2 id={`${uid}-t`} className="pt-alert-title">
          {title}
        </h2>
        {message != null && (
          <div id={`${uid}-m`} className="pt-alert-msg">
            {message}
          </div>
        )}
        <div className="pt-alert-actions">
          <Button variant="gray" size={size} full={!mac} className="pt-alert-cancel" onClick={onCancel}>
            {cancelLabel}
          </Button>
          <Button
            variant={destructive ? "gray" : "filled"}
            size={size}
            full={!mac}
            className={clsx("pt-alert-confirm", destructive && "is-danger")}
            onClick={onConfirm}
          >
            {confirmLabel}
          </Button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
