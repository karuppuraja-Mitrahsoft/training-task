const obj={
    one: 1, two: 2, three: 3, four: 4, five: 5 
}
const number =(a)=>{
    let{three,...one}=obj;
    console.log(one)
}
number(obj)
