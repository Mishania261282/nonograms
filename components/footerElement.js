import make from "../utils/make.js";
import { Time } from "../functions/time.js";
import { PuzzleInGame } from "./puzzleInGame.js";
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
    Continue <br> last game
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
    PuzzleInGame.countGuessedCells = 0;
    for (let i = 0; i < PuzzleInGame.savePuzzle.length; i++) {
      for (let j = 0; j < PuzzleInGame.savePuzzle[0].length; j++) {
        PuzzleInGame.savePuzzle[i][j] = "";
      }
    }
    num = PuzzleInGame.numPuzzle.id;
    startGame(num, PuzzleInGame.savePuzzle, 0, Time.stopTime);

    Time.progressTime(0);
  });

  solution.addEventListener("click", () => {
    let cleanBlank = [...PuzzleInGame.savePuzzle];
    for (let i = 0; i < PuzzleInGame.savePuzzle.length; i++) {
      for (let j = 0; j < PuzzleInGame.savePuzzle[0].length; j++) {
        cleanBlank[i][j] = "";
      }
    }
    num = PuzzleInGame.numPuzzle.id;
    PuzzleInGame.numPuzzle.solution = "true";
    startGame(num, cleanBlank, 0, Time.stopTime);

    PuzzleInGame.numPuzzle.solution = "false";
  });

  random.addEventListener("click", () => {
    PuzzleInGame.countGuessedCells = 0;
    num = Math.floor(Math.random() * 15);
    PuzzleInGame.numPuzzle = puzzleList[num];
    if (num <= 4) {
      PuzzleInGame.savePuzzle = [
        ["", "", "", "", ""],
        ["", "", "", "", ""],
        ["", "", "", "", ""],
        ["", "", "", "", ""],
        ["", "", "", "", ""],
      ];
    } else if (num <= 9) {
      PuzzleInGame.savePuzzle = [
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
      PuzzleInGame.savePuzzle = [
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
    startGame(num, PuzzleInGame.savePuzzle, 0, Time.stopTime);

    Time.progressTime(0);
  });

  save.addEventListener("click", () => {
    Store.saveLocalStore.savePuzzle = PuzzleInGame.savePuzzle;
    Store.saveLocalStore.count = PuzzleInGame.countGuessedCells;
    Store.saveLocalStore.currentTime = Time.currentTime;
    Store.saveLocalStore.id = PuzzleInGame.numPuzzle.id;
    // решил баг с загрузкой решения после загрузки сохранённой игры добавил ещё одно поле
    Store.saveLocalStore.solution = PuzzleInGame.numPuzzle.puzzle;
    Store.setLocalStore(Store.saveLocalStore);
    console.log(Store.saveLocalStore);
  });

  load.addEventListener("click", () => {
    if (Store.getLocalStore() === null) {
      return;
    }

    Store.saveLocalStore = Store.getLocalStore();
    Store.saveLocalStore.save = "true";
    PuzzleInGame.countGuessedCells = Store.saveLocalStore.count;
    PuzzleInGame.savePuzzle = Store.saveLocalStore.savePuzzle;
    // решил баг с загрузкой решения после загрузки сохранённой игры
    PuzzleInGame.numPuzzle.puzzle = Store.saveLocalStore.solution;
    // делаем действующим пазлом тот пазл который загрузили, теперь при рестарте будет отображаться
    // именно он чистым бланком, а не тот пазл, который мы выбирали в списке интерфейса игры вверху
    // из предложенных пяти пазлов согласно уровню сложности
    PuzzleInGame.numPuzzle.id = Store.saveLocalStore.id;
    startGame(
      Store.saveLocalStore.id,
      PuzzleInGame.savePuzzle,
      Store.saveLocalStore.currentTime,
      Time.stopTime
    );

    Time.progressTime(Store.saveLocalStore.currentTime);
    Store.saveLocalStore.save = "false";
  });

  return footer;
}

export { footerElement };
