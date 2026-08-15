console.log("Calculator");

const buttons = document.querySelectorAll(".cal-btn");
const screen = document.querySelector("#screen");

let firstNum = "";
let operator = "";
let secondNum = "";

buttons.forEach((button) => {
    button.addEventListener("click", () => {

        const value = button.textContent;
        
        if (value >= "0" && value <= "9") {

            if (operator === "") {
                firstNum += value;
            } 
            // If operator is selected
            else {
                secondNum += value;
            }

            screen.value = firstNum + " " + operator + " " + secondNum;
        }

        if (value === ".") {

            if (operator === "") {
                firstNum += value;
            } else {
                secondNum += value;
            }

            screen.value = firstNum + " " + operator + " " + secondNum;
        }

        if (value === "+" || value === "-" || value === "*" || value === "/") {

            if (firstNum !== "") {

                operator = value;

                screen.value = firstNum + " " + operator;
            }
        }

        if (value === "=") {

            if (
                firstNum !== "" &&
                operator !== "" &&
                secondNum !== ""
            ) {

                const num1 = Number(firstNum);
                const num2 = Number(secondNum);

                let result;

                if (operator === "+") {
                    result = num1 + num2;
                }
                else if (operator === "-") {
                    result = num1 - num2;
                }
                else if (operator === "*") {
                    result = num1 * num2;
                }
                else if (operator === "/") {
                    result = num1 / num2;
                }

                screen.value = result;
                
                firstNum = "";
                operator = "";
                secondNum = "";
            }
        }

        if (value === "C") {

            firstNum = "";
            operator = "";
            secondNum = "";

            screen.value = "";
        }

    });
});
