var containerone = document.getElementById("container-one");
var containertwo = document.getElementById("container-two")
const submit = () => {
    let user = document.getElementById("user").value;
    let record = document.getElementById("record").value;
    let check = document.getElementById("check");
    let form = document.getElementById("form").value;
    let to = document.getElementById("to").value;
    let cc = document.getElementById("cc").value;
    let comment = document.getElementById("comment").value;
    let erroruser = document.getElementById("erroruser");
    let errorform = document.getElementById("errorform");
    let errorto = document.getElementById("errorto");
    let errorcc = document.getElementById("errorcc");
    let errorcomment = document.getElementById("errorcomment");
    let showuser = document.getElementById("showuser");
    let showform = document.getElementById("showform");
    let showto = document.getElementById("showto");
    let showcc = document.getElementById("showcc");
    let showcomment = document.getElementById("showcomment");
    let email = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;

    if (user == "") {
        erroruser.innerHTML = "Please enter a sentence";
        erroruser.style.color = "red";
        
        return;
    }
    else if (/[^a-zA-Z0-9\s+]/.test(user)) {
        erroruser.innerHTML = "Special Character(s) not allowed";
        erroruser.style.color = "red";
        return;
    }

    if (record == "") {
        errorrecord.innerHTML = "Please enter a sentence";
        errorrecord.style.color = "red";
        erroruser.innerHTML = "";
        errorform.innerHTML = "";
        errorto.innerHTML = "";
        errorcc.innerHTML = "";
        errorcomment.innerHTML = "";
        return;
    }
    else if (/[^a-zA-Z0-9 \s+]/.test(record)) {
        errorrecord.innerHTML = "Special Character(s) not allowed";
        errorrecord.style.color = "red";
        erroruser.innerHTML = "";
        errorform.innerHTML = "";
        errorto.innerHTML = "";
        errorcc.innerHTML = "";
        errorcomment.innerHTML = "";
        return;
    }
    if (form == "") {
        errorform.innerHTML = "Please enter a sentence";
        errorform.style.color = "red";
        erroruser.innerHTML = "";
        errorrecord.innerHTML = "";
        errorto.innerHTML = "";
        errorcc.innerHTML = "";
        errorcomment.innerHTML = "";
        return;
    }
    else if (email.test(form)) {
        errorform.innerHTML = "Special Character(s) not allowed";
        erroremail.style.color = "red";
        erroruser.innerHTML = "";
        errorrecord.innerHTML = "";
        errorto.innerHTML = "";
        errorcc.innerHTML = "";
        errorcomment.innerHTML = "";
        return;
    }
    if (to == "") {
        errorto.innerHTML = "Please enter a sentence";
        errorto.style.color = "red";
        erroruser.innerHTML = "";
        errorform.innerHTML = "";
        errorrecord.innerHTML = "";
        errorcc.innerHTML = "";
        errorcomment.innerHTML = "";
        return;
    }
    else if (email.test(to)) {
        errorto.innerHTML = "Special Character(s) not allowed";
        errorto.style.color = "red";
        erroruser.innerHTML = "";
        errorform.innerHTML = "";
        errorrecord.innerHTML = "";
        errorcc.innerHTML = "";
        errorcomment.innerHTML = "";
        return;
    } if (cc == "") {
        errorcc.innerHTML = "Please enter a sentence";
        errorcc.style.color = "red";
        erroruser.innerHTML = "";
        errorform.innerHTML = "";
        errorto.innerHTML = "";
        errorrecord.innerHTML = "";
        errorcomment.innerHTML = "";
        return;
    }
    else if (email.test(cc)) {
        errorcc.innerHTML = "Special Character(s) not allowed";
        errorcc.style.color = "red";
        erroruser.innerHTML = "";
        errorform.innerHTML = "";
        errorto.innerHTML = "";
        errorrecord.innerHTML = "";
        errorcomment.innerHTML = "";
        return;
    }
    if (comment == "") {
        errorcomment.innerHTML = "Please enter a sentence";
        errorcomment.style.color = "red";
        erroruser.innerHTML = "";
        errorform.innerHTML = "";
        errorto.innerHTML = "";
        errorcc.innerHTML = "";
        errorrecord.innerHTML = "";
        return;
    }
    else if (/[^a-zA-Z0-9\s+]/.test(comment)) {
        errorcomment.innerHTML = "Special Character(s) not allowed";
        errorcomment.style.color = "red";
        erroruser.innerHTML = "";
        errorform.innerHTML = "";
        errorto.innerHTML = "";
        errorcc.innerHTML = "";
        errorrecord.innerHTML = "";
        return;
    }
    if (check.checked) {
        check = "active"
    } else {
        check = "inactive";
    }
    containerone.style.display = "none";
    containertwo.style.display = "block";
    showuser.innerHTML = `<b>User</b>: ${user} changes status for ${record} to ${check} to below comment`;
    showform.innerHTML = `<b>Form</b>: ${form}`;
    showto.innerHTML = `<b>To</b>:${to}`;
    showcc.innerHTML = `<b>cc</b>:${cc}`;
    showcomment.innerHTML = `<b>comment</b>:${comment}`;

    erroruser.innerHTML = "";
    errorform.innerHTML = "";
    errorto.innerHTML = "";
    errorcc.innerHTML = "";
    errorcomment.innerHTML = "";
}
const back = () => {
    containerone.style.display = "block";
    containertwo.style.display = "none";
}