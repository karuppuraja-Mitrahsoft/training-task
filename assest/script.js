 var result = document.getElementById("result-msg");
 

 function validation() {
    var username = document.getElementById("user-input").value.trim();
    let words = username.split(" ");
        let sentance = username;
        let word = sentance.split(/\s+/);
        
        let largest = word[0];
        let smallest = word[0];
        for(i=0; word.length > i;i++){
            if(word[i].length > largest.length){
                largest = word[i];
            }
            if(word[i].length < smallest.length){
                smallest = word[i];
            }
        }
    if( username =="") {
        result.innerHTML = "Please enter a sentence ";
        result.style.color ="red";
        return ;
    }
    else if(/[^a-zA-Z0-9\s+]/.test(username)){
        result.innerHTML = "Special Character(s) not allowed ";
        result.style.color ="red";
        return;
    }  
    else if(/[0-9]/.test(username)){
        result.innerHTML = "number not allowed";
        result.style.color ="red";
        return;
    }
    else if(words.length == 1){
        result.innerHTML = "Please enter a sentence which has more than one word"; 
        result.style.color ="red";
        return;
    }  
    else if(largest == smallest){
        result.innerHTML = "All words are equal in length ";
        result.style.color ="red";
        return;
    }
    else{
        result.innerHTML = "Largest word is "+ largest +"  " +  "Smallest word is " + smallest;
        result.style.color ="green";
    }
    
 }
 function resetButton(){
        document.getElementById("user-input").value= "";
        result.innerHTML="";
       
 }
 
