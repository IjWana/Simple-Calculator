let display = document.getElementById('display');
let currentInput = '0';
let memory = '';
let operator = '';

   function appendToDisplay(value) {
      if (value === '%') {
         value = value.replace('%', '/100');
      }
      
    if (currentInput === '0' && value !== '.') {
      currentInput = value;
    } else {
      currentInput += value;
   }
     display.value = currentInput;
   }

    function clearAll() {
    currentInput = '0';
      memory = '';
      operator = '';
      display.value = currentInput;
   }
   function clearEntry() {
     currentInput = currentInput.slice(0, -1) || '0';
     display.value = currentInput;
     }
     function calculate() {
       try {
        let result = eval(memory + operator + currentInput);
        if (isNaN(result) || !isFinite(result)) {
            display.value = 'enter valid numbers';
            currentInput = '0';
            memory = '';
            operator = '';
            return;
           }
        display.value = result;
        currentInput = result.toString();
        memory = '';
        operator = '';
     } catch (e) {
        display.value = 'enter valid numbers';
        currentInput = '0';
        memory = '';
        operator = '';
     }
 }

// Hoisting in Javascript
// function main() {
//     console.log(codeMe());
// }
// main();

// function codeMe() {
//     return "Come party with us!!";
// }

