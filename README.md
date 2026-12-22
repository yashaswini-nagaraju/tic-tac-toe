# 4x4 Tic-Tac-Toe#

This checks a 4x4 board and tells you who won, if anyone.The game logic is written in TypeScript.

You win with four of your marks in a row, column or diagonal, in all four corners, or in any 2x2 box.

## Running the tests
Run node -v and make sure it's 18 or newer.
Run npx tsx --test tictactoe.test.ts.

You should see 16 passing and 0 failing.

<img width="708" height="382" alt="Screenshot 2026-12-22 at 12 44 18 PM" src="https://github.com/user-attachments/assets/aac0ab50-c0cd-42bb-a912-dcca78ec51cf" />

## Time complexity
All three methods are O(1) in time and space, since the board is always 16 cells with 20 ways to win.

For an N x N board with the same rules, checking for a winner would be O(N²). This code only handles 4x4.
