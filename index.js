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