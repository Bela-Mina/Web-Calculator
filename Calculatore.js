// now we lear how to build a calcultor

const display = document.getElementById("display")

function onDisplay(value) {
    const operators = ["+", "-", "*", "/"];

    const isOperator = operators.includes(value);
    const lastChar = display.value.slice(-1);
    if(display .value === "0"  && !isOperator && value !== ".") {
        display.value = value
        return
    } 
    //
  
    if(operators.includes(lastChar) && isOperator) {
        display.value = display.value.slice(0, -1) + value
        return
    }
        display.value+=value

}
function calculate() {

    try {
        display.value = eval(display.value);
    }catch {
        display.value = "Error"
    } 

} // you must correct invalid operator chain by using like this in eval function calculate() { 
   // try {  display.value = eval(display.value.replace(/[^-()\d/*+.]/g, '')) }catch { display.value  = "Error" } }
function clearDisplay() {
    display.value = "0"
}
// now we have a working calculator but there is some problems with it

// some part you must fix
// 1, the calculator is not working with the order of operations, for example if you enter 2+3*4 it will give you 20 instead of 14 so i must use like this in eval function calculate() { 

// if you understand it you must explain it one by one 
// what is the different between display and display.value
// display is the input that we see in our eye like box 
// value is any number that the user click in display
// so display.value menas any number in the box that the user click 
// why we use display.value -  we use  


// const operators = ["+", "-", "*", "/"];
// what is this -  this called operatore  

//Why do we need it?
 // we need it  - for two purpose we assign it one for to check that before the value any operator are not recommend.  2, not operator be double once right
//What problem does it solve?
 