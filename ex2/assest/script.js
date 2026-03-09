     const user= {
        Name: 'kumar',
        age: 25,
        address: 2317,
        city: 'kovilpatti',
        personalInfo: [{ nickName: 'GK', email: 'kumar@mitrahsoft.com', phone: 123456 }]
      };
    const nickName=(e)=>{
      let {personalInfo}=e;
      let [personal]=personalInfo;
      let {phone,...nickNames}=personal;
      console.log(nickNames)
    }
    nickName(user);