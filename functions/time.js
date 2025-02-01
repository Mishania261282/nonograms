class Time{

   static currentTime = 0;
   static stopTime = 0;
   static resultTime = "00:00";
    //Функция форматирования времени
    static formatTime(time) {
      let min = Math.floor(time / 60)
        .toString()
        .padStart(2, "0");
      let second = Math.trunc(time % 60)
        .toString()
        .padStart(2, "0");
      return `${min}:${second}`;
    }
    
    //Обновление прогресса времени
    
    static progressTime(time) {
      const timer = document.querySelector(".timer");
      const puzzle = document.querySelector(".puzzle");
      puzzle.onclick = function () {
        if (puzzle.oncontextmenu === null) {
          return;
        }
        Time.currentTime = time;
        Time.stopTime = setInterval(() => {
          timer.innerHTML = `${Time.formatTime(++Time.currentTime)}`;
          Time.resultTime = timer.innerHTML;
        }, 1000);
        puzzle.onclick = null;
      };
      puzzle.oncontextmenu = function () {
        if (puzzle.onclick === null) {
          return;
        }
        Time.currentTime = time;
        Time.stopTime = setInterval(() => {
          timer.innerHTML = `${Time.formatTime(++Time.currentTime)}`;
          Time.resultTime = timer.innerHTML;
        }, 1000);
        puzzle.oncontextmenu = null;
      };
    }
}

export { Time };
