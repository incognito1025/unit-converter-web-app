//script.js
function convert() {
  const value = document.getElementById("valueInput").value;
  const conversionType = document.getElementById("conversionType").value;
  const resultDiv = document.querySelector(".result");

  // Validation
  if (value === "" || isNaN(value)) {
    resultDiv.innerHTML = '<p class="error">Please enter a valid number</p>';
    return;
  }

  const num = parseFloat(value);
  let result;
  let unit;

  // Conversion logic
  if (conversionType === "km-to-mi") {
    result = num * 0.621371;
    unit = "miles";
  } else {
    result = num / 0.621371;
    unit = "kilometers";
  }

  resultDiv.innerHTML = `<p class="result-text">${result.toFixed(
    2
  )} ${unit}</p>`;
}
