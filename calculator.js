(function () {
  function calculate(first, second, operation) {
    const a = Number(first);
    const b = Number(second);

    if (!Number.isFinite(a) || !Number.isFinite(b)) {
      throw new Error("Please enter two valid numbers.");
    }

    if (operation === "add") return a + b;
    if (operation === "multiply") return a * b;
    throw new Error("Please choose a valid operation.");
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { calculate };
  }

  if (typeof document !== "undefined") {
    const form = document.querySelector("#calculator-form");
    const result = document.querySelector("#result strong");

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      const data = new FormData(form);

      try {
        const answer = calculate(data.get("first-number"), data.get("second-number"), data.get("operation"));
        result.textContent = Number.isInteger(answer) ? answer : Number(answer.toFixed(8));
      } catch (error) {
        result.textContent = error.message;
      }
    });
  }
})();
