function add(a,b){
    return a+b;
}
function subtract(a,b){
    return a-b;
}
function multiply(a,b){
    return a*b;
}
function divide(a,b){
    if(b === 0){
        throw new Error("Cannot divide by zero");
    }
    return a/b;
}
function operate(operator, a, b){
    a=Number(a);
    b=Number(b);
    switch(operator){
        case '+':
            return add(a,b);
        case '-':
            return subtract(a,b);
        case '*':
            return multiply(a,b);
        case '/':
            return divide(a,b);
        default:
            throw new Error("Invalid operator");
    }
}
let firstNumber= null;
let operator= null;
let secondNumber= null;
let displayValue="0";
let resetDisplay=false;
const display=document.querySelector(".display");
function updateDisplay(){
    display.textContent=displayValue;
}
function roundResult(num){
    if(typeof num!=="number") return num;
    return Math.round(num*100000)/100000;
}
function resetAll(){
    firstNumber= null;
    operator= null;
    secondNumber= null;
    displayValue="0";
    resetDisplay=false;
}
document.querySelectorAll(".digit").forEach(button=>{
    button.addEventListener("click",()=>{
        const digit= button.dataset.number;
        if(digit === "." && displayValue.includes(".")){
            return;
        }
        if(displayValue==="0" && digit !== "."){
            displayValue=digit;
        }else if(resetDisplay){
            displayValue=digit==="." ? "0." : digit;
            resetDisplay=false;
        }else{
            displayValue+=digit;
        }
        updateDisplay();
    })
});
document.querySelectorAll(".operator").forEach(button=>{
    button.addEventListener("click",()=>{
        const op= button.dataset.operator;
        if(operator!==null && !resetDisplay){
            secondNumber=displayValue;
            try{
                const result= operate(operator, firstNumber, secondNumber);
                const roundedResult= roundResult(result);
                displayValue= roundedResult.toString();
                updateDisplay();
                firstNumber= roundedResult;
            }catch(error){
                displayValue= error.message;
                updateDisplay();
                resetAll();
                return;
            }
        }else{
            firstNumber=displayValue;
        }
        operator=op;
        resetDisplay=true;
    })
});
document.getElementById("equals").addEventListener("click",()=>{
    if(operator===null || resetDisplay){
        return;
    }
    secondNumber=displayValue;
    try{
        const result= operate(operator, firstNumber, secondNumber);
        const roundedResult= roundResult(result);
        displayValue= roundedResult.toString();
        updateDisplay();
        firstNumber= roundedResult;
    }catch(error){
        displayValue= error.message;
        updateDisplay();
        resetAll();
        return;
    }
    operator=null;
    resetDisplay=true;
});
document.getElementById("clear").addEventListener("click",()=>{
    resetAll();
    updateDisplay();
});