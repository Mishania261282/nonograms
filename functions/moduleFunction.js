import make from "../utils/make.js";
import { Time } from "./time.js";
import { PuzzleInGame } from "../components/puzzleInGame.js";
import { startGame } from "../index.js";

const modalFunction = function () {
  const modalWindow = make("div", "modal");
  modalWindow.classList.add("modal_show");
  const modalImg = make("img", "modal__img");
  modalImg.src = "./assets/luck.jpg";
  const modalTitle = make("h3", "modal__title");
  modalTitle.innerText = "Congrats!";
  const modalText = make("p", "modal__text");
  modalTitle.innerText = `Great! You solved the Nonogram for ${Time.resultTime} seconds!`;
  const modalButton = make("button", "modal__button");
  modalButton.innerText = "Play again";
  const modalContent = make("div", "modal__content");
  modalContent.append(modalImg, modalTitle, modalText, modalButton);
  modalWindow.append(modalContent);
  modalButton.addEventListener("click", () => {
    PuzzleInGame.savePuzzle = [
      ["", "", "", "", ""],
      ["", "", "", "", ""],
      ["", "", "", "", ""],
      ["", "", "", "", ""],
      ["", "", "", "", ""],
    ];
    modalWindow.remove();
    modalWindow.classList.remove("modal_show");
    PuzzleInGame.countGuessedCells = 0;
    delete PuzzleInGame.numPuzzle.savePuzzle;
    startGame(PuzzleInGame.numPuzzle.id, PuzzleInGame.savePuzzle, 0, Time.stopTime);
    Time.progressTime(0);
  });
  document.body.append(modalWindow);
};

export { modalFunction };
