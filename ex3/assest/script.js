 const car = {
    manufacturer: {
        toyota: [
            {
                vitz: {
                    color: 'Blue',
                    bodyType: 'Hatchback'
                },
                corolla: {
                    color: 'Silver',
                    bodyType: 'Sedan'
                }
            }
        ],
        Honda: [
            {
                civic: {
                    color: 'White',
                    bodyType: 'Hatchback'
                },
                city: {
                    color: 'Black',
                    bodyType: 'Sedan'
                }
            }
        ],
        Maruthi: [
            {
                Brezza: {
                    color: 'White',
                    bodyType: 'SUV'
                },
                Ciaz: {
                    color: 'Black',
                    bodyType: 'Sedan'
                }
            }
        ]
    }
}; 

const  carmodel=(c)=>{
   let {manufacturer}=c;
   let {toyota,...Hondamaruthi}=manufacturer;
   let {Honda,Maruthi}=Hondamaruthi;
   let [Hondamodel]=Honda;
   let{civic,...city}=Hondamodel;
   console.log(city);
 
   let[Maruthimodel]=Maruthi;
   let{Brezza,...Ciaz}=Maruthimodel;
   console.log(Ciaz)
}
carmodel(car)