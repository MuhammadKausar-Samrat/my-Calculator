const buttonCalculator = document.querySelectorAll(".buttons button");
const resultCalculator = document.getElementById("result");

for (let i = 0; i < buttonCalculator.length; i++) {
  buttonCalculator[i].addEventListener("click", () => {
    const buttonValue = buttonCalculator[i].textContent;

    if (buttonValue === "C") {
      clearResult();
    } else if (buttonValue === "=") {
      calculateResult();
    } else {
      appendValue(buttonValue);
    }
  });
}

function clearResult() {
  resultCalculator.value = "";
}

function calculateResult() {
  try {
    resultCalculator.value = eval(resultCalculator.value);
  } catch {
    resultCalculator.value = "Error";
  }
}

function appendValue(buttonValue) {
  resultCalculator.value += buttonValue;
}