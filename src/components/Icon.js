// Small inline SVG icons (no icon library needed for a handful of icons)
const PATHS = {
  mail: "M4 6h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1Zm0 1.5v.3l8 5 8-5v-.3H4Zm16 2.1-7.5 4.7a1 1 0 0 1-1 0L4 9.6V16.5h16V9.6Z",
  phone: "M6.6 3.5 9 3a1 1 0 0 1 1.1.6l1.2 2.9a1 1 0 0 1-.3 1.2L9.6 8.9a11 11 0 0 0 5.5 5.5l1.2-1.4a1 1 0 0 1 1.2-.3l2.9 1.2a1 1 0 0 1 .6 1.1l-.5 2.4a1 1 0 0 1-1 .8C10.6 18.2 5.8 13.4 5.8 4.5a1 1 0 0 1 .8-1Z",
  globe: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm6.9 8h-3a14 14 0 0 0-1.3-5.4A7 7 0 0 1 18.9 11ZM12 5c.9 1.2 1.7 3.4 1.9 6h-3.8c.2-2.6 1-4.8 1.9-6ZM9.4 5.6A14 14 0 0 0 8.1 11h-3a7 7 0 0 1 4.3-5.4ZM5.1 13h3a14 14 0 0 0 1.3 5.4A7 7 0 0 1 5.1 13Zm6.9 6c-.9-1.2-1.7-3.4-1.9-6h3.8c-.2 2.6-1 4.8-1.9 6Zm2.6-.6a14 14 0 0 0 1.3-5.4h3a7 7 0 0 1-4.3 5.4Z",
  pin: "M12 2a7 7 0 0 1 7 7c0 5-7 13-7 13S5 14 5 9a7 7 0 0 1 7-7Zm0 4.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z",
  building: "M5 3h10a1 1 0 0 1 1 1v5h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm1 2v14h3v-3h2v3h3V5H6Zm10 6v8h2v-8h-2ZM8 7h2v2H8V7Zm0 4h2v2H8v-2Zm4-4h2v2h-2V7Zm0 4h2v2h-2v-2Z",
  search: "M10.5 3a7.5 7.5 0 0 1 6 12l4.3 4.3-1.4 1.4-4.3-4.3A7.5 7.5 0 1 1 10.5 3Zm0 2a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11Z",
  close: "m6.4 5 5.6 5.6L17.6 5 19 6.4 13.4 12l5.6 5.6-1.4 1.4-5.6-5.6L6.4 19 5 17.6l5.6-5.6L5 6.4 6.4 5Z",
  alert: "M12 2 1 21h22L12 2Zm0 4.5 7.5 12.5h-15L12 6.5ZM11 10v4h2v-4h-2Zm0 5.5v2h2v-2h-2Z",
};

export default function Icon({ name, size = 16, className = "" }) {
  return (
    <svg
      className={`icon ${className}`.trim()}
      viewBox="0 0 24 24"
      width={size}
      height={size}
      aria-hidden="true"
      focusable="false"
    >
      <path fill="currentColor" d={PATHS[name]} />
    </svg>
  );
}
