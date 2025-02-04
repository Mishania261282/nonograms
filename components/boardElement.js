import make from "../utils/make.js";
import { PuzzleInGame } from "./puzzleInGame.js";
import { Store } from "../functions/localStore.js";
import { puzzleList } from "../puzzles.js";
import { modalFunction } from "../functions/moduleFunction.js";
import { Sound } from "../functions/sound.js";
import { Time } from "../functions/time.js";

function boardElement(num, savePuzzle) {
  const boardHeader = make("h1", "board__header");
  boardHeader.innerHTML = `${puzzleList[num].name}`;
  const board = make("div", "board");
  const boardTop = make("ul", ["board__top", "top"]);
  const boardLeft = make("ul", ["board__left", "left"]);
  const boardPuzzle = make("ul", ["board__puzzle", "puzzle"]);

  //отрисовывает стили board

  if (puzzleList[num].puzzle.length === 10) {
    board.classList.add("board_ten");
    boardTop.classList.add("top_ten");
    boardPuzzle.classList.add("puzzle_ten");
  } else if (
    puzzleList[num].puzzle.length === 15 &&
    puzzleList[num].left[0].length === 3
  ) {
    board.classList.add("board_fifteen-three");

    if (puzzleList[num].left[0].length === 4) {
      boardLeft.classList.add("left_four");
    } else if (puzzleList[num].left[0].length === 5) {
      boardLeft.classList.add("left_five");
    }
    boardTop.classList.add("top_fifteen");
    boardPuzzle.classList.add("puzzle_fifteen");
  } else if (
    puzzleList[num].puzzle.length === 15 &&
    puzzleList[num].left[0].length === 4
  ) {
    board.classList.add("board_fifteen-four");

    if (puzzleList[num].left[0].length === 4) {
      boardLeft.classList.add("left_four");
    } else if (puzzleList[num].left[0].length === 5) {
      boardLeft.classList.add("left_five");
    }
    boardTop.classList.add("top_fifteen");
    boardPuzzle.classList.add("puzzle_fifteen");
  }

  //отрисовывает левую часть board

  for (let i = 0; i < puzzleList[num].puzzle.length; i++) {
    for (let j = 0; j < puzzleList[num].left[0].length; j++) {
      const element = make("li", ["cell", "left__cell"]);
      element.innerHTML = `${puzzleList[num].left[i][j]}`;
      boardLeft.append(element);
    }
  }
  //отрисовывает правую часть board
  for (let i = 0; i < puzzleList[num].top.length; i++) {
    for (let j = 0; j < puzzleList[num].puzzle.length; j++) {
      const element = make("li", ["cell", "top__cell"]);
      element.innerHTML = `${puzzleList[num].top[i][j]}`;
      boardTop.append(element);
    }
  }
  //отрисовывает центральную часть board
  for (let i = 0; i < puzzleList[num].puzzle.length; i++) {
    for (let j = 0; j < puzzleList[num].puzzle.length; j++) {
      const element = make("li", ["cell", "puzzle__cell"]);
      if ((j + 1) % 5 === 0) {
        element.classList.add("cell_bold-right");
      }
      if ((i + 1) % 5 === 0) {
        element.classList.add("cell_bold-bottom");
      }
      if (i === 0) {
        element.classList.add("cell_bold-top");
      }
      if (j === 0) {
        element.classList.add("cell_bold-left");
      }

      //прорисовка решения
      if (PuzzleInGame.numPuzzle.solution === "true") {
        if (PuzzleInGame.numPuzzle.puzzle[i][j] === 1) {
          element.classList.add("puzzle__cell_colored");
        }
      }

      //отрисовывает сохранённую игру
      if (Store.saveLocalStore.save === "true") {
        PuzzleInGame.countGuessedCells = Store.saveLocalStore.count;
        savePuzzle = Store.saveLocalStore.savePuzzle;

        if (savePuzzle[i][j] === 1) {
          element.classList.add("puzzle__cell_colored");
        }
        if (savePuzzle[i][j] === 0) {
          element.classList.add("puzzle__cell_crossed");
        }
      }
      //если запущено решение,то обработчик событий на ячейки не вешается,если есть - то вешается
      if (PuzzleInGame.numPuzzle.solution === "true") {
        boardPuzzle.append(element);
        continue;
      } else {
        element.addEventListener("click", () => {
          element.classList.remove("puzzle__cell_crossed");
          element.classList.toggle("puzzle__cell_colored");
          boardPuzzle.querySelectorAll(".puzzle__cell_colored");

          if (element.classList.contains("puzzle__cell_colored")) {
            savePuzzle[i][j] = 1;
            Sound.soundInTheGame(Sound.isSound, 1);
          } else if (element.classList.contains("puzzle__cell_crossed")) {
            savePuzzle[i][j] = "";
            Sound.soundInTheGame(Sound.isSound, 2);
          } else {
            savePuzzle[i][j] = "";
            Sound.soundInTheGame(Sound.isSound, 4);
          }

          if (
            puzzleList[num].puzzle[i][j] === 1 &&
            element.classList.contains("puzzle__cell_colored")
          ) {
            PuzzleInGame.countGuessedCells++;
          } else if (
            puzzleList[num].puzzle[i][j] === 1 &&
            !element.classList.contains("puzzle__cell_colored")
          ) {
            PuzzleInGame.countGuessedCells--;
          }
          if (
            PuzzleInGame.countGuessedCells === puzzleList[num].length &&
            boardPuzzle.querySelectorAll(".puzzle__cell_colored").length ===
              puzzleList[num].length
          ) {
            setTimeout(() => {
              Sound.soundInTheGame(Sound.isSound, 3);
            }, 100);
            puzzleList[num].lastTime = Time.currentTime;
            let ort = { ...puzzleList[num] };
            Store.resultsWinner.push(ort);
            Store.setLocalStoreResult(Store.resultsWinner);
            setTimeout(() => {
              modalFunction();
            }, 1000);
            clearInterval(Time.stopTime);
          }
        });

        element.oncontextmenu = function () {
          if (
            puzzleList[num].puzzle[i][j] === 1 &&
            element.classList.contains("puzzle__cell_colored")
          ) {
            PuzzleInGame.countGuessedCells--;
          }

          element.classList.remove("puzzle__cell_colored");
          element.classList.toggle("puzzle__cell_crossed");

          if (element.classList.contains("puzzle__cell_crossed")) {
            savePuzzle[i][j] = 0;
            Sound.soundInTheGame(Sound.isSound, 2);
          } else if (element.classList.contains("puzzle__cell_colored")) {
            Sound.soundInTheGame(Sound.isSound, 1);
            savePuzzle[i][j] = 1;
          } else {
            savePuzzle[i][j] = "";
            Sound.soundInTheGame(Sound.isSound, 4);
          }

          if (
            PuzzleInGame.countGuessedCells === puzzleList[num].length &&
            boardPuzzle.querySelectorAll(".puzzle__cell_colored").length ===
              puzzleList[num].length
          ) {
            Sound.soundInTheGame(Sound.isSound, 3);
            puzzleList[num].lastTime = Time.currentTime;
            let ort = { ...puzzleList[num] };
            Store.resultsWinner.push(ort);
            Store.setLocalStoreResult(Store.resultsWinner);
            setTimeout(() => {
              modalFunction();
            }, 1000);
            clearInterval(Time.stopTime);
          }
          return false;
        };
      }

      boardPuzzle.append(element);
      delete PuzzleInGame.numPuzzle.savePuzzle;
    }
  }

  board.append(boardHeader, boardTop, boardLeft, boardPuzzle);
  return board;
}

export { boardElement };
