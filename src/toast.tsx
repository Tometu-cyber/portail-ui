/**
 * Toast : message bref qui monte du bas de l'écran (« Enregistré »), avec une action
 * facultative (« Annuler »). Composant visuel : l'app gère la file, la durée d'affichage et
 * la sortie (`leaving`, puis retrait de la liste après l'animation, environ 220 ms).
 *
 *   <ToastRegion>
 *     {toasts.map((t) => <Toast key={t.id} tone={t.tone} leaving={t.leaving}>{t.message}</Toast>)}
 *   </ToastRegion>
 */
import { clsx } from "clsx";
import { CircleAlert, CircleCheck } from "lucide-react";
import type { HTMLAttributes, ReactNode } from "react";
import { Button } from "./button.js";
import { Glyph } from "./ds.js";
import type { IconSource } from "./icon.js";

/** Zone fixe en bas de l'écran (au-dessus de la barre d'onglets sur mobile), annoncée aux lecteurs d'écran. */
export function ToastRegion({ children, className }: { children?: ReactNode; className?: string }) {
  return (
    <div className={clsx("pt-root pt-toasts", className)} aria-live="polite">
      {children}
    </div>
  );
}

export interface ToastCountdown {
  /** Durée totale en ms : l'anneau se vide en ce temps */
  duration: number;
  /** Anneau arrêté (pointeur ou focus sur le toast, par exemple) */
  paused?: boolean;
  /** Affiché au centre de l'anneau (secondes restantes) */
  remaining?: ReactNode;
}

export interface ToastProps extends Omit<HTMLAttributes<HTMLDivElement>, "children" | "role"> {
  children: ReactNode;
  /** success : coche verte ; error : alerte rouge ; neutral : sans pictogramme */
  tone?: "success" | "error" | "neutral";
  /** Remplace le pictogramme du ton (null : aucun) */
  icon?: IconSource | null;
  /** Bouton à droite (« Annuler ») : texte simple, ou bouton plein dans la variante glass */
  action?: { label: string; onClick: () => void };
  /**
   * solid : pastille discrète (confirmation « Enregistré ») ;
   * glass : verre épais, pleine largeur sur mobile, action en bouton plein (« Annuler »)
   */
  variant?: "solid" | "glass";
  /** small : échelle macOS (ordinateur) */
  size?: "regular" | "small";
  /** Anneau qui se vide pendant le délai (à la place du pictogramme) */
  countdown?: ToastCountdown;
  /** Le toast repart (animation de sortie) */
  leaving?: boolean;
  className?: string;
}

const TONE_ICON: Record<NonNullable<ToastProps["tone"]>, IconSource | null> = { success: CircleCheck, error: CircleAlert, neutral: null };

export function Toast({
  children,
  tone = "neutral",
  icon,
  action,
  variant = "solid",
  size = "regular",
  countdown,
  leaving = false,
  className,
  ...rest
}: ToastProps) {
  const shown = countdown ? null : icon === undefined ? TONE_ICON[tone] : icon;
  const glass = variant === "glass";
  return (
    <div
      {...rest}
      className={clsx(
        "pt-toast",
        `pt-toast-${tone}`,
        glass && "pt-toast-glass pt-glass-thick",
        size === "small" && "pt-toast-small",
        leaving ? "is-out" : "is-in",
        className,
      )}
      role={tone === "error" ? "alert" : "status"}
    >
      {countdown && (
        <span className={clsx("pt-toast-countdown", countdown.paused && "is-paused")} aria-hidden>
          <svg viewBox="0 0 24 24" width="24" height="24">
            <circle className="pt-toast-countdown-track" cx="12" cy="12" r="10" />
            <circle className="pt-toast-countdown-ring" cx="12" cy="12" r="10" pathLength={100} style={{ animationDuration: `${countdown.duration}ms` }} />
          </svg>
          {countdown.remaining != null && <span className="pt-toast-countdown-n">{countdown.remaining}</span>}
        </span>
      )}
      {shown && <Glyph icon={shown} size={18} strokeWidth={2} />}
      <span className="pt-toast-text">{children}</span>
      {action &&
        (glass ? (
          <Button variant="filled" size={size} className="pt-toast-button" onClick={action.onClick}>
            {action.label}
          </Button>
        ) : (
          <button type="button" className="pt-toast-action" onClick={action.onClick}>
            {action.label}
          </button>
        ))}
    </div>
  );
}
