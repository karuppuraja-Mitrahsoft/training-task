const employee = {
	name: 'ajay',
	age: 26,
	designation: 'software engineer',
	email: 'sr@gmail.com'
};
let updateemail = {
    ...employee,email:'sr@mitrahsoft.com'
}
console.log(updateemail)