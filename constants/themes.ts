// ─── Theme System ─────────────────────────────────────────────────────────────
// Every visual property that varies between themes lives here.
// Components read from the active theme; they never hard-code colors.

export type ThemeId = 'win95' | 'dark' | 'neon' | 'pastel' | 'retro';

export interface GameTheme {
    id: ThemeId;
    label: string;
    emoji: string;

    // ── App chrome ──────────────────────────────────────────────────────────────
    /** Main background (safe area, scroll view) */
    background: string;
    /** Title bar background */
    titleBarBg: string;
    /** Title bar text */
    titleBarText: string;
    /** Bottom instruction bar background */
    footerBg: string;
    /** Bottom instruction bar text */
    footerText: string;
    /** Status banner (win/loss) background */
    statusBannerBg: string;
    /** Status banner primary text */
    statusBannerText: string;
    /** Status banner secondary text */
    statusBannerSubText: string;

    // ── Header panel ────────────────────────────────────────────────────────────
    headerBg: string;
    headerBorderColor: string;
    /** Panel inner bevel – highlight side */
    panelHighlight: string;
    /** Panel inner bevel – shadow side */
    panelShadow: string;

    // ── LCD displays ────────────────────────────────────────────────────────────
    lcdBg: string;
    lcdText: string;
    lcdBorderHighlight: string;
    lcdBorderShadow: string;

    // ── Reset / smiley button ───────────────────────────────────────────────────
    resetBtnBg: string;
    resetBtnHighlight: string;
    resetBtnShadow: string;

    // ── Difficulty buttons ───────────────────────────────────────────────────────
    diffBtnBg: string;
    diffBtnActiveBg: string;
    diffBtnText: string;
    diffBtnActiveText: string;
    diffBtnHighlight: string;
    diffBtnShadow: string;

    // ── Theme picker chips ───────────────────────────────────────────────────────
    chipBg: string;
    chipActiveBg: string;
    chipText: string;
    chipActiveText: string;
    chipBorder: string;
    chipActiveBorder: string;

    // ── Board border ────────────────────────────────────────────────────────────
    boardOuterBg: string;
    boardOuterHighlight: string;
    boardOuterShadow: string;
    boardInnerBg: string;
    boardInnerHighlight: string;
    boardInnerShadow: string;

    // ── Cells ────────────────────────────────────────────────────────────────────
    cellHiddenBg: string;
    cellHiddenHighlight: string;
    cellHiddenShadow: string;
    cellRevealedBg: string;
    cellRevealedBorder: string;
    cellTriggeredBg: string;

    // ── Number colours (1-8) ─────────────────────────────────────────────────────
    numberColors: Record<number, string>;

    // ── Question mark ────────────────────────────────────────────────────────────
    questionColor: string;

    // ── Font family ──────────────────────────────────────────────────────────────
    fontFamily: string;
}

import { Platform } from 'react-native';

const MONO = Platform.OS === 'ios' ? 'Courier New' : 'monospace';

// ─── Win 95 ───────────────────────────────────────────────────────────────────
const win95: GameTheme = {
    id: 'win95',
    label: 'Win 95',
    emoji: '🖥️',
    background: '#C0C0C0',
    titleBarBg: '#000080',
    titleBarText: '#FFFFFF',
    footerBg: '#C0C0C0',
    footerText: '#444444',
    statusBannerBg: '#000080',
    statusBannerText: '#FFFFFF',
    statusBannerSubText: '#C0C0C0',
    headerBg: '#C0C0C0',
    headerBorderColor: '#808080',
    panelHighlight: '#FFFFFF',
    panelShadow: '#808080',
    lcdBg: '#000000',
    lcdText: '#FF0000',
    lcdBorderHighlight: '#FFFFFF',
    lcdBorderShadow: '#808080',
    resetBtnBg: '#C0C0C0',
    resetBtnHighlight: '#FFFFFF',
    resetBtnShadow: '#808080',
    diffBtnBg: '#C0C0C0',
    diffBtnActiveBg: '#B0B0B0',
    diffBtnText: '#000000',
    diffBtnActiveText: '#000000',
    diffBtnHighlight: '#FFFFFF',
    diffBtnShadow: '#808080',
    chipBg: '#C0C0C0',
    chipActiveBg: '#000080',
    chipText: '#000000',
    chipActiveText: '#FFFFFF',
    chipBorder: '#808080',
    chipActiveBorder: '#000080',
    boardOuterBg: '#C0C0C0',
    boardOuterHighlight: '#FFFFFF',
    boardOuterShadow: '#808080',
    boardInnerBg: '#C0C0C0',
    boardInnerHighlight: '#808080',
    boardInnerShadow: '#FFFFFF',
    cellHiddenBg: '#C0C0C0',
    cellHiddenHighlight: '#FFFFFF',
    cellHiddenShadow: '#808080',
    cellRevealedBg: '#C0C0C0',
    cellRevealedBorder: '#808080',
    cellTriggeredBg: '#FF4444',
    numberColors: { 1: '#0000FF', 2: '#007B00', 3: '#FF0000', 4: '#00007B', 5: '#7B0000', 6: '#007B7B', 7: '#000000', 8: '#7B7B7B' },
    questionColor: '#000000',
    fontFamily: MONO,
};

