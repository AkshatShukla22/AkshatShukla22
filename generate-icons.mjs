import { mkdirSync, writeFileSync } from "node:fs";

const directory = "assets/icons";
mkdirSync(directory, { recursive: true });

const icons = {
  "react-native": {
    color: "#61DAFB",
    art: `
      <g fill="none" stroke="#61DAFB" stroke-width="1.8">
        <ellipse cx="24" cy="21" rx="16" ry="6"/>
        <ellipse cx="24" cy="21" rx="16" ry="6" transform="rotate(60 24 21)"/>
        <ellipse cx="24" cy="21" rx="16" ry="6" transform="rotate(120 24 21)"/>
      </g>
      <circle cx="24" cy="21" r="3" fill="#61DAFB"/>
      <text x="24" y="43" text-anchor="middle" font-size="8"
        font-family="Arial" fill="#61DAFB">RN</text>`
  },

  sql: {
    color: "#60A5FA",
    art: `
      <g fill="none" stroke="#60A5FA" stroke-width="2.5">
        <ellipse cx="24" cy="12" rx="13" ry="5"/>
        <path d="M11 12v22c0 7 26 7 26 0V12 M11 23c0 7 26 7 26 0"/>
      </g>`
  },

  meta: {
    color: "#087FFF",
    art: `
      <path d="M24 23C17 10 12 9 8 17S7 35 13 35
        C19 35 22 27 27 18S37 9 41 20
        C46 34 35 39 28 27L20 15"
        fill="none" stroke="#087FFF" stroke-width="4"
        stroke-linecap="round"/>`
  },

  razorpay: {
    color: "#528FF0",
    art: `
      <path d="M20 10h20L24 38H14l8-15h9l4-7H17z"
        fill="#528FF0"/>
      <path d="M12 23h9l-9 16H4z" fill="#36BFFA"/>`
  },

  cloudinary: {
    color: "#4C8BFF",
    art: `
      <path d="M16 34a9 9 0 0 1-2-18
        a12 12 0 0 1 23 6
        a6 6 0 0 1-2 12z"
        fill="none" stroke="#4C8BFF" stroke-width="3"/>
      <path d="M17 25l-4 5m12-5l-4 5m12-5l-4 5"
        stroke="#4C8BFF" stroke-width="2.5"/>`
  },

  cpanel: {
    color: "#FF6C2C",
    art: `
      <text x="24" y="31" text-anchor="middle"
        font-family="Arial,sans-serif" font-size="23"
        font-weight="bold" font-style="italic"
        fill="#FF6C2C">cP</text>`
  }
};

for (const [name, icon] of Object.entries(icons)) {
  const svg = `
<svg xmlns="http://www.w3.org/2000/svg"
     width="48" height="48" viewBox="0 0 48 48">
  <title>${name}</title>
  <rect x="1" y="1" width="46" height="46" rx="9" fill="#222630"/>
  ${icon.art}
</svg>`;

  writeFileSync(`${directory}/${name}.svg`, svg.trim());
  console.log(`Created ${name}.svg`);
}