let numberArray=[1,2,3,4,5];

const add=(b,c,d,e,f)=>{
    let result=b+c+d+e+f;
    console.log(result)
}
add(...numberArray);