// ─── Dark ─────────────────────────────────────────────────────────────────────
const dark: GameTheme = {
    id: 'dark',
    label: 'Dark',
    emoji: '🌑',
    background: '#1A1A2E',
    titleBarBg: '#16213E',
    titleBarText: '#E0E0FF',
    footerBg: '#16213E',
    footerText: '#6B6B9A',
    statusBannerBg: '#0F3460',
    statusBannerText: '#E0E0FF',
    statusBannerSubText: '#8888BB',
    headerBg: '#16213E',
    headerBorderColor: '#0F3460',
    panelHighlight: '#2A2A4A',
    panelShadow: '#0A0A1A',
    lcdBg: '#050510',
    lcdText: '#00FF88',
    lcdBorderHighlight: '#2A2A4A',
    lcdBorderShadow: '#0A0A1A',
    resetBtnBg: '#16213E',
    resetBtnHighlight: '#2A2A4A',
    resetBtnShadow: '#0A0A1A',
    diffBtnBg: '#16213E',
    diffBtnActiveBg: '#0F3460',
    diffBtnText: '#8888BB',
    diffBtnActiveText: '#E0E0FF',
    diffBtnHighlight: '#2A2A4A',
    diffBtnShadow: '#0A0A1A',
    chipBg: '#16213E',
    chipActiveBg: '#533483',
    chipText: '#8888BB',
    chipActiveText: '#FFFFFF',
    chipBorder: '#2A2A4A',
    chipActiveBorder: '#533483',
    boardOuterBg: '#16213E',
    boardOuterHighlight: '#2A2A4A',
    boardOuterShadow: '#0A0A1A',
    boardInnerBg: '#1A1A2E',
    boardInnerHighlight: '#0A0A1A',
    boardInnerShadow: '#2A2A4A',
    cellHiddenBg: '#252545',
    cellHiddenHighlight: '#3A3A6A',
    cellHiddenShadow: '#0A0A1A',
    cellRevealedBg: '#1A1A2E',
    cellRevealedBorder: '#0A0A1A',
    cellTriggeredBg: '#8B0000',
    numberColors: { 1: '#4FC3F7', 2: '#81C784', 3: '#FF8A65', 4: '#CE93D8', 5: '#FFAB40', 6: '#4DD0E1', 7: '#E0E0E0', 8: '#B0B0B0' },
    questionColor: '#CE93D8',
    fontFamily: MONO,
};

// ─── Neon ─────────────────────────────────────────────────────────────────────
const neon: GameTheme = {
    id: 'neon',
    label: 'Neon',
    emoji: '⚡',
    background: '#0D0D0D',
    titleBarBg: '#1A0033',
    titleBarText: '#FF00FF',
    footerBg: '#0D0D0D',
    footerText: '#555555',
    statusBannerBg: '#1A0033',
    statusBannerText: '#00FFFF',
    statusBannerSubText: '#FF00FF',
    headerBg: '#1A0033',
    headerBorderColor: '#FF00FF',
    panelHighlight: '#FF00FF',
    panelShadow: '#330066',
    lcdBg: '#000000',
    lcdText: '#00FFFF',
    lcdBorderHighlight: '#FF00FF',
    lcdBorderShadow: '#330066',
    resetBtnBg: '#1A0033',
    resetBtnHighlight: '#FF00FF',
    resetBtnShadow: '#330066',
    diffBtnBg: '#1A0033',
    diffBtnActiveBg: '#330066',
    diffBtnText: '#FF00FF',
    diffBtnActiveText: '#00FFFF',
    diffBtnHighlight: '#FF00FF',
    diffBtnShadow: '#330066',
    chipBg: '#1A0033',
    chipActiveBg: '#FF00FF',
    chipText: '#FF00FF',
    chipActiveText: '#000000',
    chipBorder: '#FF00FF',
    chipActiveBorder: '#00FFFF',
    boardOuterBg: '#1A0033',
    boardOuterHighlight: '#FF00FF',
    boardOuterShadow: '#330066',
    boardInnerBg: '#0D0D0D',
    boardInnerHighlight: '#330066',
    boardInnerShadow: '#FF00FF',
    cellHiddenBg: '#1A0033',
    cellHiddenHighlight: '#FF00FF',
    cellHiddenShadow: '#330066',
    cellRevealedBg: '#0D0D0D',
    cellRevealedBorder: '#330066',
    cellTriggeredBg: '#FF0066',
    numberColors: { 1: '#00FFFF', 2: '#00FF00', 3: '#FF0066', 4: '#FF00FF', 5: '#FFFF00', 6: '#FF6600', 7: '#FFFFFF', 8: '#888888' },
    questionColor: '#FFFF00',
    fontFamily: MONO,
};

