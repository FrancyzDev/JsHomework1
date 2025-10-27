function factorial(value) {
    let result = 1;
    if(value > 1) {
        for (let i = 1; i <= value; i++) {
            result *= i;
        }
    }
    return result;
}

let number = parseInt(prompt("Enter the number to get factorial: "));
alert(factorial(number));
