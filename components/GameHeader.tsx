import type { ThemeId } from '@/constants/themes';
import { THEME_ORDER, THEMES, useTheme } from '@/contexts/ThemeContext';
import type { Difficulty, GameStatus } from '@/hooks/useMinesweeper';
import { DIFFICULTY_CONFIGS } from '@/hooks/useMinesweeper';
import React, { memo } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface Props {
  minesLeft: number;
  elapsedTime: number;
  status: GameStatus;
  difficulty: Difficulty;
  onReset: () => void;
  onChangeDifficulty: (d: Difficulty) => void;
}

function LCDDisplay({ value }: { value: number }) {
  const { theme } = useTheme();
  const display = String(Math.max(-99, Math.min(999, value))).padStart(3, '0');
  return (
    <View style={[
      styles.lcd,
      {
        backgroundColor: theme.lcdBg,
        borderTopColor: theme.lcdBorderShadow,
        borderLeftColor: theme.lcdBorderShadow,
        borderBottomColor: theme.lcdBorderHighlight,
        borderRightColor: theme.lcdBorderHighlight,
      },
    ]}>
      <Text style={[styles.lcdText, { color: theme.lcdText, fontFamily: theme.fontFamily }]}>
        {display}
      </Text>
    </View>
  );
}

function GameHeader({ minesLeft, elapsedTime, status, difficulty, onReset, onChangeDifficulty }: Props) {
  const { theme, themeId, setTheme } = useTheme();

  const faceEmoji = status === 'won' ? '😎' : status === 'lost' ? '😵' : '🙂';

  return (
    <View style={[styles.container, { backgroundColor: theme.headerBg, borderBottomColor: theme.headerBorderColor }]}>

      {/* ── Theme picker ─────────────────────────────────────────────────── */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.themeRow}
      >
        {THEME_ORDER.map(id => {
          const t = THEMES[id];
          const isActive = themeId === id;
          return (
            <TouchableOpacity
              key={id}
              onPress={() => setTheme(id as ThemeId)}
              style={[
                styles.chip,
                {
                  backgroundColor: isActive ? theme.chipActiveBg : theme.chipBg,
                  borderColor: isActive ? theme.chipActiveBorder : theme.chipBorder,
                },
              ]}
            >
              <Text style={styles.chipEmoji}>{t.emoji}</Text>
              <Text style={[
                styles.chipText,
                {
                  color: isActive ? theme.chipActiveText : theme.chipText,
                  fontFamily: theme.fontFamily,
                },
              ]}>
                {t.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* ── Difficulty selector ──────────────────────────────────────────── */}
      <View style={styles.difficultyRow}>
        {(Object.keys(DIFFICULTY_CONFIGS) as Difficulty[]).map(d => {
          const isActive = difficulty === d;
          return (
            <TouchableOpacity
              key={d}
              style={[
                styles.diffBtn,
                {
                  backgroundColor: isActive ? theme.diffBtnActiveBg : theme.diffBtnBg,
                  borderTopColor: isActive ? theme.diffBtnShadow : theme.diffBtnHighlight,
                  borderLeftColor: isActive ? theme.diffBtnShadow : theme.diffBtnHighlight,
                  borderBottomColor: isActive ? theme.diffBtnHighlight : theme.diffBtnShadow,
                  borderRightColor: isActive ? theme.diffBtnHighlight : theme.diffBtnShadow,
                },
              ]}
              onPress={() => onChangeDifficulty(d)}
            >
              <Text style={[
                styles.diffBtnText,
                {
                  color: isActive ? theme.diffBtnActiveText : theme.diffBtnText,
                  fontFamily: theme.fontFamily,
                },
              ]}>
                {DIFFICULTY_CONFIGS[d].label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* ── Main panel: LCD | smiley | LCD ──────────────────────────────── */}
      <View style={[
        styles.panel,
        {
          backgroundColor: theme.headerBg,
          borderTopColor: theme.panelShadow,
          borderLeftColor: theme.panelShadow,
          borderBottomColor: theme.panelHighlight,
          borderRightColor: theme.panelHighlight,
        },
      ]}>
        <LCDDisplay value={minesLeft} />

        <TouchableOpacity
          style={[
            styles.resetButton,
            {
              backgroundColor: theme.resetBtnBg,
              borderTopColor: theme.resetBtnHighlight,
              borderLeftColor: theme.resetBtnHighlight,
              borderBottomColor: theme.resetBtnShadow,
              borderRightColor: theme.resetBtnShadow,
            },
          ]}
          onPress={onReset}
          activeOpacity={0.7}
        >
          <Text style={styles.faceEmoji}>{faceEmoji}</Text>
        </TouchableOpacity>

        <LCDDisplay value={elapsedTime} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 8,
    paddingTop: 6,
    paddingBottom: 4,
    borderBottomWidth: 2,
  },
  themeRow: {
    flexDirection: 'row',
    gap: 6,
    paddingBottom: 6,
    paddingHorizontal: 2,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 14,
    borderWidth: 1.5,
  },
  chipEmoji: {
    fontSize: 13,
  },
  chipText: {
    fontSize: 11,
    fontWeight: '600',
  },
  difficultyRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
    marginBottom: 6,
  },
  diffBtn: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderTopWidth: 2,
    borderLeftWidth: 2,
    borderBottomWidth: 2,
    borderRightWidth: 2,
  },
  diffBtnText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  panel: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 3,
    borderLeftWidth: 3,
    borderBottomWidth: 3,
    borderRightWidth: 3,
    paddingHorizontal: 8,
    paddingVertical: 6,
  },
  lcd: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderTopWidth: 2,
    borderLeftWidth: 2,
    borderBottomWidth: 2,
    borderRightWidth: 2,
    minWidth: 56,
    alignItems: 'center',
  },
  lcdText: {
    fontSize: 24,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  resetButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderTopWidth: 3,
    borderLeftWidth: 3,
    borderBottomWidth: 3,
    borderRightWidth: 3,
  },
  faceEmoji: {
    fontSize: 22,
  },
});

export default memo(GameHeader);
