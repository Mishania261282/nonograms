import make from "./utils/make.js";
import { containerLevels } from "./components/containerLevels.js";
import { headerButtons } from "./components/headerButtons.js";
import { boardElement } from "./components/boardElement.js";
import { PuzzleInGame } from "./components/puzzleInGame.js";
import { Store } from "./functions/localStore.js";
import { Time } from "./functions/time.js";
import { footerElement } from "./components/footerElement.js";
import { theme } from "./functions/theme.js";

const body = document.body;
const container = make("div", "container");

if (Store.getLocalStoreResult() === null) {
  Store.resultsWinner = [];
} else {
  Store.resultsWinner = Store.getLocalStoreResult();
}

const headerContainer = make("div", "container__header");

headerContainer.append(
  containerLevels(),
  PuzzleInGame.listPuzzle(0),
  headerButtons()
);
container.append(headerContainer);

function startGame(num, savePuzzle, time, stopTime) {
  container.innerHTML = "";
  container.append(
    headerContainer,
    boardElement(num, savePuzzle),
    footerElement(num, time)
  );
  body.append(container);
  clearInterval(stopTime);
  theme();
}

startGame(0, PuzzleInGame.savePuzzle, 0);

Time.progressTime(0);
export { startGame };
