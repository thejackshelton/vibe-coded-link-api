import { component$, Slot } from "@qwik.dev/core";
import { Link, useLocation } from "@qwik.dev/router";

export default component$(() => {
  const location = useLocation();

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/products", label: "Products" },
    { href: "/users", label: "Users" },
    { href: "/about", label: "About" },
  ];

  return (
    <div class="layout">
      <header class="header">
        <nav class="nav">
          <div class="logo">Qwik SPA Demo</div>
          <ul class="nav-list">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  class={location.url.pathname === link.href ? "active" : ""}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main class="main">
        <Slot />
      </main>

      <footer class="footer">
        <p>Built with Qwik Beta 23 | SPA Navigation Demo</p>
      </footer>
    </div>
  );
});
