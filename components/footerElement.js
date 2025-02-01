import make from "../utils/make.js";
import { Time } from "../functions/time.js";
import { Puzzle } from "./listPuzzle.js";
import { puzzleList } from "../puzzles.js";
import { startGame } from "../index.js";
import { Store } from "../functions/localStore.js";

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
    theme();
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
    theme();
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
    theme();
    Time.progressTime(0);
  });

  save.addEventListener("click", () => {
    Store.saveLocalStore.savePuzzle = Puzzle.savePuzzle;
    Store.saveLocalStore.count = Puzzle.countGuessedCells;
    Store.saveLocalStore.currentTime = Time.currentTime;
    Store.saveLocalStore.id = Puzzle.numPuzzle.id;
    Store.setLocalStore(Store.saveLocalStore);
  });

  load.addEventListener("click", () => {
    if (Store.getLocalStore() === null) {
      return;
    }

    Store.saveLocalStore = Store.getLocalStore();
    Store.saveLocalStore.save = "true";
    Puzzle.countGuessedCells = Store.saveLocalStore.count;
    Puzzle.savePuzzle = Store.saveLocalStore.savePuzzle;
    startGame(
      Store.saveLocalStore.id,
      Puzzle.savePuzzle,
      Store.saveLocalStore.currentTime,
      Time.stopTime
    );
    theme();
    Time.progressTime(Store.saveLocalStore.currentTime);
    Store.saveLocalStore.save = "false";
  });

  return footer;
}

function theme() {
  const theme = document.querySelector(".button-theme");
  const cells = document.body.querySelectorAll(".puzzle__cell");
  if (theme.classList.contains("button-theme_night")) {
    cells.forEach((cell) => {
      cell.classList.add("night-theme");
    });
  } else {
    cells.forEach((cell) => {
      cell.classList.remove("night-theme");
    });
  }
}

export { footerElement };
