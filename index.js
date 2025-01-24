import { puzzleList } from "./puzzles.js";
const make = (tagName, classNames, attributes) => {
  const element = document.createElement(tagName);

  if (typeof classNames === "string") {
    element.classList.add(classNames);
  } else {
    element.classList.add(...classNames);
  }

  for (let attributeName in attributes) {
    element[attributeName] = attributes[attributeName];
  }

  return element;
};

const body = document.body;
const container = make("div", "container");
let numPuzzle = puzzleList[0];
let count = 0;
let stopTime = 0;
let resultTime = "00:00";
let currentTime = 0;
let resultsWinner;
let isSound = true;
let saveLocalStore = { save: "false" };
if (getLocalStoreResult() === null) {
  resultsWinner = [];
} else {
  resultsWinner = getLocalStoreResult();
}

let savePuzzle = [
  ["", "", "", "", ""],
  ["", "", "", "", ""],
  ["", "", "", "", ""],
  ["", "", "", "", ""],
  ["", "", "", "", ""],
];

const headerContainer = make("div", "container__header");
const containerLevels = make("div", ["container-drop"]);
const list = make("ul", "list-left");
const buttonLevel = make("button", ["button", "button-drop"]);
buttonLevel.innerHTML = "Levels";
buttonLevel.addEventListener("click", () => {
  list.classList.toggle("visible");
});
containerLevels.append(buttonLevel, listLeft());
const headerButtons = make("div", "header-buttons");
const theme = make("button", ["button", "button-theme"]);
const mute = make("button", ["button", "button-mute"]);
const results = make("button", ["button", "button-result"]);
headerButtons.append(results, theme, mute);

headerContainer.append(containerLevels, listTop(0), headerButtons);
container.append(headerContainer);

function listLeft() {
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
      headerContainer.innerHTML = "";
      headerContainer.append(containerLevels, listTop(i), headerButtons);
    });
  }
  return list;
}

function listTop(item) {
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
      numPuzzle = puzzleList[5 * item + i];
      if (item === 0) {
        savePuzzle = [];
        for (let i = 0; i < (item + 1) * 5; i++) {
          savePuzzle[i] = new Array((item + 1) * 5);
          for (let j = 0; j < (item + 1) * 5; j++) {
            savePuzzle[i][j] = "";
          }
        }
      }
      if (item === 1) {
        savePuzzle = [];
        for (let i = 0; i < (item + 1) * 5; i++) {
          savePuzzle[i] = new Array((item + 1) * 5);
          for (let j = 0; j < (item + 1) * 5; j++) {
            savePuzzle[i][j] = "";
          }
        }
      }
      if (item === 2) {
        savePuzzle = [];
        for (let i = 0; i < (item + 1) * 5; i++) {
          savePuzzle[i] = new Array((item + 1) * 5);
          for (let j = 0; j < (item + 1) * 5; j++) {
            savePuzzle[i][j] = "";
          }
        }
      }

      clearInterval(stopTime);
      count = 0;
      newGame(5 * item + i, savePuzzle);
      progressTime(0);
    });
  }
  return list;
}

