import React from "react";
import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useNavigate,
} from "react-router";

// The project normally generates route types into `./+types/*` during routing
// codegen. To keep this file working without the generated types during
// development edits, use a lightweight local type fallback.
import type { Route } from "./+types/root";
import "./app.css";
// PrimeReact styles
// Import PrimeReact theme CSS as URLs so we can swap them at runtime
import lightThemeUrl from "primereact/resources/themes/lara-light-indigo/theme.css?url";
import darkThemeUrl from "primereact/resources/themes/lara-dark-indigo/theme.css?url";
import "primereact/resources/primereact.min.css";
import "primeicons/primeicons.css";
import { Menubar } from "primereact/menubar";
import { useState } from "react";
import { Button } from "primereact/button";

export const links = () => [
  { rel: "stylesheet", href: "/styles.css" },
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap",
  },
];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

const updateThemeFromStorage = (isDark: boolean) => {
  try {
    if (isDark) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');

    let link = document.getElementById("primereact-theme") as HTMLLinkElement | null;
    const href = isDark ? darkThemeUrl : lightThemeUrl;
    if (!link) {
      link = document.createElement("link");
      link.id = "primereact-theme";
      link.rel = "stylesheet";
      link.href = href;
      document.head.appendChild(link);
    } else {
      if (link.href !== href) link.href = href;
    }
  } catch (e) {}
}

export default function App() {
  const navigate = useNavigate();
  const [themeDark, setThemeDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem('theme') === 'dark';
    } catch (e) { return false; }
  });

  // Ensure a <link id="primereact-theme"> exists and points to the current theme
  // We update it whenever themeDark changes so PrimeReact components switch styles
  React.useEffect(() => {
    updateThemeFromStorage(themeDark);
  }, [themeDark]);

  const items = [
    { label: "Home", icon: "pi pi-fw pi-home", command: () => navigate("/") },
    { label: "Projects", icon: "pi pi-fw pi-folder", command: () => navigate("/projects") },
    // { label: "Experience", icon: "pi pi-fw pi-briefcase", command: () => navigate("/experience") },
    // { label: "Blog", icon: "pi pi-fw pi-pencil", command: () => navigate("/blog") },
    { label: "Contact", icon: "pi pi-fw pi-envelope", command: () => navigate("/contact") },
  ];

  const toggleTheme = () => {
    setThemeDark((t) => {
      const next = !t;
      try { localStorage.setItem('theme', next ? 'dark' : 'light'); } catch (e) {}
      updateThemeFromStorage(next);
      return next;
    });
  };

  return (
    <>
      <div style={{ backgroundColor: 'var(--surface-ground)', color: 'var(--text-color)'  }} className="min-h-screen flex flex-col dark:bg-gray-900 text-gray-800 dark:text-gray-100">
          <Menubar
            style={{ borderRadius: 0 }}
            className="px-4 app-menubar"
            model={items}
            start={<img src={themeDark ? "/Dark.svg" : "/Light.svg"} alt="Logo" className="h-8 cursor-pointer" onClick={() => navigate('/')} role="button" aria-label="Home" />}
            end={<Button onClick={toggleTheme} icon={themeDark ? "pi pi-moon" : "pi pi-sun"} aria-label="Toggle theme" />}
          />
          <main className="container flex flex-col justify-center flex-1 mx-auto px-4 space-y-12">
            <Outlet />
          </main>
          <footer className="mb-5 text-center text-sm">
            © 2025 Jared Sauve
          </footer>
      </div>
    </>
  );
   
  
}

export function ErrorBoundary({ error }: { error: unknown }) {
  let message = "Oops!";
  let details = "An unexpected error occurred.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Error";
    details =
      error.status === 404
        ? "The requested page could not be found."
        : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <main className="pt-16 p-4 container mx-auto">
      <h1>{message}</h1>
      <p>{details}</p>
      {stack && (
        <pre className="w-full p-4 overflow-x-auto">
          <code>{stack}</code>
        </pre>
      )}
    </main>
  );
}
