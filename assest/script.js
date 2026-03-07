
var result = document.getElementById("result-msg");
var errorone =document.getElementById("error-one");
var errortwo =document.getElementById("error-two");
var errorthree =document.getElementById("error-three");
function validation() {
    let usersentence = document.getElementById("user-input-one").value.trim();
    let position =document.getElementById("user-input-two").value.trim();
    let replaceword = document.getElementById("user-input-three").value.trim();
    let word = usersentence.split(",");
     let num = Number(position);
     if (usersentence == ""){
        errorone.innerHTML = "Please enter a sentence";
        errorone.style.color = "red";
        errortwo.innerHTML ="";
        errorthree.innerHTML="";
        document.getElementById("result-msg").innerHTML = "";
        return;
    }
    else if (/[^a-zA-Z0-9,\s+]/.test(usersentence)) {
        errorone.innerHTML = "Special Character(s) not allowed";
        errorone.style.color = "red";
        errortwo.innerHTML ="";
        errorthree.innerHTML="";
        document.getElementById("result-msg").innerHTML = "";
        return;
    }
    else if(word.length == 1){
        errorone.innerHTML = "Enter more than one word";
        errorone.style.color ="red";
        errortwo.innerHTML ="";
        errorthree.innerHTML="";
        document.getElementById("result-msg").innerHTML = "";
        return
    }
    else if(position == ""){
        errortwo.innerHTML = "Please enter the position";
        errortwo.style.color = "red";
         errorone.innerHTML ="";
         errorthree.innerHTML="";
         document.getElementById("result-msg").innerHTML = "";
        return;
    }
    else if(num < 0){
        errortwo.innerHTML = "positive number only allowed"; 
        errortwo.style.color = "red";
        errorone.innerHTML ="";
        errorthree.innerHTML="";
        document.getElementById("result-msg").innerHTML = "";
        return;
    }
    else if(num == 0){
        errortwo.innerHTML ="please enter valid position";
        errortwo.style.color = "red";
        errorone.innerHTML ="";
        errorthree.innerHTML="";
        document.getElementById("result-msg").innerHTML = "";
        return;
    }
    else if(num >word.length){
        errortwo.innerHTML ="Enter position between 1 to" +" "+ word.length;
        errortwo.style.color = "red";
        errorone.innerHTML ="";
        errorthree.innerHTML="";
        document.getElementById("result-msg").innerHTML = "";
        return;
    }
    else if(replaceword == ""){
        errorthree.innerHTML ="Please enter the replacement word";
        errorthree.style.color = "red";
        errortwo.innerHTML ="";
        errorone.innerHTML="";
        document.getElementById("result-msg").innerHTML = "";
        return;
    }
    word[num-1] = replaceword;
    result.innerHTML = word.join();
    errorone.innerHTML="";
    errortwo.innerHTML ="";
    errorthree.innerHTML="";
    result.style.color = "green";
}
function resetButton() {
    document.getElementById("user-input-one").value= "";
    document.getElementById("user-input-two").value= "";
    document.getElementById("user-input-three").value = "";
    document.getElementById("error-one").innerHTML="";
    document.getElementById("error-two").innerHTML="";
    document.getElementById("error-three").innerHTML="";
    document.getElementById("result-msg").innerHTML = "";
    result.innerHTML = "";
}
