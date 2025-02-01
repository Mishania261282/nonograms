/**Получаем содержимое Локал Сторэдж в виде массива объектов */
function getLocalStore() {
  return JSON.parse(localStorage.getItem("game-save"));
}

/**Получаем содержимое Локал Сторэдж в виде массива объектов */
function getLocalStoreResult() {
  return JSON.parse(localStorage.getItem("results-Winners"));
}

export { getLocalStore, getLocalStoreResult };
