var result = document.getElementById("result-msg")
function validation() {
    let usersentence = document.getElementById("user-input").value.trim();
    let sentence = usersentence.split(" ");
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
    else if (sentence.length == 2) {
        result.innerHTML = "Please enter only one word";
        result.style.color = "red";
        return;
    }
    let vowel = /[aeiouAEIOU]/g;
    const x = usersentence.match(vowel);
    const unique = x.reduce((acc, current) => {
        if (!acc.includes(current)) {
            acc.push(current);
        }
        return acc;
    }, []);
    if (x) {
        result.innerHTML = "Vowel(s) in a sentence is" + unique;
        result.style.color = "green";
        return;
    }
    else {
        result.innerHTML = "Word contains no vowel";
        result.style.color = "green";
        return;
    }
}
function resetButton() {
    document.getElementById("user-input").value = "";
    result.innerHTML = "";
}