// ─── Pastel ───────────────────────────────────────────────────────────────────
const pastel: GameTheme = {
    id: 'pastel',
    label: 'Pastel',
    emoji: '🌸',
    background: '#FFF0F5',
    titleBarBg: '#FFB7C5',
    titleBarText: '#6D3B47',
    footerBg: '#FFE4EC',
    footerText: '#A07080',
    statusBannerBg: '#FFB7C5',
    statusBannerText: '#6D3B47',
    statusBannerSubText: '#A07080',
    headerBg: '#FFE4EC',
    headerBorderColor: '#FFAABB',
    panelHighlight: '#FFFFFF',
    panelShadow: '#FFAABB',
    lcdBg: '#6D3B47',
    lcdText: '#FFD6E0',
    lcdBorderHighlight: '#FFFFFF',
    lcdBorderShadow: '#FFAABB',
    resetBtnBg: '#FFE4EC',
    resetBtnHighlight: '#FFFFFF',
    resetBtnShadow: '#FFAABB',
    diffBtnBg: '#FFE4EC',
    diffBtnActiveBg: '#FFB7C5',
    diffBtnText: '#6D3B47',
    diffBtnActiveText: '#6D3B47',
    diffBtnHighlight: '#FFFFFF',
    diffBtnShadow: '#FFAABB',
    chipBg: '#FFE4EC',
    chipActiveBg: '#FF85A1',
    chipText: '#A07080',
    chipActiveText: '#FFFFFF',
    chipBorder: '#FFAABB',
    chipActiveBorder: '#FF85A1',
    boardOuterBg: '#FFE4EC',
    boardOuterHighlight: '#FFFFFF',
    boardOuterShadow: '#FFAABB',
    boardInnerBg: '#FFF0F5',
    boardInnerHighlight: '#FFAABB',
    boardInnerShadow: '#FFFFFF',
    cellHiddenBg: '#FFD6E0',
    cellHiddenHighlight: '#FFFFFF',
    cellHiddenShadow: '#FFAABB',
    cellRevealedBg: '#FFF0F5',
    cellRevealedBorder: '#FFAABB',
    cellTriggeredBg: '#FF6B8A',
    numberColors: { 1: '#5B7FD4', 2: '#5BAD72', 3: '#D45B5B', 4: '#7B5BD4', 5: '#D4875B', 6: '#5BB8D4', 7: '#5B5B5B', 8: '#A0A0A0' },
    questionColor: '#7B5BD4',
    fontFamily: MONO,
};

// ─── Retro Green ──────────────────────────────────────────────────────────────
const retro: GameTheme = {
    id: 'retro',
    label: 'Retro',
    emoji: '📟',
    background: '#0A1A0A',
    titleBarBg: '#001400',
    titleBarText: '#33FF33',
    footerBg: '#001400',
    footerText: '#1A6B1A',
    statusBannerBg: '#001400',
    statusBannerText: '#33FF33',
    statusBannerSubText: '#1A6B1A',
    headerBg: '#001400',
    headerBorderColor: '#1A6B1A',
    panelHighlight: '#1A6B1A',
    panelShadow: '#000A00',
    lcdBg: '#000A00',
    lcdText: '#33FF33',
    lcdBorderHighlight: '#1A6B1A',
    lcdBorderShadow: '#000A00',
    resetBtnBg: '#001400',
    resetBtnHighlight: '#1A6B1A',
    resetBtnShadow: '#000A00',
    diffBtnBg: '#001400',
    diffBtnActiveBg: '#0A2A0A',
    diffBtnText: '#1A6B1A',
    diffBtnActiveText: '#33FF33',
    diffBtnHighlight: '#1A6B1A',
    diffBtnShadow: '#000A00',
    chipBg: '#001400',
    chipActiveBg: '#33FF33',
    chipText: '#1A6B1A',
    chipActiveText: '#000A00',
    chipBorder: '#1A6B1A',
    chipActiveBorder: '#33FF33',
    boardOuterBg: '#001400',
    boardOuterHighlight: '#1A6B1A',
    boardOuterShadow: '#000A00',
    boardInnerBg: '#0A1A0A',
    boardInnerHighlight: '#000A00',
    boardInnerShadow: '#1A6B1A',
    cellHiddenBg: '#0A2A0A',
    cellHiddenHighlight: '#1A6B1A',
    cellHiddenShadow: '#000A00',
    cellRevealedBg: '#0A1A0A',
    cellRevealedBorder: '#000A00',
    cellTriggeredBg: '#4A0000',
    numberColors: { 1: '#33FF33', 2: '#66FF66', 3: '#99FF99', 4: '#AAFFAA', 5: '#CCFFCC', 6: '#BBFFBB', 7: '#DDFFDD', 8: '#EEFFEE' },
    questionColor: '#33FF33',
    fontFamily: MONO,
};

export const THEMES: Record<ThemeId, GameTheme> = { win95, dark, neon, pastel, retro };
export const THEME_ORDER: ThemeId[] = ['win95', 'dark', 'neon', 'pastel', 'retro'];
