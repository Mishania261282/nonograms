import { puzzleList } from "./puzzles.js";
import make from "./utils/make.js";
import { containerLevels } from "./components/containerLevels.js";
import { headerButtons } from "./components/headerButtons.js";
import { Puzzle } from "./components/listPuzzle.js";
import { getLocalStoreResult } from "./functions/localStore.js";
import { Time } from "./functions/time.js";
import { Sound } from "./functions/sound.js";

const body = document.body;
const container = make("div", "container");
let resultsWinner;
let saveLocalStore = { save: "false" };
if (getLocalStoreResult() === null) {
  resultsWinner = [];
} else {
  resultsWinner = getLocalStoreResult();
}

const headerContainer = make("div", "container__header");

headerContainer.append(
  containerLevels(),
  Puzzle.listPuzzle(0),
  headerButtons()
);
container.append(headerContainer);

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
      if (Puzzle.numPuzzle.solution === "true") {
        if (Puzzle.numPuzzle.puzzle[i][j] === 1) {
          element.classList.add("puzzle__cell_colored");
        }
      }

      //отрисовывает сохранённую игру
      if (saveLocalStore.save === "true") {
        Puzzle.countGuessedCells = saveLocalStore.count;
        savePuzzle = saveLocalStore.savePuzzle;

        if (savePuzzle[i][j] === 1) {
          element.classList.add("puzzle__cell_colored");
        }
        if (savePuzzle[i][j] === 0) {
          element.classList.add("puzzle__cell_crossed");
        }
      }
      //если запущено решение,то обработчик событий на ячейки не вешается,если есть - то вешается
      if (Puzzle.numPuzzle.solution === "true") {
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
            Puzzle.countGuessedCells++;
          } else if (
            puzzleList[num].puzzle[i][j] === 1 &&
            !element.classList.contains("puzzle__cell_colored")
          ) {
            Puzzle.countGuessedCells--;
          }
          if (
            Puzzle.countGuessedCells === puzzleList[num].length &&
            boardPuzzle.querySelectorAll(".puzzle__cell_colored").length ===
              puzzleList[num].length
          ) {
            Sound.soundInTheGame(Sound.isSound, 3);
            puzzleList[num].lastTime = Time.currentTime;
            let ort = { ...puzzleList[num] };
            resultsWinner.push(ort);
            setLocalStoreResult(resultsWinner);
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
            Puzzle.countGuessedCells--;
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
            Puzzle.countGuessedCells === puzzleList[num].length &&
            boardPuzzle.querySelectorAll(".puzzle__cell_colored").length ===
              puzzleList[num].length
          ) {
            Sound.soundInTheGame(Sound.isSound, 3);
            puzzleList[num].lastTime = Time.currentTime;
            let ort = { ...puzzleList[num] };
            resultsWinner.push(ort);
            setLocalStoreResult(resultsWinner);
            setTimeout(() => {
              modalFunction();
            }, 1000);
            clearInterval(Time.stopTime);
          }
          return false;
        };
      }

      boardPuzzle.append(element);
      delete Puzzle.numPuzzle.savePuzzle;
    }
  }

  board.append(boardHeader, boardTop, boardLeft, boardPuzzle);
  return board;
}

