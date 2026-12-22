import { test } from 'node:test';
import assert from 'node:assert/strict';
import { TicTacToe, type Cell } from './tictactoe.ts';

// Boards are written as four strings, one per row.
const game = (...rows: string[]) => new TicTacToe(rows.map((r) => [...r] as Cell[]));

const wins: [string, string[]][] = [
  ['row', ['....', 'XXXX', '....', '....']],
  ['column', ['..X.', '..X.', '..X.', '..X.']],
  ['diagonal', ['X...', '.X..', '..X.', '...X']],
  ['anti-diagonal', ['...X', '..X.', '.X..', 'X...']],
  ['corners', ['X..X', '....', '....', 'X..X']],
];
for (let r = 0; r < 3; r++) {
  for (let c = 0; c < 3; c++) {
    const rows = Array.from({ length: 4 }, (_, i) =>
      i === r || i === r + 1 ? '.'.repeat(c) + 'XX' + '.'.repeat(2 - c) : '....',
    );
    wins.push([`2x2 box at ${r},${c}`, rows]);
  }
}

for (const [name, rows] of wins) {
  test(`wins by ${name}`, () => {
    assert.equal(game(...rows).checkWinner(), 'X');
    assert.equal(game(...rows).isGameOver(), true);
    const asO = rows.map((r) => r.replaceAll('X', 'O'));
    assert.equal(game(...asO).checkWinner(), 'O');
  });
}

test('empty board is still in play', () => {
  const g = game('....', '....', '....', '....');
  assert.equal(g.checkWinner(), null);
  assert.equal(g.anyMovesLeft(), true);
  assert.equal(g.isGameOver(), false);
});

test('full board without a winner is a draw', () => {
  const g = game('XXOO', 'OOXX', 'XXOO', 'OOXX');
  assert.equal(g.checkWinner(), null);
  assert.equal(g.anyMovesLeft(), false);
  assert.equal(g.isGameOver(), true);
});