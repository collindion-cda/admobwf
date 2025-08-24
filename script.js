document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("ecpm-form");
  const resultsContainer = document.getElementById("results-container");

  form.addEventListener("submit", (event) => {
    event.preventDefault(); // Prevent the form from reloading the page
    resultsContainer.innerHTML = ""; // Clear previous results

    const multipliers = [1.25, 1.5, 1.75, 2, 2.5];

    // Process up to 3 countries
    for (let i = 1; i <= 3; i++) {
      const countryName = document.getElementById(`country${i}-name`).value;
      const ecpmValue = parseFloat(
        document.getElementById(`country${i}-ecpm`).value
      );

      // Only calculate if both name and a valid eCPM are entered
      if (countryName && !isNaN(ecpmValue) && ecpmValue >= 0) {
        const calculatedValues = multipliers
          .map((m) => {
            const result = ecpmValue * m;
            // Format to 2 decimal places if it's not a whole number
            return Number.isInteger(result) ? result : result.toFixed(2);
          })
          .join(", ");

        const resultElement = document.createElement("div");
        resultElement.className = "result-item";
        resultElement.textContent = `Country ${i} - ${countryName} - ${calculatedValues}`;
        resultsContainer.appendChild(resultElement);
      }
    }
  });
});
