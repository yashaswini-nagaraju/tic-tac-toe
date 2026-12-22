export type Player = 'X' | 'O';
export type Cell = Player | '.';

export class TicTacToe {
  private board: Cell[][];

  constructor(board: Cell[][]) {
    this.board = board;
  }

  public checkWinner(): Player | null {
    const b = this.board;
    const same = (...cells: Cell[]) => cells[0] !== '.' && cells.every((c) => c === cells[0]);

    for (let i = 0; i < 4; i++) {
      if (same(...b[i])) return b[i][0] as Player; // horizontal
      if (same(b[0][i], b[1][i], b[2][i], b[3][i])) return b[0][i] as Player; // vertical
    }

    // diagonals
    if (same(b[0][0], b[1][1], b[2][2], b[3][3])) return b[0][0] as Player;
    if (same(b[0][3], b[1][2], b[2][1], b[3][0])) return b[0][3] as Player;

    // four corners
    if (same(b[0][0], b[0][3], b[3][0], b[3][3])) return b[0][0] as Player;

    // 2x2 boxes
    for (let r= 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        if (same(b[r][c], b[r][c + 1], b[r + 1][c], b[r + 1][c + 1])) return b[r][c] as Player;
      }
    }

    return null;
  }

  public anyMovesLeft(): boolean {
    return this.board.some((row) => row.includes('.'));
  }

  public isGameOver(): boolean {
    return this.checkWinner() !== null || !this.anyMovesLeft();
  }
}