var result = document.getElementById("result-msg")
function validation() {
    let usersentence = document.getElementById("user-input").value.trim();
    let sentence = usersentence.split(" ");
    let Character = usersentence.split("");
    if (usersentence == "") {
        result.innerHTML = "Please enter a sentence";
        result.style.color = "red";
        return;
    }
    else if (/[^a-zA-Z0-9\s+]/.test(usersentence)) {
        result.innerHTML = "Special Character(s) not allowed";
        result.style.color = "red";
        return;
    }
    else if (/[0-9]/.test(usersentence)) {
        result.innerHTML = "Number(s) not allowed";
        result.style.color = "red";
        return;
    }
    else if (sentence.length > 1) {
        result.innerHTML = "Please enter only one word";
        result.style.color = "red";
        return;
    }
    else if(Character.length == 1){
        result.innerHTML = "Please enter more than one character";
        result.style.color = "red";
        return;
    }    
    let first = Character[0];
    let last = Character[Character.length -1];
    if(first == last){
        result.innerHTML ="First and last character is same";
        result.style.color = "green";
        return;
    }
    else{
        result.innerHTML = "First and last character is not same";
        result.style.color = "green";
        return;
    }
}
function resetButton() {
    document.getElementById("user-input").value = "";
    result.innerHTML = "";
}