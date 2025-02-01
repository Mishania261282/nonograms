import make from "../utils/make.js";
import { modalResults } from "../functions/modalResults.js";
import { Store } from "../functions/localStore.js";
import { Sound } from "../functions/sound.js";

function headerButtons(params) {
  const headerButtons = make("div", "header-buttons");
  const theme = make("button", ["button", "button-theme"]);
  const mute = make("button", ["button", "button-mute"]);
  const results = make("button", ["button", "button-result"]);
  headerButtons.append(results, theme, mute);
  results.innerHTML = "Results";
  results.addEventListener("click", () => {
    modalResults(Store.getLocalStoreResult());
  });
  mute.addEventListener("click", () => {
    Sound.isSound = !Sound.isSound;
    mute.classList.toggle("off");
  });

  theme.addEventListener("click", () => {
    document.body.classList.toggle("night-theme");
    theme.classList.toggle("button-theme_night");
    const container = document.querySelector(".container");
    container.classList.toggle("night-theme");
    const cells = document.body.querySelectorAll(".puzzle__cell");
    cells.forEach((cell) => {
      cell.classList.toggle("night-theme");
    });
  });
  return headerButtons;
}

export { headerButtons };
