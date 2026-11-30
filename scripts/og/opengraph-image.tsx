import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { EVENT_DATE_LABEL, EVENT_TIME_LABEL } from "../../app/config";

export const alt = "Masterclass Invierte, Transforma y Gana con Paola Albán — 100% online por Zoom";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const dir = join(process.cwd(), "scripts/og");
const [anton, bg, paola, logo] = await Promise.all([
  readFile(join(dir, "Anton-Regular.ttf")),
  readFile(join(dir, "bg.jpg")),
  readFile(join(dir, "paola.png")),
  readFile(join(dir, "logo.png")),
]);
const src = (buf: Buffer, mime: string) => `data:${mime};base64,${buf.toString("base64")}`;

const GOLD = "linear-gradient(180deg, #fff6d8 0%, #f6d27a 38%, #d9a640 62%, #a8741f 100%)";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#070605", fontFamily: "Anton" }}>
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
        <img src={src(bg, "image/jpeg")} width={1200} height={630} style={{ position: "absolute", inset: 0, opacity: 0.55 }} />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(90deg, #070605 30%, rgba(7,6,5,.6) 62%, rgba(7,6,5,.15))",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 40,
            top: 60,
            width: 520,
            height: 520,
            borderRadius: 9999,
            background: "radial-gradient(circle, rgba(232,187,78,.35), rgba(232,187,78,0) 70%)",
          }}
        />
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
        <img src={src(paola, "image/png")} height={650} style={{ position: "absolute", right: 30, top: 20 }} />

        <div style={{ position: "relative", display: "flex", flexDirection: "column", padding: "56px 0 0 72px", width: 720 }}>
          {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
          <img src={src(logo, "image/png")} width={200} style={{ marginBottom: 18 }} />
          <div style={{ fontSize: 26, letterSpacing: 10, color: "#f2cc6b" }}>MASTERCLASS EN VIVO</div>
          <div style={{ fontSize: 168, lineHeight: 1, marginTop: 6, backgroundImage: GOLD, backgroundClip: "text", color: "transparent" }}>
            INVIERTE
          </div>
          <div style={{ fontSize: 68, lineHeight: 1.05, color: "#fff" }}>TRANSFORMA Y GANA</div>
          <div
            style={{
              display: "flex",
              marginTop: 34,
              alignSelf: "flex-start",
              padding: "14px 26px",
              borderRadius: 14,
              border: "2px solid rgba(232,187,78,.55)",
              background: "rgba(0,0,0,.55)",
              fontSize: 30,
              color: "#fbe3a0",
            }}
          >
            {`${EVENT_DATE_LABEL} · ${EVENT_TIME_LABEL} · ONLINE POR ZOOM`.toUpperCase()}
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Anton", data: anton, style: "normal", weight: 400 }] },
  );
}
