const billInput = document.getElementById('bill');
const peopleInput = document.getElementById('people');
const tipButtons = document.querySelectorAll('.tip-btn');
const customTip = document.getElementById('customTip');
const tipAmount = document.getElementById('tipAmount');
const total = document.getElementById('total');
const resetBtn = document.getElementById('reset');
const errorText = document.getElementById('error');

let billValue = 0.0;
let tipValue = 0.15;
let peopleValue = 1;

billInput.addEventListener('input', () => {
  billValue = parseFloat(billInput.value) || 0;
  calculateTip();
});

peopleInput.addEventListener('input', () => {
  peopleValue = parseInt(peopleInput.value) || 0;

  if (peopleValue === 0) {
    errorText.style.display = 'block';
    peopleInput.style.outline = '2px solid red';
  } else {
    errorText.style.display = 'none';
    peopleInput.style.outline = 'none';
  }

  calculateTip();
});

tipButtons.forEach(btn => {
  btn.addEventListener('click', (e) => {
    tipButtons.forEach(b => b.classList.remove('active'));
    e.target.classList.add('active');
    tipValue = parseFloat(e.target.dataset.tip) / 100;
    customTip.value = '';
    calculateTip();
  });
});

customTip.addEventListener('input', () => {
  tipValue = parseFloat(customTip.value) / 100 || 0;
  tipButtons.forEach(b => b.classList.remove('active'));
  calculateTip();
});

resetBtn.addEventListener('click', () => {
  billInput.value = '';
  peopleInput.value = '';
  customTip.value = '';
  tipAmount.textContent = '$0.00';
  total.textContent = '$0.00';
  tipButtons.forEach(b => b.classList.remove('active'));
  tipButtons[2].classList.add('active');
  billValue = 0.0;
  tipValue = 0.15;
  peopleValue = 1;
});

function calculateTip() {
  if (peopleValue >= 1) {
    const tip = (billValue * tipValue) / peopleValue;
    const totalAmount = (billValue * (1 + tipValue)) / peopleValue;
    tipAmount.textContent = `$${tip.toFixed(2)}`;
    total.textContent = `$${totalAmount.toFixed(2)}`;
  }
}
