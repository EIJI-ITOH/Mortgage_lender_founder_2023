import { ImageResponse } from "next/og";

// PWAアイコンを動的生成する（PNGバイナリをリポジトリに置かないため）。
// 配色はアプリ本体（globals.css）に合わせる: 紺 #1a2233 / アクセント #e8a33d。
export function appIconResponse(size: number) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          backgroundColor: "#1a2233",
        }}
      >
        <svg width={size} height={size} viewBox="0 0 512 512">
          <rect width="512" height="512" fill="#1a2233" />
          <path
            d="M256 96 L428 256 L384 256 L384 416 L128 416 L128 256 L84 256 Z"
            fill="#ffffff"
          />
          <rect x="224" y="304" width="64" height="112" fill="#e8a33d" />
        </svg>
      </div>
    ),
    { width: size, height: size }
  );
}
