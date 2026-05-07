function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215)
    .toString(16)
    .padStart(6, 0)}`;
}

function createBoxes(amount) {
  const boxes = [];
  for (let i = 0; i < amount; i += 1) {
    const box = document.createElement('div');
    const size = 30 + i * 10;
    box.style.width = `${size}px`;
    box.style.height = `${size}px`;
    box.style.backgroundColor = getRandomHexColor();
    boxes.push(box);
  }
  return boxes;
}

function destroyBoxes() {
  boxesContainer.innerHTML = '';
}

const createBtn = document.querySelector('[data-create]');
const destroyBtn = document.querySelector('[data-destroy]');
const boxesContainer = document.querySelector('#boxes');
const amountInput = document.querySelector('#controls input');

createBtn.addEventListener('click', () => {
  if (
    !amountInput.value ||
    parseInt(amountInput.value, 10) < 1 ||
    parseInt(amountInput.value, 10) > 100
  ) {
    return;
  }
  destroyBoxes();
  const amount = parseInt(amountInput.value, 10);
  const boxes = createBoxes(amount);
  boxesContainer.append(...boxes);
  amountInput.value = '';
});

destroyBtn.addEventListener('click', () => {
  destroyBoxes();
});
