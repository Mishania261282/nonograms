function theme() {
  const theme = document.querySelector(".button-theme");
  const cells = document.body.querySelectorAll(".puzzle__cell");
  if (theme.classList.contains("button-theme_night")) {
    cells.forEach((cell) => {
      cell.classList.add("night-theme");
    });
  } else {
    cells.forEach((cell) => {
      cell.classList.remove("night-theme");
    });
  }
}

export { theme };
