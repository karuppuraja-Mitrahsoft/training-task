let obj={
  data: [
    {
      gender: 'Male',
      requestSource: 'Student',
      requestStatus: 'Pending',
      requestData: {
        educationInfo: [
          {
            userEmail: 'Doaulas@rrigg.com',
            qualification: 'College'
          }
        ],
        personalInfo: [
          {
            userFirstName: 'Doaul',
            userLastName: 'Doaulas',
            designation: 'Developer',
            location: {
              doorNumber: '2323',
              streetName: 'indra nager',
              city: 'kovilaptti'
            }
          }
        ]
      }
    },
    {
      gender: 'Female',
      requestSource: 'Student',
      requestStatus: 'Success',
      requestData: {
        educationInfo: [
          {
            userEmail: 'pooja@rrigg.com',
            qualification: 'College'
          }
        ],
        personalInfo: [
          {
            userFirstName: 'pooja',
            userLastName: 'kekar',
            designation: 'Tester',
            location: {
              doorNumber: '1236',
              streetName: 'gandhi gram',
              city: 'rajasthan'
            }
          }
        ]
      }
    }
  ]
}

const {data}=obj;
data.forEach(item=>{
    const{requestData:{personalInfo:[{location:{streetName,city}}]}}=item;
    console.log(streetName,city)
});
// const [user1,user2]=data;
// const{requestData:requestData1} = user1;
// const{personalInfo:personalInfo1} =requestData1;
// const[personaldata1]=personalInfo1;
// const{location:location1}=personaldata1;
// const{streetName:streetName1,city:city1}=location1;
// console.log(streetName1);
// console.log(city1)
// const{requestData:requestData2} = user2;
// const{personalInfo:personalInfo2} =requestData2;
// const[personaldata2]=personalInfo2;
// const{location:location2}=personaldata2;
// const{streetName:streetName2,city:city2}=location2;
// console.log(streetName2)
// console.log(city2)

