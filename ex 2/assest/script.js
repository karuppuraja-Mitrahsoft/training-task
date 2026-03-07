let series =()=>{
    
    let start = document.getElementById("first-one").value;
    let end = document.getElementById("second-one").value;
    let interval = document.getElementById("third-one").value;
    let result = document.getElementById("result");
    
    let first = Number(start);
    let last = Number(end);
    interval= Number(interval)
    let number;
    let arr=[];
    while(first<=last){
        arr.push(first);
        number=first+interval;
        first= number;
        console.log(arr)
    }
    result.innerHTML=arr;
    result.style.color ="green";
    
}
