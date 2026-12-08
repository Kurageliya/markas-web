---
name: Markas Web-ku
description: A kantor "papan keberadaan" (staff in/out board) on a mint office wall, where every site is an engraved nameplate and a magnet pin slides to ADA or KELUAR as the browser checks it.
colors:
  tembok: "#C5D8C9"
  tembok-tua: "#A4BFAC"
  tembok-teks: "#24372B"
  jati: "#6A4122"
  jati-tua: "#4B2D17"
  jati-teks: "#F6EAD8"
  jati-redup: "#DCC6A8"
  muka: "#FBFBF7"
  alur: "#E3E6DE"
  tinta: "#1D2A23"
  redup: "#56625A"
  cetak: "#1F3B2D"
  cetak-teks: "#EEF3EC"
  cetak-redup: "#BCD0C2"
  plat: "#17191A"
  ukir: "#F3F1EA"
  ukir-redup: "#B6BAB2"
  hijau: "#1F8A4C"
  merah: "#C8342B"
  kuning: "#EFB12E"
  spidol: "#1C3F94"
  pita: "#B8322A"
typography:
  judul:
    fontFamily: "'Sofia Sans Condensed', 'Arial Narrow', sans-serif"
    fontSize: "clamp(34px, 8.5vw, 60px)"
    fontWeight: 800
    lineHeight: 0.95
    textTransform: uppercase
  plat-nama:
    fontFamily: "'Sofia Sans Condensed', sans-serif"
    fontSize: "21px"
    fontWeight: 800
    letterSpacing: "0.06em"
    textTransform: uppercase
  label:
    fontFamily: "'Sofia Sans Condensed', sans-serif"
    fontSize: "11-14px"
    fontWeight: 700
    letterSpacing: "0.07-0.14em"
    textTransform: uppercase
  body:
    fontFamily: "'Sofia Sans', system-ui, sans-serif"
    fontSize: "15-16px"
    fontWeight: 400
    lineHeight: 1.5
  meta:
    fontFamily: "'Sofia Sans', system-ui, sans-serif"
    fontSize: "13.5px"
  spidol:
    fontFamily: "Kalam, cursive"
    fontSize: "18-20px"
    lineHeight: 1.3
rounded:
  plat: "3px"
  papan: "5px"
  pin: "50%"
  rel: "999px"
spacing:
  tepi-ponsel: "16px"
  tepi: "clamp(20px, 4vw, 44px)"
  baris: "14-16px vertical, 18-28px horizontal"
---

# Markas Web-ku: design

## World

The page is one object seen once: the wall board by the door of a kantor where staff mark whether they are in. Every site is a staff member.

- **Wall** (`tembok`, institutional mint paint) is the page ground. A tear-off calendar and a wall clock hang on it above the board, both live.
- **Board**: teak frame (`jati`, 12px), white melamine face (`muka`), a printed dark-green header strip (`cetak`) carrying the title.
- **Nameplate** (`plat`): black engraved plate, white core letters (`ukir`), two screws. The whole plate is the link to the site.
- **Pin rail** (`rel`): a groove with two sockets, ADA (left) and KELUAR (right). The magnet pin is yellow and wobbles in the middle while checking, then slides to its socket: green ADA or red KELUAR. Status is carried by position, the bolded socket label and the text status, never by colour alone.
- **Keterangan**: the note column is written in blue whiteboard marker (`spidol`, Kalam).
- **Pas foto**: a 3:4 phone screenshot of each site, white border, tucked beside the plate.
- **Laci** (drawer) below the board holds projects with no website: teak drawer front with a brass handle, each name on a red embossed label-maker tape (`pita`).

## Rules

- Light only: the board hangs on a lit office wall. `color-scheme: light`.
- One display family (Sofia Sans Condensed, caps) for anything printed or engraved; Sofia Sans for running text; Kalam only for handwritten notes and the summary line. All self-hosted in `font/`.
- Shadows are physical: offset and soft (board on wall, plate on board, magnet on rail). No glow, no glass, no gradients.
- Small buttons (`plat-kecil`) are flat plates with a 1.5px ink border, caps label, icon from the inline SVG sprite; hover inverts.
- Motion: one authored moment, the pin sliding home (0.7s, `cubic-bezier(.22,1,.36,1)`). The checking wobble, button spinner and clock second hand all stop under `prefers-reduced-motion`.
- Layout: phone stacks foto + plate + rail, then note, then repo; from 760px each site is one row under printed column heads NAMA / ADA / KELUAR / KETERANGAN.

## Adding a site

One entry in `data.js` (`web` for the board, `belakangLayar` for the drawer). Screenshot for the pas foto: 390x520 phone viewport, cropped to 3:4 and saved as a ~300x400 JPEG in `foto/`.
