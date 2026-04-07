
function add(a, b){
    return a + b;
}

function subtract(a, b){
    return a -b;
}

function multiply(a,b){
    return a * b;
}

function divide(a, b){
    return b===0 ? 'Error: Div by 0' : a / b;
}

function operate(operator, num1, num2){
    switch(operator){
        case '+':
            return add(num1, num2);
        case '-':
            return subtract(num1, num2);
        case 'x':
            return multiply(num1, num2);
        case '÷':
            return divide(num1, num2);;
        default:
            return 'invalid operator';
    }
}



let firstNumber = '';
let secondNumber = '';
let operatorToApply = '';
let output = '';

let displayScreen = function() {
    if(String(output).includes('Error') || String(firstNumber).includes('Error')){
         clearAllInput();
         return `Error`;
    } else if(!operatorToApply) {
         return `${firstNumber}`;
    }else if(!output){
         return `${firstNumber} ${operatorToApply} ${secondNumber}`;
    } else {
         return `${firstNumber} ${operatorToApply} ${secondNumber} = ${output}`;
    }
   
}

let clearAllInput = function(){
    firstNumber = '';
    secondNumber = '';
    operatorToApply = '';
    output = '';
    display.textContent ='0';
}

const digits = document.querySelectorAll(".digit");
const operators = document.querySelectorAll(".operator");
const display = document.querySelector("#display");
const equalOperator = document.querySelector(".equal-operator");
const clearAll = document.querySelector(".clear");
const dot = document.querySelector(".dot");

digits.forEach(digit =>{
    digit.addEventListener('click', (e)=>{
    if(!operatorToApply){
        firstNumber += e.target.value;
    } else if (operatorToApply !== ''){
        secondNumber += e.target.value;
    }
    display.textContent = displayScreen();
})
});

operators.forEach(operator =>{
    operator.addEventListener('click', (e)=>{
        if(!secondNumber){
            operatorToApply = e.target.value;
        } else {
            let first = Number(firstNumber);
            let second = Number(secondNumber);
            firstNumber = operate(operatorToApply, first, second);
            secondNumber = '';
            operatorToApply = e.target.value;
        }
        
        display.textContent = displayScreen();
    })
});

equalOperator.addEventListener('click', ()=>{
    if(!secondNumber && !firstNumber){
        display.textContent = '0';
    } else if (!secondNumber){
        display.textContent = firstNumber;
    } else {
        let first = Number(firstNumber);
        let second = Number(secondNumber);

        output = operate(operatorToApply, first, second);

        display.textContent = output;

        firstNumber = '';
        secondNumber = '';
        operatorToApply = '';
        output = '';
    }
})


clearAll.addEventListener('click', clearAllInput)


dot.addEventListener('click', (e)=>{
    if(!operatorToApply){
        if(!firstNumber.includes('.')){
            firstNumber += '.';
        }  
        
    } else if (operatorToApply){
        if(!secondNumber.includes('.')){
            secondNumber += '.';
        } 
    }
    display.textContent = displayScreen();
})



