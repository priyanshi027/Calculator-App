const result = document.getElementById("result");
const buttons = document.querySelectorAll(".btn");

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    const value = btn.textContent;

    if (btn.classList.contains("clear")) {
      result.value = "";
    } 
    else if (btn.classList.contains("equal")) {
      try {
        // Replace logical operators to JavaScript equivalents
        let expression = result.value
          .replace(/&&/g, "&&")
          .replace(/\|\|/g, "||")
          .replace(/==/g, "==")
          .replace(/!=/g, "!=");

        result.value = eval(expression);
      } catch {
        result.value = "Error";
      }
    } 
    else if (value === "()") {
      result.value += "(";
    } 
    else {
      result.value += value;
    }
  });
});

