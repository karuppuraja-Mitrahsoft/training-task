
var result = document.getElementById("result-msg")
function validation() {
    let usernumber = document.getElementById("user-input").value.trim();
    let invalid = Number(usernumber); 
    let number= usernumber.split(",");
    console.log(number.length,"numberlenght");
    console.log(number);
    console.log(usernumber);
    
    
    if (usernumber == "") {
        result.innerHTML = "Please enter a  number";
        result.style.color = "red";
        return;
    }
   

    else if (/[!"#$%&'()*\/;<=>?@\[\\\]^_`{|}~]/.test(usernumber)) {
        result.innerHTML = "Special Character(s) not allowed";
        result.style.color = "red";
        return;
    }
    else if (/[a-zA-Z]/.test(usernumber)) {
        result.innerHTML = "letter(s) not allowed";
        result.style.color = "red";
        return;
    } 

      let one = number[0].split(".");
        let two = number[1].split(".");
         console.log(one,two,"one,teo")
          if(one[1]== "" || two[1]== ""){
             result.innerHTML = "Invalid number";
             result.style.color = "red";
              
             return;
          }
//     
   else if(number.length > 2){
        result.innerHTML = "Enter only two numbers";
        result.style.color = "red";
        return;
    }
      if(number.length != 2){
        result.innerHTML = "Please enter two numbers ";
        result.style.color = "red";
        return;
    }
    
    let num1 = number[0];
    let num2 = number[number.length-1];
    const largest = (num1 > num2) ? num1:num2;
        result.innerHTML=largest +"is largest";
        result.style.color="green";
 if(num1 == num2){
        result.innerHTML="both numbers are same"
        result.style.color="red"
    } 
}
    
function resetButton(){
    document.getElementById("user-input").value = "";
    result.innerHTML = "";
}