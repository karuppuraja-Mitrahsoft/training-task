const stock = {
	pencil: {
		name: 'natraj',
        type: ['HB', '2H', 'H'],
        rate: [3, 5, 5],
        available_stock: 250
    },
    note_book: {
        name: 'class mate',
        type: ['long size', 'king size'],
        rate: [35, 20],
        available_stock: 500
    }
};
const newstock={
    rate1:[6,10],
    type1:['small size', 'ruled', 'un ruled']
}
 let {pencil,note_book}=stock;
 let {rate} = pencil;
 let {rate1}=newstock;
 let {type}=note_book;
 let{type1}=newstock;
 let comanrate =[...rate,...rate1];
 let comantype =[...type,...type1];
 let resultrate={...pencil,rate:comanrate}
 let resulttype={...note_book,type:comantype}
 let total ={resultrate,resulttype};
console.log(total)
 




