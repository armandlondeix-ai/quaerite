"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useI18n } from "../i18n/I18nProvider";

export default function Sidebar() {
  const pathname = usePathname();
  const { t } = useI18n();
  const links = [
    { href: "/", icon: "🏠", label: t.home },
    { href: "/lesson", icon: "📖", label: t.lesson },
    { href: "/calendar", icon: "🗓️", label: t.calendar },
    { href: "/account", icon: "👤", label: t.account },
    { href: "/resources", icon: "📚", label: t.resources },
    { href: "/settings", icon: "⚙️", label: t.settings }
  ];

  return (
    <aside className="app-sidebar" aria-label="Menu principal">
      <Link className="sidebar-logo" href="/">Quaerite!</Link>
      <nav className="sidebar-nav">
        {links.map((link, index) => (
          <Link
            className={`sidebar-link${pathname === link.href && (link.href !== "/settings" || index === links.length - 1) ? " active" : ""}`}
            href={link.href}
            key={`${link.href}-${index}`}
          >
            <span aria-hidden="true">{link.icon}</span>
            <span className="sidebar-label">{link.label}</span>
          </Link>
        ))}
      </nav>
    </aside>
  );
}
