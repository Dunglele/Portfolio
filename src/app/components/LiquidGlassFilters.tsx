import { useEffect, useState } from "react";

/**
 * Generates radial/bevel displacement map PNG data URIs on an offscreen canvas
 * so our SVG chromatic-aberration Liquid Glass filters (#glass-pill, #glass-card,
 * #glass-notification) work with zero broken external image requests.
 */
function buildDisplacementMap(width: number, height: number, radius: number, edgeWidth: number): string {
  if (typeof document === "undefined") return "";
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";

  const img = ctx.createImageData(width, height);
  const data = img.data;
  const hw = width / 2;
  const hh = height / 2;
  const r = Math.min(radius, hw, hh);

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      // Signed distance to rounded rectangle
      const px = Math.abs(x - hw) - (hw - r);
      const py = Math.abs(y - hh) - (hh - r);
      const ox = Math.max(px, 0);
      const oy = Math.max(py, 0);
      const distOutside = Math.hypot(ox, oy);
      const distInside = Math.min(Math.max(px, py), 0);
      const sdf = distOutside + distInside - r; // negative inside

      // Optical bevel near inner border (0 to edgeWidth inward)
      let dx = 0;
      let dy = 0;
      if (sdf < 0 && sdf > -edgeWidth) {
        const t = 1 - Math.abs(sdf) / edgeWidth; // 1 at rim, 0 deeper inside
        const curve = Math.pow(t, 2.2);
        // Outward normal approximation
        let nx = 0;
        let ny = 0;
        if (ox > 0 || oy > 0) {
          const len = Math.max(1e-4, distOutside);
          nx = (Math.sign(x - hw) * ox) / len;
          ny = (Math.sign(y - hh) * oy) / len;
        } else if (px > py) {
          nx = Math.sign(x - hw);
        } else {
          ny = Math.sign(y - hh);
        }
        dx = nx * curve * 0.48;
        dy = ny * curve * 0.48;
      }

      const idx = (y * width + x) * 4;
      data[idx] = Math.max(0, Math.min(255, Math.round(128 + dx * 127)));
      data[idx + 1] = Math.max(0, Math.min(255, Math.round(128 + dy * 127)));
      data[idx + 2] = 128;
      data[idx + 3] = 255;
    }
  }

  ctx.putImageData(img, 0, 0);
  return canvas.toDataURL("image/png");
}

export function LiquidGlassFilters() {
  const [maps, setMaps] = useState<{ pill: string; card: string; notification: string } | null>(null);

  useEffect(() => {
    setMaps({
      pill: buildDisplacementMap(160, 48, 24, 14),
      card: buildDisplacementMap(160, 200, 26, 20),
      notification: buildDisplacementMap(180, 64, 20, 14),
    });
  }, []);

  if (!maps) return null;

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className="no-print"
      style={{ position: "absolute", width: 0, height: 0, pointerEvents: "none" }}
    >
      <defs>
        {/* #glass-pill: R 31.72 / G 26 / B 20.28 */}
        <filter id="glass-pill" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feImage href={maps.pill} x="0" y="0" width="100%" height="100%" preserveAspectRatio="none" result="map" />
          <feDisplacementMap in="SourceGraphic" in2="map" scale="31.72" xChannelSelector="R" yChannelSelector="G" result="dR" />
          <feDisplacementMap in="SourceGraphic" in2="map" scale="26" xChannelSelector="R" yChannelSelector="G" result="dG" />
          <feDisplacementMap in="SourceGraphic" in2="map" scale="20.28" xChannelSelector="R" yChannelSelector="G" result="dB" />
          <feColorMatrix in="dR" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="cR" />
          <feColorMatrix in="dG" type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" result="cG" />
          <feColorMatrix in="dB" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" result="cB" />
          <feComposite in="cR" in2="cG" operator="arithmetic" k2="1" k3="1" result="cRG" />
          <feComposite in="cRG" in2="cB" operator="arithmetic" k2="1" k3="1" />
        </filter>

        {/* #glass-card: R 51.24 / G 42 / B 32.76 */}
        <filter id="glass-card" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feImage href={maps.card} x="0" y="0" width="100%" height="100%" preserveAspectRatio="none" result="map" />
          <feDisplacementMap in="SourceGraphic" in2="map" scale="51.24" xChannelSelector="R" yChannelSelector="G" result="dR" />
          <feDisplacementMap in="SourceGraphic" in2="map" scale="42" xChannelSelector="R" yChannelSelector="G" result="dG" />
          <feDisplacementMap in="SourceGraphic" in2="map" scale="32.76" xChannelSelector="R" yChannelSelector="G" result="dB" />
          <feColorMatrix in="dR" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="cR" />
          <feColorMatrix in="dG" type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" result="cG" />
          <feColorMatrix in="dB" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" result="cB" />
          <feComposite in="cR" in2="cG" operator="arithmetic" k2="1" k3="1" result="cRG" />
          <feComposite in="cRG" in2="cB" operator="arithmetic" k2="1" k3="1" />
        </filter>

        {/* #glass-notification: R 21.96 / G 18 / B 14.04 */}
        <filter id="glass-notification" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feImage href={maps.notification} x="0" y="0" width="100%" height="100%" preserveAspectRatio="none" result="map" />
          <feDisplacementMap in="SourceGraphic" in2="map" scale="21.96" xChannelSelector="R" yChannelSelector="G" result="dR" />
          <feDisplacementMap in="SourceGraphic" in2="map" scale="18" xChannelSelector="R" yChannelSelector="G" result="dG" />
          <feDisplacementMap in="SourceGraphic" in2="map" scale="14.04" xChannelSelector="R" yChannelSelector="G" result="dB" />
          <feColorMatrix in="dR" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="cR" />
          <feColorMatrix in="dG" type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" result="cG" />
          <feColorMatrix in="dB" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" result="cB" />
          <feComposite in="cR" in2="cG" operator="arithmetic" k2="1" k3="1" result="cRG" />
          <feComposite in="cRG" in2="cB" operator="arithmetic" k2="1" k3="1" />
        </filter>
      </defs>
    </svg>
  );
}
