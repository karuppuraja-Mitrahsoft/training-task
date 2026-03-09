const obj={
  data: [
    {
      name: 'kamaraj',
      age: '23',
      native: 'KVP'
    },
    {
      name: 'KumarSTR',
      age: '45',
      native: 'TVL'
    },
    {
      name: 'Inbaraj',
      age: '32',
      native: 'MDU'
    }
  ]
};

const {data} =obj;
const [user1,user2,user3]=data;
const {name:name1,age:age1}=user1;
const{name:name2,age:age2}=user2;
const{name:name3,age:age3}=user3;
console.log(name1,age1);
console.log(name2,age2);
console.log(name3,age3)


