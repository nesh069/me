function calculator(num1, num2, func){
    func(num1, num2);
}

function add(num1, num2){
    console.log("addition", num1 + num2);
}

function subtract(num1, num2){
    console.log("subtraction", num1 - num2);
}

function multiply(num1, num2){
    console.log("multiplication", num1 * num2);
}

function divide(num1, num2){
    console.log("division", num1 / num2);
}

calculator(10, 5, add);
calculator(10, 5, subtract);
calculator(10, 5, multiply);


names = ["Alice", "Bob", "Charlie", "David", "Eve"];

names.forEach(function(name){
    console.log(name);
});

