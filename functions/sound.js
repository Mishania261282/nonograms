const audio = new Audio();
class Sound {
  static audio = audio;
  static isSound = true;

  static soundInTheGame = (isSound, i) => {
    if (isSound) {
      Sound.audio.src = `./assets/${i}.mp3`;
      audio.play();
    }
  };
}

export { Sound };
