const audio = new Audio();
class Sound {
  static audio = audio;
  static isSound = true;

  static soundInTheGame = (isSound, i) => {
    console.log(Sound.audio);
    if (isSound) {
      Sound.audio.src = `./assets/${i}.mp3`;
      audio.play();
    }
  };
}

export { Sound };
