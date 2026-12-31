# Portfolio — Ahmed Marzouk

Hand-written static portfolio. No build step, no framework: index.html, styles.css, app.js.

Every number on the page comes from a public repository at github.com/AhmedMarzouk-AI or from an issued certificate. If a claim cannot be supported by one of those, it does not go on the page.

## Adding a certificate to the timeline

Open index.html, find the BUILD LOG section, and add an entry at the top of the current year's log-entries list:

    <article class="log-item">
      <p class="log-type">CERTIFICATE</p>
      <p class="log-org">Issuer</p>
      <h4>Certificate title</h4>
      <p>One line on what it covered.</p>
      <p class="log-date">31 Dec 2026</p>
    </article>

Then update the log-count on that year's header.

## Swapping the hero photo

Replace portrait.png (transparent PNG, cut out, subject bottom-aligned) and avatar.png (square face crop for the header pill). Nothing else changes.
