class Store {
  static saveLocalStore = { save: "false" };
  static resultsWinner = [];

  /**Получаем содержимое Локал Сторэдж в виде массива объектов */
  static getLocalStore() {
    return JSON.parse(localStorage.getItem("game-save"));
  }

  /**Получаем содержимое Локал Сторэдж в виде массива объектов */
  static getLocalStoreResult() {
    return JSON.parse(localStorage.getItem("results-Winners"));
  }

  /*Функция сохраняет в локал сто незаконченную игру*/

  static setLocalStore(data) {
    localStorage.setItem("game-save", JSON.stringify(data));
  }

  /*Функция сохраняет в локал сто результат игры под ключом results*/

  static setLocalStoreResult(data) {
    localStorage.setItem("results-Winners", JSON.stringify(data));
  }
}

export { Store };
