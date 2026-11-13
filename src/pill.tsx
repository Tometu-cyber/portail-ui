/**
 * Pill : pastille capsule pour filtrer ou choisir (tags, catégories, périodes…), avec un point
 * de couleur et un badge facultatifs. La pastille choisie est pleine (label sur fond inversé).
 * `glass` : posée sur du contenu qui défile (barre de filtres) ; `solid` : posée sur le contenu.
 */
import { clsx } from "clsx";
import type { CSSProperties, ReactNode } from "react";

export interface PillProps {
  children: ReactNode;
  /** Choisie : pleine. Avec `role="radio"`, annoncée comme cochée ; sinon comme bouton enfoncé. */
  selected?: boolean;
  /** radio : un choix parmi plusieurs (dans un role="radiogroup") */
  role?: "button" | "radio";
  /** Point de couleur avant le libellé : une couleur CSS (`var(--sport)`) */
  dot?: string;
  /** Nombre ou texte court après le libellé */
  badge?: ReactNode;
  /** Nom du badge pour les lecteurs d'écran (« 3 notes à trier ») */
  badgeLabel?: string;
  variant?: "glass" | "solid";
  /** small : 28 px de haut (ordinateur, barres denses) */
  size?: "regular" | "small";
  onClick?: () => void;
  "aria-label"?: string;
  className?: string;
  style?: CSSProperties;
}

export function Pill({
  children,
  selected,
  role = "button",
  dot,
  badge,
  badgeLabel,
  variant = "glass",
  size = "regular",
  onClick,
  "aria-label": ariaLabel,
  className,
  style,
}: PillProps) {
  return (
    <button
      type="button"
      role={role === "radio" ? "radio" : undefined}
      aria-checked={role === "radio" ? !!selected : undefined}
      aria-pressed={role !== "radio" && selected !== undefined ? selected : undefined}
      aria-label={ariaLabel}
      className={clsx("pt-root pt-pill", variant === "glass" ? "pt-glass" : "pt-pill-solid", size === "small" && "pt-pill-small", className)}
      style={style}
      onClick={onClick}
    >
      {dot && <span className="pt-pill-dot" style={{ background: dot }} aria-hidden />}
      <span className="pt-pill-label">{children}</span>
      {badge != null && badge !== false && (
        // clé = valeur : le badge rebondit quand il change
        <span key={String(badge)} className="pt-pill-badge" aria-label={badgeLabel}>
          {badge}
        </span>
      )}
    </button>
  );
}
