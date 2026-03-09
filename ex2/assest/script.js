const obj={
  data: [
    {
      name: 'Ajay',
      personal: {
        age: '25',
        native: 'nellai',
        education: {
          rank: '2',
          grade: 'B'
        },
        interest: {
          hobby: 'book reading'
        }
      }
    },
    {
      name: 'vicky',
      personal: {
        age: '26',
        native: 'chennai',
        education: {
          rank: '3',
          grade: 'D'
        },
        interest: {
          hobby: 'playing'
        }
      }
    },
    {
      name: 'muthu',
      personal: {
        age: '35',
        native: 'madurai',
        education: {
          rank: '5',
          grade: 'F'
        },
        interest: {
          hobby: 'writing'
        }
      }
    }
  ]
};

const {data} =obj;
// const[user1,user2,user3] =data;
// const{personal:personal1}=user1;
// const{education:educational1} = personal1;
// const{rank:rank1,grade:grade1} =educational1;
// console.log(rank1,grade1);
// const{personal:personal2}=user2;
// const{education:educational2} = personal2;
// const{rank:rank2,grade:grade2} =educational2;
// console.log(rank1,grade2);
// const{personal:personal3}=user3;
// const{education:educational3} = personal3;
// const{rank:rank3,grade:grade3} =educational3;
// console.log(rank3,grade3);

data.forEach(item => {
 
  const{personal:{education:{rank,grade}}} =item;
  console.log(rank,grade)
  
});
