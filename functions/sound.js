class Sound {
  static isSound = true;

  static soundInTheGame = (isSound, i) => {
    if (isSound) {
      const audio = new Audio();
      audio.src = `./assets/${i}.mp3`;
      audio.play();
    }
  };
}

export { Sound };
