const submit=()=>{
    let inputone = document.getElementById("input-one").value.trim();
    let inputtwo = document.getElementById("two-one").value.trim();
    let result = document.getElementById("result");
    let error = document.getElementById("error");
    let errorone = document.getElementById("error-one")
    let word = inputone.split(",");
    let position = inputtwo;
    const removelement = word.splice(position, 1);
    if (inputone == "") {
        error.innerHTML = "Please enter a sentence";
        error.style.color = "red";
        errorone.innerHTML = "";
        return;
    }
    else if (/[^a-zA-Z0-9,\s+]/.test(inputone)) {
        error.innerHTML = "Special Character(s) not allowed";
        error.style.color = "red";
        errorone.innerHTML = "";
        return;
    }
    if (inputtwo == "") {
        errorone.innerHTML = "Please enter a position";
        errorone.style.color = "red";
        error.innerHTML = "";
        result.innerHTML ="";
        return;
    }
    else if (/[^a-zA-Z0-9,\s+]/.test(inputtwo)) {
        errorone.innerHTML = "Special Character(s) not allowed";
        errorone.style.color = "red";
        error.innerHTML = "";
        return;
    }

    result.innerHTML = `successfully removed ${removelement} form the ${position} index.`;
    result.style.color = "green";
    errorone.innerHTML="";
    
}