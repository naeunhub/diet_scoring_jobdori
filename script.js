// 점수 가중치
const WEIGHT_FACTOR = 0.4;
const FAT_FACTOR = 0.6;

const form = document.getElementById("score-form");
const resultBox = document.getElementById("result");
const resultNameEl = document.getElementById("result-name");
const scoreValueEl = document.getElementById("score-value");
const weightLossEl = document.getElementById("weight-loss");
const fatLossEl = document.getElementById("fat-loss");
const formulaEl = document.getElementById("formula");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const baseWeight = parseFloat(document.getElementById("base-weight").value);
  const baseFat = parseFloat(document.getElementById("base-fat").value);
  const currentWeight = parseFloat(document.getElementById("weight").value);
  const currentFat = parseFloat(document.getElementById("fat").value);

  if (!name) {
    alert("이름을 입력하세요.");
    return;
  }

  if (
    Number.isNaN(baseWeight) ||
    Number.isNaN(baseFat) ||
    Number.isNaN(currentWeight) ||
    Number.isNaN(currentFat)
  ) {
    alert("체중과 체지방률을 올바르게 입력하세요.");
    return;
  }

  const weightLoss = baseWeight - currentWeight; // kg 감소량
  const fatLoss = baseFat - currentFat; // % 감소량
  const score = (weightLoss * WEIGHT_FACTOR + fatLoss * FAT_FACTOR) * 100;

  resultNameEl.textContent = `${name} 님`;
  scoreValueEl.textContent = score.toFixed(1);
  weightLossEl.textContent = `${weightLoss.toFixed(2)} kg`;
  fatLossEl.textContent = `${fatLoss.toFixed(1)} %`;
  formulaEl.textContent =
    `(${weightLoss.toFixed(2)} × ${WEIGHT_FACTOR} + ` +
    `${fatLoss.toFixed(1)} × ${FAT_FACTOR}) × 100`;

  resultBox.classList.remove("hidden");
});
