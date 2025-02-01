import make from "../utils/make.js";
import { Time } from "./time.js";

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
          <td class="noBorder">${Time.formatTime(item.lastTime)}</td>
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
  document.body.append(modalWindow);
};

export { modalResults };
