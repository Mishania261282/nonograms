import make from "../utils/make.js";
import { startGame } from "../index.js";
import { Time } from "../functions/time.js";
import { puzzleList } from "../puzzles.js";

class PuzzleInGame {
    static savePuzzle = [
        ["", "", "", "", ""],
        ["", "", "", "", ""],
        ["", "", "", "", ""],
        ["", "", "", "", ""],
        ["", "", "", "", ""],
      ];
    static numPuzzle = puzzleList[0];
    static countGuessedCells = 0;
    static listPuzzle(item) {
      const list = make("ul", "list");
      list.innerHTML = `
        <li class="list__item">
          <img class="list__img" src="./assets/non.png" alt="img">
          <h3>${puzzleList[item * 5].name}</h3>
          <p>${(item + 1) * 5}x${(item + 1) * 5}</p>          
        </li>
        <li class="list__item">
          <img class="list__img" src="./assets/non.png" alt="img">
          <h3>${puzzleList[item * 5 + 1].name}</h3>
          <p>${(item + 1) * 5}x${(item + 1) * 5}</p>          
        </li>
        <li class="list__item">
          <img class="list__img" src="./assets/non.png" alt="img">
          <h3>${puzzleList[item * 5 + 2].name}</h3>
          <p>${(item + 1) * 5}x${(item + 1) * 5}</p>          
        </li>
        <li class="list__item">
          <img class="list__img" src="./assets/non.png" alt="img">
          <h3>${puzzleList[item * 5 + 3].name}</h3>
          <p>${(item + 1) * 5}x${(item + 1) * 5}</p>         
        </li>
        <li class="list__item">
          <img class="list__img" src="./assets/non.png" alt="img">
          <h3>${puzzleList[item * 5 + 4].name}</h3>
          <p>${(item + 1) * 5}x${(item + 1) * 5}</p>          
        </li>`;
      const listItems = [...list.children];
      for (let i = 0; i < listItems.length; i++) {
        listItems[i].addEventListener("click", () => {
          PuzzleInGame.numPuzzle = puzzleList[5 * item + i];
          if (item === 0) {
            PuzzleInGame.savePuzzle = [];
            for (let i = 0; i < (item + 1) * 5; i++) {
              PuzzleInGame.savePuzzle[i] = new Array((item + 1) * 5);
              for (let j = 0; j < (item + 1) * 5; j++) {
                PuzzleInGame.savePuzzle[i][j] = "";
              }
            }
          }
          if (item === 1) {
            PuzzleInGame.savePuzzle = [];
            for (let i = 0; i < (item + 1) * 5; i++) {
              PuzzleInGame.savePuzzle[i] = new Array((item + 1) * 5);
              for (let j = 0; j < (item + 1) * 5; j++) {
                PuzzleInGame.savePuzzle[i][j] = "";
              }
            }
          }
          if (item === 2) {
            PuzzleInGame.savePuzzle = [];
            for (let i = 0; i < (item + 1) * 5; i++) {
              PuzzleInGame.savePuzzle[i] = new Array((item + 1) * 5);
              for (let j = 0; j < (item + 1) * 5; j++) {
                PuzzleInGame.savePuzzle[i][j] = "";
              }
            }
          }
    
          PuzzleInGame.countGuessedCells = 0;
          startGame(5 * item + i, PuzzleInGame.savePuzzle, 0, Time.stopTime);
          Time.progressTime(0);
        });
      }
      return list;
    }
    
}

export { PuzzleInGame };