function footerElement(num, time = 0) {
  const footer = make("div", "container__footer");
  footer.innerHTML = `
  <button class="button button-restart">
    Reset
  </button>
  <button class="button button-random">
    Random
  </button>
  <button class="button button-load">
  Load
  </button>
  <button class="button button-save">
    Save
  </button>
  <button class="button button-solution">
    Solution
  </button>
  <div class="timer">
    ${Time.formatTime(time)}
  </div>`;
  const restart = footer.querySelector(".button-restart");
  const solution = footer.querySelector(".button-solution");
  const random = footer.querySelector(".button-random");
  const save = footer.querySelector(".button-save");
  const load = footer.querySelector(".button-load");

  restart.addEventListener("click", () => {
    Puzzle.countGuessedCells = 0;
    for (let i = 0; i < Puzzle.savePuzzle.length; i++) {
      for (let j = 0; j < Puzzle.savePuzzle[0].length; j++) {
        Puzzle.savePuzzle[i][j] = "";
      }
    }
    num = Puzzle.numPuzzle.id;
    startGame(num, Puzzle.savePuzzle, 0, Time.stopTime);
    Time.progressTime(0);
  });

  solution.addEventListener("click", () => {
    let cleanBlank = [...Puzzle.savePuzzle];
    for (let i = 0; i < Puzzle.savePuzzle.length; i++) {
      for (let j = 0; j < Puzzle.savePuzzle[0].length; j++) {
        cleanBlank[i][j] = "";
      }
    }
    num = Puzzle.numPuzzle.id;
    Puzzle.numPuzzle.solution = "true";
    startGame(num, cleanBlank, 0, Time.stopTime);
    Puzzle.numPuzzle.solution = "false";
  });

  random.addEventListener("click", () => {
    Puzzle.countGuessedCells = 0;
    num = Math.floor(Math.random() * 15);
    Puzzle.numPuzzle = puzzleList[num];
    if (num <= 4) {
      Puzzle.savePuzzle = [
        ["", "", "", "", ""],
        ["", "", "", "", ""],
        ["", "", "", "", ""],
        ["", "", "", "", ""],
        ["", "", "", "", ""],
      ];
    } else if (num <= 9) {
      Puzzle.savePuzzle = [
        ["", "", "", "", "", "", "", "", "", ""],
        ["", "", "", "", "", "", "", "", "", ""],
        ["", "", "", "", "", "", "", "", "", ""],
        ["", "", "", "", "", "", "", "", "", ""],
        ["", "", "", "", "", "", "", "", "", ""],
        ["", "", "", "", "", "", "", "", "", ""],
        ["", "", "", "", "", "", "", "", "", ""],
        ["", "", "", "", "", "", "", "", "", ""],
        ["", "", "", "", "", "", "", "", "", ""],
        ["", "", "", "", "", "", "", "", "", ""],
      ];
    } else if (num <= 14) {
      Puzzle.savePuzzle = [
        ["", "", "", "", "", "", "", "", "", "", "", "", "", "", ""],
        ["", "", "", "", "", "", "", "", "", "", "", "", "", "", ""],
        ["", "", "", "", "", "", "", "", "", "", "", "", "", "", ""],
        ["", "", "", "", "", "", "", "", "", "", "", "", "", "", ""],
        ["", "", "", "", "", "", "", "", "", "", "", "", "", "", ""],
        ["", "", "", "", "", "", "", "", "", "", "", "", "", "", ""],
        ["", "", "", "", "", "", "", "", "", "", "", "", "", "", ""],
        ["", "", "", "", "", "", "", "", "", "", "", "", "", "", ""],
        ["", "", "", "", "", "", "", "", "", "", "", "", "", "", ""],
        ["", "", "", "", "", "", "", "", "", "", "", "", "", "", ""],
        ["", "", "", "", "", "", "", "", "", "", "", "", "", "", ""],
        ["", "", "", "", "", "", "", "", "", "", "", "", "", "", ""],
        ["", "", "", "", "", "", "", "", "", "", "", "", "", "", ""],
        ["", "", "", "", "", "", "", "", "", "", "", "", "", "", ""],
        ["", "", "", "", "", "", "", "", "", "", "", "", "", "", ""],
      ];
    }
    startGame(num, Puzzle.savePuzzle, 0, Time.stopTime);
    Time.progressTime(0);
  });

  save.addEventListener("click", () => {
    saveLocalStore.savePuzzle = Puzzle.savePuzzle;
    saveLocalStore.count = Puzzle.countGuessedCells;
    saveLocalStore.currentTime = Time.currentTime;
    saveLocalStore.id = Puzzle.numPuzzle.id;
    setLocalStore(saveLocalStore);
  });

  load.addEventListener("click", () => {
    if (getLocalStore() === null) {
      return;
    }

    saveLocalStore = getLocalStore();
    saveLocalStore.save = "true";
    Puzzle.countGuessedCells = saveLocalStore.count;
    Puzzle.savePuzzle = saveLocalStore.savePuzzle;
    startGame(
      saveLocalStore.id,
      Puzzle.savePuzzle,
      saveLocalStore.currentTime,
      Time.stopTime
    );
    Time.progressTime(saveLocalStore.currentTime);
    saveLocalStore.save = "false";
  });

  return footer;
}

const modalFunction = function () {
  const modalWindow = make("div", "modal");
  modalWindow.classList.add("modal_show");
  const modalImg = make("img", "modal__img");
  modalImg.src = "./assets/luck.jpg";
  const modalTitle = make("h3", "modal__title");
  modalTitle.innerText = "Congrats!";
  const modalText = make("p", "modal__text");
  modalTitle.innerText = `Отлично! Вы решили нонограмму за ${Time.resultTime} секунд!`;
  const modalButton = make("button", "modal__button");
  modalButton.innerText = "Play again";
  const modalContent = make("div", "modal__content");
  modalContent.append(modalImg, modalTitle, modalText, modalButton);
  modalWindow.append(modalContent);
  modalButton.addEventListener("click", () => {
    Puzzle.savePuzzle = [
      ["", "", "", "", ""],
      ["", "", "", "", ""],
      ["", "", "", "", ""],
      ["", "", "", "", ""],
      ["", "", "", "", ""],
    ];
    modalWindow.remove();
    modalWindow.classList.remove("modal_show");
    Puzzle.countGuessedCells = 0;
    delete Puzzle.numPuzzle.savePuzzle;
    startGame(0, Puzzle.savePuzzle, 0, Time.stopTime);
    Time.progressTime(0);
  });
  body.append(modalWindow);
};

/*Функция сохраняет в локал сто незаконченную игру*/

function setLocalStore(data) {
  localStorage.setItem("game-save", JSON.stringify(data));
}

/**Получаем содержимое Локал Сторэдж в виде массива объектов */
function getLocalStore() {
  return JSON.parse(localStorage.getItem("game-save"));
}
/*Функция сохраняет в локал сто результат игры под ключом results*/

function setLocalStoreResult(data) {
  localStorage.setItem("results-Winners", JSON.stringify(data));
}

console.log(Time.stopTime);

function startGame(num, savePuzzle, time, stopTime) {
  container.innerHTML = "";
  container.append(
    headerContainer,
    boardElement(num, savePuzzle),
    footerElement(num, time)
  );
  body.append(container);
  clearInterval(stopTime);
}

startGame(0, Puzzle.savePuzzle, 0);

Time.progressTime(0);
export { startGame };
