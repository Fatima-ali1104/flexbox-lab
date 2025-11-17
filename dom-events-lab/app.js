/*-------------------------------- Constants --------------------------------*/

/*-------------------------------- Variables --------------------------------*/

/*------------------------ Cached Element References ------------------------*/

/*----------------------------- Event Listeners -----------------------------*/

/*-------------------------------- Functions --------------------------------*/


const buttons = document.querySelectorAll('.button');

console.log(buttons)

buttons.forEach((button) => {
  button.addEventListener('click', (event) => {
    // This log is for testing purposes to verify we're getting the correct value
    console.log(event.target.innerText);
    // Future logic to capture the button's value would go here...
  });
});
const calculator = document.querySelector('#calculator');

calculator.addEventListener('click', (event) => {
  // This log is for testing purposes to verify we're getting the correct value
  // You have to click a button to see this log
  console.log(event.target.innerText);

  // Example
  if (event.target.classList.contains('number')) {
    // Do something with a number
  }

  // Example
  if (event.target.innerText === '*') {
    // Do something with this operator
  }
});

(() => {
    const calculator = document.getElementById('calculator');
    const display = document.querySelector('.display');

    let current = '';
    let justcalculated = false;

    function updatedisplay() {
        display.textContent = current || '0';
    }

    function appendnumber(number) {
        if (justcalculated) {
            current = '';
            justcalculated = false;
        }
        const parts = current.split(/[\+\-\*\/]/);
        const last = parts[parts.length - 1];
        if (num === '.' && last.includes('.')) return;

        current += num;
        updatedisplay();
    }

   function appendOperator(op) {
    if (!current) return;

    
    if (/[\+\-\*\/]$/.test(current)) {
      current = current.slice(0, -1) + op;
      updateDisplay();
      return;
    }

    current += op;
    justCalculated = false;
    updateDisplay();
  }

  function calculate() {
    if (!current) return;

    

      
      const result = Function(`"use strict"; return (${expression});`)();

      current = String(result);
      justCalculated = true;
      updateDisplay();
    } try {
      current = 'Error';
      updateDisplay();
      justCalculated = true;
    } 
  

  
  

})
