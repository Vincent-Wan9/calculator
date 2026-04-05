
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
    if(operatorToApply === '') {
         return `${parseInt(firstNumber)}`
    }else if(output===''){
         return `${parseInt(firstNumber)} ${operatorToApply} ${secondNumber}`
    } else {
         return `${parseInt(firstNumber)} ${operatorToApply} ${secondNumber} = ${output}`
    }
   
}

const digits = document.querySelectorAll(".digit");
const operators = document.querySelectorAll(".operator");
const display = document.querySelector("#display");
const equalOperator = document.querySelector(".equal-operator");
const clearAll = document.querySelector(".clear");

digits.forEach(digit =>{
    digit.addEventListener('click', (e)=>{
    if(operatorToApply === ''){
        firstNumber += e.target.value;
    } else if (operatorToApply !== ''){
        secondNumber += e.target.value;
    }
        


    display.textContent = displayScreen();
    /*
    if(display.textContent==='0'){
        display.textContent = e.target.value;
    } else {
        display.textContent += e.target.value;
    }
    */
})
});

operators.forEach(operator =>{
    operator.addEventListener('click', (e)=>{
        operatorToApply = e.target.value;
        display.textContent = displayScreen();
    })
});

equalOperator.addEventListener('click', ()=>{
    let first = parseInt(firstNumber);
    let second = parseInt(secondNumber);

    output = operate(operatorToApply, first, second);

    display.textContent = displayScreen();

    firstNumber = '';
    secondNumber = '';
    operatorToApply = '';
    output = '';
}
)


clearAll.addEventListener('click', ()=>{
    firstNumber = '';
    secondNumber = '';
    operatorToApply = '';
    output = '';
    display.textContent ='0';
})






