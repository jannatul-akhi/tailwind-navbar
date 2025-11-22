"use client";

import React from "react";
import Link from "next/link";
import { CircleCheck, Circle, HelpCircle } from "lucide-react";

/**
 * Simple navigation menu built only with Tailwind CSS and React.
 * - Desktop: horizontal menu with dropdowns on hover/focus
 * - Mobile: collapsible menu
 */

const components = [
  {
    title: "Alert Dialog",
    href: "/docs/primitives/alert-dialog",
    description:
      "A modal dialog that interrupts the user with important content and expects a response.",
  },
  {
    title: "Hover Card",
    href: "/docs/primitives/hover-card",
    description:
      "For sighted users to preview content available behind a link.",
  },
  {
    title: "Progress",
    href: "/docs/primitives/progress",
    description:
      "Displays an indicator showing the completion progress of a task.",
  },
  {
    title: "Scroll-area",
    href: "/docs/primitives/scroll-area",
    description: "Visually or semantically separates content.",
  },
  {
    title: "Tabs",
    href: "/docs/primitives/tabs",
    description:
      "A set of layered sections of content—known as tab panels—that are displayed one at a time.",
  },
  {
    title: "Tooltip",
    href: "/docs/primitives/tooltip",
    description:
      "A popup that displays information related to an element when hovered or focused.",
  },
];

export function NavigationMenuDemo() {
  const [mobileOpen, setMobileOpen] = React.useState(false);

  return (
    <nav className="w-full max-w-4xl">
      {/* Top bar */}
      <div className="flex items-center justify-between gap-4">
        <div className="text-lg font-bold">shadcn/ui (tailwind)</div>

        {/* Mobile toggle */}
        <button
          className="rounded-md border px-3 py-2 md:hidden"
          onClick={() => setMobileOpen((s) => !s)}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? "Close" : "Menu"}
        </button>

        {/* Desktop menu */}
        <ul className="hidden items-center gap-4 md:flex">
          <NavDropdown label="Home">
            <div className="grid gap-3 p-4 md:w-[420px] lg:w-[520px] lg:grid-cols-[.75fr_1fr]">
              <a
                href="/"
                className="block rounded-md bg-gradient-to-b from-gray-50 to-white p-4 hover:shadow-md"
              >
                <div className="mb-2 text-lg font-medium">shadcn/ui</div>
                <p className="text-sm text-gray-500">
                  Beautifully designed components built with Tailwind CSS.
                </p>
              </a>

              <div className="space-y-2">
                <NavItem href="/docs" title="Introduction">
                  Re-usable components built using Radix UI and Tailwind CSS.
                </NavItem>
                <NavItem href="/docs/installation" title="Installation">
                  How to install dependencies and structure your app.
                </NavItem>
                <NavItem href="/docs/primitives/typography" title="Typography">
                  Styles for headings, paragraphs, lists...etc
                </NavItem>
              </div>
            </div>
          </NavDropdown>

          <NavDropdown label="Components">
            <div className="grid gap-2 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
              {components.map((c) => (
                <NavItem key={c.title} href={c.href} title={c.title}>
                  {c.description}
                </NavItem>
              ))}
            </div>
          </NavDropdown>

          <li>
            <Link
              href="/docs"
              className="rounded-md px-3 py-2 hover:bg-gray-50"
            >
              Docs
            </Link>
          </li>

          <NavDropdown label="List">
            <div className="w-[300px] p-4">
              <NavItem href="#" title="Components">
                Browse all components in the library.
              </NavItem>
              <NavItem href="#" title="Documentation">
                Learn how to use the library.
              </NavItem>
              <NavItem href="#" title="Blog">
                Read our latest blog posts.
              </NavItem>
            </div>
          </NavDropdown>

          <NavDropdown label="With Icon">
            <div className="w-[200px] space-y-2 p-4">
              <Link href="#" className="flex items-center gap-2">
                <HelpCircle className="h-4 w-4" />
                Backlog
              </Link>
              <Link href="#" className="flex items-center gap-2">
                <Circle className="h-4 w-4" />
                To Do
              </Link>
              <Link href="#" className="flex items-center gap-2">
                <CircleCheck className="h-4 w-4" />
                Done
              </Link>
            </div>
          </NavDropdown>
        </ul>
      </div>

      {/* Mobile menu content */}
      {mobileOpen && (
        <div className="mt-3 space-y-3 rounded-md border bg-white p-3 md:hidden">
          <div className="space-y-2">
            <details>
              <summary className="cursor-pointer px-2 py-1">Home</summary>
              <div className="mt-2 space-y-2">
                <a
                  href="/"
                  className="block rounded px-2 py-1 hover:bg-gray-50"
                >
                  shadcn/ui — Beautiful components
                </a>
                <a
                  href="/docs"
                  className="block rounded px-2 py-1 hover:bg-gray-50"
                >
                  Introduction
                </a>
                <a
                  href="/docs/installation"
                  className="block rounded px-2 py-1 hover:bg-gray-50"
                >
                  Installation
                </a>
              </div>
            </details>

            <details>
              <summary className="cursor-pointer px-2 py-1">Components</summary>
              <div className="mt-2 grid gap-2">
                {components.map((c) => (
                  <a
                    key={c.title}
                    href={c.href}
                    className="block rounded px-2 py-1 hover:bg-gray-50"
                  >
                    <div className="text-sm font-medium">{c.title}</div>
                    <div className="line-clamp-2 text-xs text-gray-500">
                      {c.description}
                    </div>
                  </a>
                ))}
              </div>
            </details>

            <a
              href="/docs"
              className="block rounded px-2 py-1 hover:bg-gray-50"
            >
              Docs
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

/* Small helper components */
function NavDropdown({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <li className="group relative">
      <button className="rounded-md px-3 py-2 hover:bg-gray-50">{label}</button>
      <div
        className="invisible absolute top-full left-0 z-10 mt-2 opacity-0 transition-all group-hover:visible group-hover:opacity-100"
        role="menu"
      >
        <div className="rounded-md border bg-white shadow-md">{children}</div>
      </div>
    </li>
  );
}

function NavItem({
  href,
  title,
  children,
}: {
  href: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="p-2">
      <Link href={href} className="block">
        <div className="text-sm leading-none font-medium">{title}</div>
        <p className="line-clamp-2 text-sm text-gray-500">{children}</p>
      </Link>
    </div>
  );
}
