
var result = document.getElementById("result-msg");
var error = document.getElementById("error-msg");
function button() {
    let usernumber = document.getElementById("user-input").value.trim();
    let output = document.getElementById("output-msg");
    let word = usernumber.split("");
    let number = usernumber.split(",");
    if (usernumber == 0) {
        error.innerHTML = "Please enter a  number";
        output.value = "";
        error.style.color = "red";
        return false;
    }
    else if (/[\!\@\#\$\%\^\&\*\)\(\+\=\.\<\>\{\}\[\]\:\;\'\"\|\~\`\_\-]/g.test(word)) {
        error.innerHTML = "Special Character(s) not allowed";
        error.style.color = "red";
        output.value = "";
        return false;
    }
    else if (/[a-zA-Z]/g.test(usernumber)) {
        error.innerHTML = "letter(s) not allowed";
        error.style.color = "red";
        output.value = "";
        return false;
    }
    else if (number.length == 2) {
        error.innerHTML = "Please enter more than one number";
        error.style.color = "red";
        output.value = "";
        return false;
    }
    else {
        return true;
    }
}
function validation() {
    let a = button();
    if (a) {
        let usernumber = document.getElementById("user-input").value.trim();
        let output = document.getElementById("output-msg");
        let number = usernumber.split(",");
        let sum = 0;
        for (let i = 0; i < number.length; i++) {
            let a = Number(number[i]);
            sum += a;
            if (number.length >= 2) {
                output.value = "sum =" + sum;
                error.innerHTML = "";
            }
        }
    }
}
function product() {
    let b = button();
    if (b) {
        let usernumber = document.getElementById("user-input").value.trim();
        let output = document.getElementById("output-msg");
        let number = usernumber.split(",");
        console.log(number)
        let product = 1;
        for (let i = 0; i < number.length; i++) {
            let b = Number(number[i]);
            product *= b;
            if (number.length >= 2) {
                output.value = "product =" + product;
                error.innerHTML = "";
            }
        }
    }
}
function resetButton() {
    document.getElementById("user-input").value = "";
    document.getElementById("output-msg").value = "";
    result.innerHTML = "";
    error.innerHTML = "";
}
