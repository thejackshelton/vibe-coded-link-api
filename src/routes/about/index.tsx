import { component$ } from "@qwik.dev/core";
import { type DocumentHead } from "@qwik.dev/router";

export default component$(() => {
  return (
    <div class="about-page">
      <h1>About Qwik SPA Navigation</h1>

      <div class="about-content">
        <section>
          <h2>Why Qwik is Different</h2>
          <p>
            Traditional SPAs download and execute massive amounts of JavaScript
            before they can respond to user interactions. Qwik flips this model
            with <strong>resumability</strong>.
          </p>
        </section>

        <section>
          <h2>Key Features</h2>
          <ul>
            <li>
              <strong>Zero JavaScript on Load</strong> - HTML is instantly
              interactive, JS loads on demand
            </li>
            <li>
              <strong>Instant Navigation</strong> - The Link component enables
              SPA navigation without page reloads
            </li>
            <li>
              <strong>Server-Side Data Fetching</strong> - Route loaders fetch
              data on the server, serialized with the HTML
            </li>
            <li>
              <strong>No Hydration</strong> - Apps resume from where the server
              left off
            </li>
            <li>
              <strong>Progressive Loading</strong> - Only load code that's
              actually needed
            </li>
          </ul>
        </section>

        <section>
          <h2>Try It Out</h2>
          <p>Click between the navigation links above. Notice how:</p>
          <ol>
            <li>Pages transition instantly</li>
            <li>No loading spinners (data is already there)</li>
            <li>Browser back/forward works seamlessly</li>
            <li>Minimal JavaScript is downloaded</li>
          </ol>
        </section>

        <div class="tech-stack">
          <h3>Tech Stack</h3>
          <div class="badges">
            <span class="badge">Qwik Beta 23</span>
            <span class="badge">@qwik.dev/router</span>
            <span class="badge">Vite 7</span>
            <span class="badge">TypeScript</span>
          </div>
        </div>
      </div>
    </div>
  );
});

export const head: DocumentHead = {
  title: "About | Qwik SPA Demo",
  meta: [
    {
      name: "description",
      content: "Learn about Qwik's efficient SPA navigation",
    },
  ],
};
