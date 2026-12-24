import { LogoLockup } from "@cloudensis/design-system/brand/cloudensis/logo-lockup";
import { raw } from "hono/html";
import type { Child } from "hono/jsx";
import { company, site } from "../../lib/const.ts";
import globalHref from "./global.css?url";

type Props = { title?: string; noindex?: boolean; children: Child };

export function Layout({ title = site.name, noindex, children }: Props) {
  return (
    <>
      {raw("<!DOCTYPE html>")}
      <html lang="ja">
        <head>
          <meta charset="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <title>{title}</title>
          <meta name="description" content={site.description} />
          <link rel="canonical" href={site.url} />
          <meta property="og:type" content="website" />
          <meta property="og:site_name" content={site.name} />
          <meta property="og:title" content={title} />
          <meta property="og:description" content={site.description} />
          <meta property="og:url" content={site.url} />
          <meta property="og:image" content={new URL("/ogp.png", site.url).toString()} />
          <meta property="og:locale" content="ja_JP" />
          <meta name="twitter:card" content="summary_large_image" />
          {noindex && <meta name="robots" content="noindex, nofollow" />}
          <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
          <link rel="apple-touch-icon" href="/logo.png" />
          <link rel="stylesheet" href={globalHref} />
        </head>
        <body class="layout">
          <header class="header">
            <LogoLockup class="logo" />
          </header>
          <main class="main">{children}</main>
          <footer class="footer">
            <span>
              &copy; {new Date().getFullYear()} {company.name}
            </span>
            <nav>
              <a href="https://github.com/cloudensis/" target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
              <a href="https://x.com/cloudensis/" target="_blank" rel="noopener noreferrer">
                X
              </a>
            </nav>
          </footer>
        </body>
      </html>
    </>
  );
}
