/**
 * Usage:
 *   <frhd-track id="1001"></frhd-track>
 *   <frhd-track id="1001" title="Wild West"></frhd-track>
 *
 * Renders the FRHD track thumbnail embed with the logo overlay,
 * matching the original .frhd_t style from the community forums.
 * 
 * IMPORTANT (READ):
 * Make sure that you download the .jpeg from https://www.freeriderhd.com/t/{ID}/pic/768x250 (change ID with the track ID)
 * And put it under timeline/assets/thumbnails with the name {ID}.jpg
 */

class FrhdTrack extends HTMLElement {
  connectedCallback() {
    const trackId = this.getAttribute('id');
    const title   = this.getAttribute('title') || `Track #${trackId}`;

    if (!trackId) {
      this.innerHTML = `<span class="frhd-track-error">Missing track id</span>`;
      return;
    }

    const trackUrl = `https://www.freeriderhd.com/t/${trackId}`;
    const localImg = `/timeline/assets/thumbnails/${trackId}.jpg`;
    const liveImg  = `https://www.freeriderhd.com/t/${trackId}/pic/768x250`;

    this.innerHTML = `
      <a href="${trackUrl}" class="frhd-track-embed" target="_blank" rel="noopener" title="${title}">
        <img class="frhd-track-img" src="${localImg}" alt="${title}" loading="lazy"
             onerror="this.onerror=null; this.src='${liveImg}';">
        <span class="frhd-track-play">▶ Play track</span>
      </a>
    `;
  }
}

customElements.define('frhd-track', FrhdTrack);