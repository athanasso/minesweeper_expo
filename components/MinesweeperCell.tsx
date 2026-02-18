import { useTheme } from '@/contexts/ThemeContext';
import type { Cell, GameStatus } from '@/hooks/useMinesweeper';
import React, { memo } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface Props {
  cell: Cell;
  cellSize: number;
  gameStatus: GameStatus;
  triggeredMine: { row: number; col: number } | null;
  onPress: (row: number, col: number) => void;
  onLongPress: (row: number, col: number) => void;
}

function MinesweeperCell({ cell, cellSize, gameStatus, triggeredMine, onPress, onLongPress }: Props) {
  const { theme } = useTheme();
  const isGameOver = gameStatus === 'lost' || gameStatus === 'won';
  const isTriggered = triggeredMine?.row === cell.row && triggeredMine?.col === cell.col;

  const handlePress = () => { if (!isGameOver) onPress(cell.row, cell.col); };
  const handleLongPress = () => { if (!isGameOver) onLongPress(cell.row, cell.col); };

  const renderContent = () => {
    if (cell.state === 'flagged') {
      return <Text style={{ fontSize: cellSize * 0.55 }}>🚩</Text>;
    }
    if (cell.state === 'question') {
      return (
        <Text style={{ fontSize: cellSize * 0.55, fontWeight: 'bold', color: theme.questionColor, fontFamily: theme.fontFamily }}>
          ?
        </Text>
      );
    }
    if (cell.state === 'hidden') return null;

    // Revealed
    if (cell.isMine) {
      return <Text style={{ fontSize: cellSize * 0.55 }}>{isTriggered ? '💥' : '💣'}</Text>;
    }
    if (cell.adjacentMines > 0) {
      return (
        <Text style={{
          fontSize: cellSize * 0.58,
          fontWeight: 'bold',
          color: theme.numberColors[cell.adjacentMines] ?? '#888',
          fontFamily: theme.fontFamily,
        }}>
          {cell.adjacentMines}
        </Text>
      );
    }
    return null;
  };

  const isRevealed = cell.state === 'revealed';
  const isWrongFlag = cell.state === 'flagged' && !cell.isMine && gameStatus === 'lost';

  return (
    <TouchableOpacity
      onPress={handlePress}
      onLongPress={handleLongPress}
      delayLongPress={300}
      activeOpacity={isRevealed ? 1 : 0.75}
      style={[
        styles.cell,
        { width: cellSize, height: cellSize },
        isRevealed
          ? {
              backgroundColor: isTriggered ? theme.cellTriggeredBg : theme.cellRevealedBg,
              borderTopWidth: 1,
              borderLeftWidth: 1,
              borderBottomWidth: 0,
              borderRightWidth: 0,
              borderTopColor: theme.cellRevealedBorder,
              borderLeftColor: theme.cellRevealedBorder,
            }
          : {
              backgroundColor: theme.cellHiddenBg,
              borderTopWidth: 2,
              borderLeftWidth: 2,
              borderBottomWidth: 2,
              borderRightWidth: 2,
              borderTopColor: theme.cellHiddenHighlight,
              borderLeftColor: theme.cellHiddenHighlight,
              borderBottomColor: theme.cellHiddenShadow,
              borderRightColor: theme.cellHiddenShadow,
            },
      ]}
    >
      {renderContent()}
      {isWrongFlag && (
        <View style={[StyleSheet.absoluteFill, styles.wrongFlagOverlay]}>
          <Text style={{ fontSize: cellSize * 0.55 }}>❌</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  cell: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  wrongFlagOverlay: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default memo(MinesweeperCell);
