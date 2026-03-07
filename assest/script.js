
function getCheckboxes() {
    return document.querySelectorAll('.check-me');
}
function checkAll() {
    const checkboxes = getCheckboxes();
    checkboxes.forEach(checkbox => {
        checkbox.checked = true; 
    });
}
function uncheckAll() {
    const checkboxes = getCheckboxes();
    checkboxes.forEach(checkbox => {
        checkbox.checked = false; 
    });
}
function uncheckselectAll() {
    const checkboxes = getCheckboxes();
    checkboxes.forEach(checkbox => {
        if(checkbox.checked){
            checkbox.checked = false; 
        }
        else if(!checkbox.checked){
            checkbox.checked = true;
        }
    });
}


