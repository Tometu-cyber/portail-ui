/**
 * GlassButton : bouton capsule Liquid Glass, pour les actions qui flottent au-dessus du
 * contenu (ajouter, mois précédent…). `prominent` = plein à la couleur de l'app, un seul
 * par écran. Sans texte, `label` est obligatoire. Voir design-system/components/GlassButton/README.md.
 */
import { clsx } from "clsx";
import type { IconSource } from "./icon.js";
import type { ReactNode } from "react";
import { appClass, Glyph, type AppId } from "./ds.js";
import { linkTag, type Linkable } from "./link.js";

export interface GlassButtonProps extends Linkable {
  icon?: IconSource;
  /** Nom lu par les lecteurs d'écran (obligatoire sans texte) */
  label?: string;
  children?: ReactNode;
  prominent?: boolean;
  app?: AppId;
  size?: "regular" | "small";
  type?: "button" | "submit";
  disabled?: boolean;
  /** Action en cours : le pictogramme tourne (actualiser…) */
  busy?: boolean;
  /** Infobulle au survol (raccourci clavier…) */
  title?: string;
  onClick?: () => void;
  className?: string;
}

export function GlassButton({ icon, label, children, prominent, app, size = "regular", type = "button", href, linkAs, disabled, busy, title, onClick, className }: GlassButtonProps) {
  const iconOnly = !!icon && children == null;
  const cls = clsx(
    "pt-root pt-gbtn",
    appClass(app),
    prominent ? "pt-gbtn-prominent" : "pt-glass",
    size === "small" && "pt-gbtn-small",
    iconOnly && "pt-gbtn-icon",
    disabled && "is-disabled",
    className,
  );
  const content = (
    <>
      {icon && <Glyph icon={icon} size={size === "small" ? 16 : 22} className={busy ? "pt-icon-spin" : undefined} />}
      {children != null && <span className="pt-label">{children}</span>}
    </>
  );
  const ariaLabel = iconOnly ? label : undefined;
  if (href && !disabled) {
    const LinkTag = linkTag(linkAs);
    return (
      <LinkTag href={href} className={cls} onClick={onClick} aria-label={ariaLabel} title={title}>
        {content}
      </LinkTag>
    );
  }
  return (
    <button
      type={type}
      className={cls}
      onClick={disabled ? undefined : onClick}
      aria-label={ariaLabel}
      aria-disabled={disabled ? "true" : undefined}
      aria-busy={busy || undefined}
      title={title}
    >
      {content}
    </button>
  );
}
