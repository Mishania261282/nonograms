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
results.innerHTML = "Results";
results.addEventListener("click", () => {
  modalResults(getLocalStoreResult());
});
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
      if (theme.classList.contains("button-theme_night")) {
        element.classList.add("night-theme");
      }
      //прорисовка решения
      if (numPuzzle.solution === "true") {
        if (numPuzzle.puzzle[i][j] === 1) {
          element.classList.add("puzzle__cell_colored");
        }
      }

      //отрисовывает сохранённую игру
      if (saveLocalStore.save === "true") {
        count = saveLocalStore.count;
        savePuzzle = saveLocalStore.savePuzzle;

        if (savePuzzle[i][j] === 1) {
          element.classList.add("puzzle__cell_colored");
        }
        if (savePuzzle[i][j] === 0) {
          element.classList.add("puzzle__cell_crossed");
        }
      }
      //если запущено решение,то обработчик событий на ячейки не вешается,если есть - то вешается
      if (numPuzzle.solution === "true") {
        boardPuzzle.append(element);
        continue;
      } else {
        element.addEventListener("click", () => {
          element.classList.remove("puzzle__cell_crossed");
          element.classList.toggle("puzzle__cell_colored");
          boardPuzzle.querySelectorAll(".puzzle__cell_colored");

          if (element.classList.contains("puzzle__cell_colored")) {
            savePuzzle[i][j] = 1;
            soundInTheGame(isSound, 1);
          } else if (element.classList.contains("puzzle__cell_crossed")) {
            savePuzzle[i][j] = "";
            soundInTheGame(isSound, 2);
          } else {
            savePuzzle[i][j] = "";
            soundInTheGame(isSound, 4);
          }

          if (
            puzzleList[num].puzzle[i][j] === 1 &&
            element.classList.contains("puzzle__cell_colored")
          ) {
            count++;
          } else if (
            puzzleList[num].puzzle[i][j] === 1 &&
            !element.classList.contains("puzzle__cell_colored")
          ) {
            count--;
          }
          if (
            count === puzzleList[num].length &&
            boardPuzzle.querySelectorAll(".puzzle__cell_colored").length ===
              puzzleList[num].length
          ) {
            soundInTheGame(isSound, 3);
            puzzleList[num].lastTime = currentTime;
            let ort = { ...puzzleList[num] };
            resultsWinner.push(ort);
            setLocalStoreResult(resultsWinner);
            setTimeout(() => {
              modalFunction();
            }, 1000);
            clearInterval(stopTime);
          }
        });

        element.oncontextmenu = function () {
          if (
            puzzleList[num].puzzle[i][j] === 1 &&
            element.classList.contains("puzzle__cell_colored")
          ) {
            count--;
          }

          element.classList.remove("puzzle__cell_colored");
          element.classList.toggle("puzzle__cell_crossed");

          if (element.classList.contains("puzzle__cell_crossed")) {
            savePuzzle[i][j] = 0;
            soundInTheGame(isSound, 2);
          } else if (element.classList.contains("puzzle__cell_colored")) {
            soundInTheGame(isSound, 1);
            savePuzzle[i][j] = 1;
          } else {
            savePuzzle[i][j] = "";
            soundInTheGame(isSound, 4);
          }

          if (
            count === puzzleList[num].length &&
            boardPuzzle.querySelectorAll(".puzzle__cell_colored").length ===
              puzzleList[num].length
          ) {
            soundInTheGame(isSound, 3);
            puzzleList[num].lastTime = currentTime;
            let ort = { ...puzzleList[num] };
            resultsWinner.push(ort);
            setLocalStoreResult(resultsWinner);
            setTimeout(() => {
              modalFunction();
            }, 1000);
            clearInterval(stopTime);
          }
          return false;
        };
      }

      boardPuzzle.append(element);
      delete numPuzzle.savePuzzle;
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
    ${formatTime(time)}
  </div>`;
  const restart = footer.querySelector(".button-restart");
  const solution = footer.querySelector(".button-solution");
  const random = footer.querySelector(".button-random");

  restart.addEventListener("click", () => {
    count = 0;
    clearInterval(stopTime);
    for (let i = 0; i < savePuzzle.length; i++) {
      for (let j = 0; j < savePuzzle[0].length; j++) {
        savePuzzle[i][j] = "";
      }
    }
    num = numPuzzle.id;
    newGame(num, savePuzzle, 0);
    progressTime(0);
  });

  solution.addEventListener("click", () => {
    let cleanBlank = [...savePuzzle];
    for (let i = 0; i < savePuzzle.length; i++) {
      for (let j = 0; j < savePuzzle[0].length; j++) {
        cleanBlank[i][j] = "";
      }
    }
    num = numPuzzle.id;
    numPuzzle.solution = "true";
    clearInterval(stopTime);

    newGame(num, cleanBlank, 0);
    numPuzzle.solution = "false";
  });

  random.addEventListener("click", () => {
    count = 0;
    num = Math.floor(Math.random() * 15);
    numPuzzle = puzzleList[num];
    if (num <= 4) {
      savePuzzle = [
        ["", "", "", "", ""],
        ["", "", "", "", ""],
        ["", "", "", "", ""],
        ["", "", "", "", ""],
        ["", "", "", "", ""],
      ];
    } else if (num <= 9) {
      savePuzzle = [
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
      savePuzzle = [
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
    newGame(num, savePuzzle, 0);
    clearInterval(stopTime);
    progressTime(0);
  });

  const save = footer.querySelector(".button-save");
  const load = footer.querySelector(".button-load");

  save.addEventListener("click", () => {
    saveLocalStore.savePuzzle = savePuzzle;
    saveLocalStore.count = count;
    saveLocalStore.currentTime = currentTime;
    saveLocalStore.id = numPuzzle.id;
    setLocalStore(saveLocalStore);
  });

  load.addEventListener("click", () => {
    if (getLocalStore() === null) {
      return;
    }
    clearInterval(stopTime);
    saveLocalStore = getLocalStore();
    saveLocalStore.save = "true";
    count = saveLocalStore.count;
    savePuzzle = saveLocalStore.savePuzzle;
    newGame(saveLocalStore.id, savePuzzle, saveLocalStore.currentTime);
    progressTime(saveLocalStore.currentTime);
    saveLocalStore.save = "false";
  });

  return footer;
}

const modalResults = function (data) {
  if (!data) {
    return;
  }

  data.sort((a, b) => parseFloat(a.lastTime) - parseFloat(b.lastTime));

  const modalWindow = make("div", "modal");
  modalWindow.classList.add("modal_show");
  const modalContent = make("div", "modal__content");

  modalContent.innerHTML = `
  <div class="table-responsive">
    <table class="table">
      <thead>
        <tr>
        <th scope="col">Place</th>
          <th scope="col">Puzzle</th>
          <th scope="col">Difficulty</th>
          <th scope="col">Time</th>          
        </tr>
      </thead>
      <tbody>        
      </tbody>
    </table>
  </div>`;

  data.forEach((item, i) => {
    if (i <= 4) {
      const tbody = modalContent.querySelector("tbody");
      const element = make("tr", "row");
      element.innerHTML = ` <td class="noBorder">${i + 1}</td>
        <td class="noBorder">${item.name}</td>
        <td class="noBorder">${item.level}</td>
        <td class="noBorder">${formatTime(item.lastTime)}</td>
      `;
      tbody.append(element);
    } else return;
  });

  const modalButton = make("button", "modal__button");
  modalButton.innerText = "Closed";
  modalContent.append(modalButton);
  modalWindow.append(modalContent);
  modalButton.addEventListener("click", () => {
    modalWindow.remove();
    modalWindow.classList.remove("modal_show");
  });
  body.append(modalWindow);
};

const modalFunction = function () {
  const modalWindow = make("div", "modal");
  modalWindow.classList.add("modal_show");
  const modalImg = make("img", "modal__img");
  modalImg.src = "./assets/luck.jpg";
  const modalTitle = make("h3", "modal__title");
  modalTitle.innerText = "Congrats!";
  const modalText = make("p", "modal__text");
  modalTitle.innerText = `Отлично! Вы решили нонограмму за ${resultTime} секунд!`;
  const modalButton = make("button", "modal__button");
  modalButton.innerText = "Play again";
  const modalContent = make("div", "modal__content");
  modalContent.append(modalImg, modalTitle, modalText, modalButton);
  modalWindow.append(modalContent);
  modalButton.addEventListener("click", () => {
    savePuzzle = [
      ["", "", "", "", ""],
      ["", "", "", "", ""],
      ["", "", "", "", ""],
      ["", "", "", "", ""],
      ["", "", "", "", ""],
    ];
    modalWindow.remove();
    modalWindow.classList.remove("modal_show");
    count = 0;
    delete numPuzzle.savePuzzle;
    newGame(0, savePuzzle, 0);
    clearInterval(stopTime);
    progressTime(0);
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

/**Получаем содержимое Локал Сторэдж в виде массива объектов */
function getLocalStoreResult() {
  return JSON.parse(localStorage.getItem("results-Winners"));
}

function newGame(num, savePuzzle, time) {
  container.innerHTML = "";
  container.append(
    headerContainer,
    boardElement(num, savePuzzle),
    footerElement(num, time)
  );
  body.append(container);
}

newGame(0, savePuzzle, 0);

//Функция форматирования времени
function formatTime(time) {
  let min = Math.floor(time / 60)
    .toString()
    .padStart(2, "0");
  let second = Math.trunc(time % 60)
    .toString()
    .padStart(2, "0");
  return `${min}:${second}`;
}
//Обновление прогресса времени

function progressTime(time) {
  const timer = document.querySelector(".timer");
  const puzzle = document.querySelector(".puzzle");
  puzzle.onclick = function () {
    if (puzzle.oncontextmenu === null) {
      return;
    }
    currentTime = time;
    stopTime = setInterval(() => {
      timer.innerHTML = `${formatTime(++currentTime)}`;
      resultTime = timer.innerHTML;
    }, 1000);
    puzzle.onclick = null;
  };
  puzzle.oncontextmenu = function () {
    if (puzzle.onclick === null) {
      return;
    }
    currentTime = time;
    stopTime = setInterval(() => {
      timer.innerHTML = `${formatTime(++currentTime)}`;
      resultTime = timer.innerHTML;
    }, 1000);
    puzzle.oncontextmenu = null;
  };
}

progressTime(0);

const soundInTheGame = (isSound, i) => {
  if (isSound) {
    const audio = new Audio();
    audio.src = `./assets/${i}.mp3`;
    audio.play();
  }
};

mute.addEventListener("click", () => {
  isSound = !isSound;
  mute.classList.toggle("off");
});

theme.addEventListener("click", () => {
  body.classList.toggle("night-theme");
  theme.classList.toggle("button-theme_night");
  container.classList.toggle("night-theme");
  const cells = body.querySelectorAll(".puzzle__cell");
  cells.forEach((cell) => {
    cell.classList.toggle("night-theme");
  });
});
