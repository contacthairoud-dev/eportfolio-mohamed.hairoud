/* Génère une carte mentale SVG à partir des notions d'une séance (centre → notions → mots-clés). */
window.mindmap = function (s) {
  const W = 840, H = 480, cx = W / 2, cy = H / 2, n = s.notions.length;
  const wrap = (t, m) => {
    const L = [""];
    t.split(" ").forEach((w) => {
      const cur = L[L.length - 1];
      if (cur && (cur + " " + w).length > m) L.push(w);
      else L[L.length - 1] = (cur + " " + w).trim();
    });
    return L.slice(0, 3);
  };
  let lines = "", nodes = "", kids = "";
  s.notions.forEach((no, i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
    const bx = cx + Math.cos(a) * 165, by = cy + Math.sin(a) * 135;
    const L = wrap(no.t, 17), h = 28 + (L.length - 1) * 16;
    lines += `<line x1="${cx}" y1="${cy}" x2="${bx}" y2="${by}"/>`;
    nodes += `<g class="mm-b" data-i="${i}" tabindex="0" role="button" aria-label="${no.t}"><rect x="${bx - 68}" y="${by - h / 2}" width="136" height="${h}" rx="12"/>` +
      L.map((l, j) => `<text x="${bx}" y="${by - h / 2 + 19 + j * 16}" text-anchor="middle">${l}</text>`).join("") + `</g>`;
    no.k.forEach((k, j) => {
      const ka = a + (j - (no.k.length - 1) / 2) * 0.36;
      const kx = cx + Math.cos(ka) * 300, ky = cy + Math.sin(ka) * 205, c = Math.cos(ka);
      const anchor = c > 0.25 ? "start" : c < -0.25 ? "end" : "middle";
      lines += `<line class="kl" x1="${bx}" y1="${by}" x2="${kx}" y2="${ky}"/>`;
      kids += `<text class="kt" text-anchor="${anchor}">` + wrap(k, 15).map((l, q) => `<tspan x="${kx}" y="${ky + 4 + q * 14}">${l}</tspan>`).join("") + `</text>`;
    });
  });
  return `<svg class="mm" viewBox="0 0 ${W} ${H}" role="group" aria-label="Carte mentale de la séance ${s.id}">${lines}` +
    `<circle class="mm-c" cx="${cx}" cy="${cy}" r="44"/><text class="mm-ct" x="${cx}" y="${cy - 2}" text-anchor="middle">Séance</text><text class="mm-ct" x="${cx}" y="${cy + 17}" text-anchor="middle">${s.id}</text>${nodes}${kids}</svg>`;
};
