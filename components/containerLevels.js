import make from "../utils/make.js";
import { Puzzle } from "./listPuzzle.js";
import { headerButtons } from "./headerButtons.js";

function containerLevels() {
  const containerLevels = make("div", ["container-drop"]);
  const buttonLevel = make("button", ["button", "button-drop"]);
  buttonLevel.innerHTML = "Levels";
  buttonLevel.addEventListener("click", () => {
    list.classList.toggle("visible");
  });
  const list = make("ul", "list-left");
  list.innerHTML = `
  <li class="list__item">
      <img class="list__img" src="./assets/1-star.png" alt="img">    
      <p>5x5</p>          
    </li>
    <li class="list__item">
    <img class="list__img" src="./assets/2-star.png" alt="img">    
    <p>10x10</p>          
    </li>
    <li class="list__item">
    <img class="list__img" src="./assets/3-star.png" alt="img">    
    <p>15x15</p>          
    </li>`;

  const listItems = [...list.children];
  for (let i = 0; i < listItems.length; i++) {
    listItems[i].addEventListener("click", () => {
      list.classList.toggle("visible");
      const listPuzzles = document.querySelector(".list");
      const containerLevels = document.querySelector(".container-drop");
      listPuzzles.remove();
      containerLevels.after(Puzzle.listPuzzle(i));
    });
  }
  containerLevels.append(buttonLevel, list);
  return containerLevels;
}

export { containerLevels };
