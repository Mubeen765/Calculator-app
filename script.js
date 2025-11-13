let input = document.getElementById("inputsee");
let buttons = document.querySelectorAll("button");

let  result = "";   

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    let value = btn.innerText;

    if (value === "AC") {
      result = "";
      input.value = "";
    } 
    else if (value === "DEL") {
      result = result.slice(0, -1);
      input.value = result;
    }
    else if (value === "=") {
      try {
        result = eval(result).toString();
        input.value = result;
      } catch {
        input.value = "Error";
      }
    } 
    else {
      result += value;
      input.value = result;
    }
  });
});
