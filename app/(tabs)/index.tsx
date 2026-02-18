import GameHeader from '@/components/GameHeader';
import MinesweeperCell from '@/components/MinesweeperCell';
import { ThemeProvider, useTheme } from '@/contexts/ThemeContext';
import { Difficulty, DIFFICULTY_CONFIGS, useMinesweeper } from '@/hooks/useMinesweeper';
import React, { useCallback, useMemo } from 'react';
import {
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    useWindowDimensions,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const MIN_CELL_SIZE = 28;
const MAX_CELL_SIZE = 40;
const GRID_PADDING = 4;

// ─── Inner game (needs theme context) ────────────────────────────────────────
function MinesweeperGame() {
  const { theme } = useTheme();
  const { width: screenWidth } = useWindowDimensions();

  const {
    grid, status, minesLeft, elapsedTime,
    difficulty, triggeredMine,
    revealCell, toggleFlag, chordReveal, resetGame,
  } = useMinesweeper('beginner');

  const config = DIFFICULTY_CONFIGS[difficulty];

  const cellSize = useMemo(() => {
    const available = screenWidth - GRID_PADDING * 2 - 16;
    const computed = Math.floor(available / config.cols);
    return Math.max(MIN_CELL_SIZE, Math.min(MAX_CELL_SIZE, computed));
  }, [screenWidth, config.cols]);

  const handlePress = useCallback((row: number, col: number) => {
    const cell = grid[row]?.[col];
    if (!cell) return;
    if (cell.state === 'revealed' && cell.adjacentMines > 0) {
      chordReveal(row, col);
    } else {
      revealCell(row, col);
    }
  }, [grid, revealCell, chordReveal]);

  const handleLongPress = useCallback((row: number, col: number) => {
    toggleFlag(row, col);
  }, [toggleFlag]);

  const handleChangeDifficulty = useCallback((d: Difficulty) => {
    resetGame(d);
  }, [resetGame]);

  const handleReset = useCallback(() => {
    resetGame();
  }, [resetGame]);

  const gridWidth = cellSize * config.cols + GRID_PADDING * 2;

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.background }]} edges={['top', 'bottom']}>
      <StatusBar
        barStyle={theme.id === 'win95' || theme.id === 'pastel' ? 'dark-content' : 'light-content'}
        backgroundColor={theme.titleBarBg}
      />

      {/* Title bar */}
      <View style={[styles.titleBar, { backgroundColor: theme.titleBarBg }]}>
        <Text style={[styles.titleText, { color: theme.titleBarText, fontFamily: theme.fontFamily }]}>
          💣 Minesweeper
        </Text>
      </View>

      {/* Header */}
      <GameHeader
        minesLeft={minesLeft}
        elapsedTime={elapsedTime}
        status={status}
        difficulty={difficulty}
        onReset={handleReset}
        onChangeDifficulty={handleChangeDifficulty}
      />

      {/* Board */}
      <ScrollView
        style={[styles.scrollView, { backgroundColor: theme.background }]}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator
      >
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator
          contentContainerStyle={styles.horizontalScrollContent}
        >
          {/* Outer bevel */}
          <View style={[
            styles.boardOuter,
            {
              backgroundColor: theme.boardOuterBg,
              borderTopColor: theme.boardOuterHighlight,
              borderLeftColor: theme.boardOuterHighlight,
              borderBottomColor: theme.boardOuterShadow,
              borderRightColor: theme.boardOuterShadow,
            },
          ]}>
            {/* Inner bevel */}
            <View style={[
              styles.boardInner,
              {
                width: gridWidth,
                padding: GRID_PADDING,
                backgroundColor: theme.boardInnerBg,
                borderTopColor: theme.boardInnerHighlight,
                borderLeftColor: theme.boardInnerHighlight,
                borderBottomColor: theme.boardInnerShadow,
                borderRightColor: theme.boardInnerShadow,
              },
            ]}>
              {grid.map((row, rowIndex) => (
                <View key={rowIndex} style={styles.row}>
                  {row.map((cell, colIndex) => (
                    <MinesweeperCell
                      key={`${rowIndex}-${colIndex}`}
                      cell={cell}
                      cellSize={cellSize}
                      gameStatus={status}
                      triggeredMine={triggeredMine}
                      onPress={handlePress}
                      onLongPress={handleLongPress}
                    />
                  ))}
                </View>
              ))}
            </View>
          </View>
        </ScrollView>
      </ScrollView>

      {/* Win / Loss banner */}
      {(status === 'won' || status === 'lost') && (
        <View style={[styles.statusBanner, { backgroundColor: theme.statusBannerBg }]}>
          <Text style={[styles.statusText, { color: theme.statusBannerText, fontFamily: theme.fontFamily }]}>
            {status === 'won' ? '🎉 You Win! 🎉' : '💥 Game Over! 💥'}
          </Text>
          <Text style={[styles.statusSubText, { color: theme.statusBannerSubText, fontFamily: theme.fontFamily }]}>
            {status === 'won' ? `Cleared in ${elapsedTime}s` : 'Better luck next time!'}
          </Text>
        </View>
      )}

      {/* Footer instructions */}
      <View style={[styles.footer, { backgroundColor: theme.footerBg, borderTopColor: theme.headerBorderColor }]}>
        <Text style={[styles.footerText, { color: theme.footerText, fontFamily: theme.fontFamily }]}>
          Tap to reveal  •  Long-press to flag  •  Tap number to chord
        </Text>
      </View>
    </SafeAreaView>
  );
}

// ─── Root export (provides theme context) ────────────────────────────────────
export default function MinesweeperScreen() {
  return (
    <ThemeProvider>
      <MinesweeperGame />
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  titleBar: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    flexDirection: 'row',
    alignItems: 'center',
  },
  titleText: {
    fontWeight: 'bold',
    fontSize: 14,
  },
  scrollView: { flex: 1 },
  scrollContent: {
    flexGrow: 1,
    alignItems: 'center',
    paddingVertical: 12,
  },
  horizontalScrollContent: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  boardOuter: {
    borderTopWidth: 3,
    borderLeftWidth: 3,
    borderBottomWidth: 3,
    borderRightWidth: 3,
    padding: 3,
  },
  boardInner: {
    borderTopWidth: 3,
    borderLeftWidth: 3,
    borderBottomWidth: 3,
    borderRightWidth: 3,
  },
  row: { flexDirection: 'row' },
  statusBanner: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    alignItems: 'center',
    borderTopWidth: 2,
    borderTopColor: 'rgba(255,255,255,0.15)',
  },
  statusText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  statusSubText: {
    fontSize: 12,
    marginTop: 2,
  },
  footer: {
    paddingVertical: 6,
    alignItems: 'center',
    borderTopWidth: 1,
  },
  footerText: {
    fontSize: 11,
  },
});
