import { component$ } from "@qwik.dev/core";
import { Link, type DocumentHead } from "@qwik.dev/router";

export default component$(() => {
  return (
    <div class="home-page">
      <h1>Welcome to Qwik SPA Navigation Demo</h1>

      <p class="intro">
        This demo showcases Qwik's efficient Single Page Application (SPA)
        navigation using the <code>Link</code> component from{" "}
        <code>@qwik.dev/router</code>.
      </p>

      <div class="features">
        <div class="feature-card">
          <h2>Instant Navigation</h2>
          <p>
            Click any link in the navigation bar. Notice how pages transition
            instantly without full page reloads.
          </p>
          <Link href="/products" class="cta-link">
            View Products →
          </Link>
        </div>

        <div class="feature-card">
          <h2>Server-Side Data</h2>
          <p>
            Data is fetched on the server using routeLoaders, serialized with
            the HTML, and instantly available on the client.
          </p>
          <Link href="/users" class="cta-link">
            View Users →
          </Link>
        </div>

        <div class="feature-card">
          <h2>Resumability</h2>
          <p>
            Qwik apps don't hydrate - they resume from where the server left
            off. Zero JavaScript overhead on initial load.
          </p>
          <Link href="/about" class="cta-link">
            Learn More →
          </Link>
        </div>
      </div>

      <div class="stats">
        <h2>Performance Benefits</h2>
        <div class="stats-grid">
          <div class="stat">
            <span class="stat-value">0ms</span>
            <span class="stat-label">Hydration Time</span>
          </div>
          <div class="stat">
            <span class="stat-value">Lazy</span>
            <span class="stat-label">JS Loading</span>
          </div>
          <div class="stat">
            <span class="stat-value">Instant</span>
            <span class="stat-label">Page Transitions</span>
          </div>
        </div>
      </div>
    </div>
  );
});

export const head: DocumentHead = {
  title: "Qwik SPA Navigation Demo",
  meta: [
    {
      name: "description",
      content: "Demo of Qwik's efficient SPA navigation with Link component",
    },
  ],
};
