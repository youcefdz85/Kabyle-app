import React from "react";

/** The Amazigh letter Yaz (ⵣ), drawn as a path so no special font is needed. */
export const Yaz: React.FC<{ size: number; color: string; stroke?: number }> = ({ size, color, stroke = 9 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round">
    <path d="M50 8 V92" />
    <path d="M22 14 C22 44, 78 44, 78 14" />
    <path d="M22 86 C22 56, 78 56, 78 86" />
  </svg>
);

/** A strip of the triangle motif, used as a frame border. */
export const MotifStrip: React.FC<{ height: number; flip?: boolean }> = ({ height, flip }) => {
  const id = `motif-${flip ? "b" : "t"}`;
  return (
    <svg width="100%" height={height} style={{ display: "block", transform: flip ? "scaleY(-1)" : undefined }}>
      <defs>
        <pattern id={id} width={height * 1.2} height={height} patternUnits="userSpaceOnUse">
          <rect width={height * 1.2} height={height} fill="#f6b400" />
          <rect width={height * 1.2} height={height * 0.22} fill="#c8102e" />
          <path d={`M0 ${height * 0.22} L${height * 0.6} ${height * 0.82} L${height * 1.2} ${height * 0.22} Z`} fill="#1b1b1b" />
          <path d={`M${height * 0.45} ${height * 0.22} L${height * 0.6} ${height * 0.42} L${height * 0.75} ${height * 0.22} Z`} fill="#1f8a3b" />
          <rect y={height * 0.88} width={height * 1.2} height={height * 0.12} fill="#1f8a3b" />
        </pattern>
      </defs>
      <rect width="100%" height={height} fill={`url(#${id})`} />
    </svg>
  );
};
