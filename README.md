# 💣 Minesweeper

A classic Minesweeper game built with **React Native** and **Expo**, featuring a Windows 95 aesthetic and five switchable visual themes.

## Features

### Gameplay
- **Three difficulty levels** — Beginner (9×9, 10 mines), Intermediate (16×16, 40 mines), Expert (16×30, 99 mines)
- **Safe first click** — mines are placed after the first tap, guaranteeing the clicked cell and all 8 neighbours are mine-free
- **Flood-fill reveal** — tapping a blank cell automatically reveals all connected blank and numbered cells (iterative stack, no recursion limit)
- **Chord reveal** — tap a revealed number when the correct number of flags are placed to auto-reveal its remaining neighbours
- **Flag cycling** — long-press cycles Hidden → 🚩 Flag → ❓ Question → Hidden
- **Live timer** — starts on first tap, stops on win/loss, caps at 999
- **Win detection** — auto-flags remaining mines; **Loss detection** — reveals all mines and highlights the triggered cell

### Themes
Switch between five visual styles using the chip row at the top of the header:

| Theme | Description |
|---|---|
| 🖥️ **Win 95** | Classic Windows 95 gray with beveled borders and red LCD digits |
| 🌑 **Dark** | Deep navy/purple with a green LCD and soft pastel number colors |
| ⚡ **Neon** | Pure black with magenta/cyan accents and glowing numbers |
| 🌸 **Pastel** | Soft blush pinks and lavender with a warm rose LCD |
| 📟 **Retro** | Phosphor-green monochrome terminal aesthetic |

## Getting Started

```bash
npm install
npx expo start
```

Open in:
- **Web** — press `w` or run `npx expo start --web`
- **Android** — press `a` (emulator) or scan the QR code with Expo Go
- **iOS** — press `i` (simulator) or scan the QR code with Expo Go

## Controls

| Action | Gesture |
|---|---|
| Reveal cell | Tap |
| Place / cycle flag | Long-press |
| Chord reveal | Tap a revealed number |
| New game | Tap the 🙂 button |
| Change difficulty | Tap Beginner / Intermediate / Expert |
| Change theme | Tap a theme chip |

## Project Structure

```
app/
  (tabs)/
    index.tsx          # Main game screen
    _layout.tsx        # Tab layout (tab bar hidden)
  _layout.tsx          # Root stack layout

components/
  MinesweeperCell.tsx  # Individual cell (hidden / revealed / flagged)
  GameHeader.tsx       # Mine counter, timer, reset button, difficulty & theme pickers

constants/
  themes.ts            # All 5 theme token definitions (50+ typed color tokens each)

contexts/
  ThemeContext.tsx     # ThemeProvider + useTheme() hook

hooks/
  useMinesweeper.ts    # All game logic (grid generation, flood-fill, win/loss, timer)
```

## Tech Stack

- [Expo](https://expo.dev) ~54 / [Expo Router](https://expo.github.io/router) ~6
- React Native 0.81 with React 19
- TypeScript — strict mode
- Functional components + Hooks (`useState`, `useEffect`, `useCallback`, `useMemo`, `useContext`)
- No third-party game or state-management libraries
