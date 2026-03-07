
const Display = () => {
   let date = new Date();
   let day = (date.getDate());
   let month = (date.getMonth() + 1);
   let year = (date.getFullYear());
   let hour = (date.getHours());
   let time = hour > 12 ? 'Pm' : 'Am';
   let minutes = (date.getMinutes());
   let showdate = `${day}-${month}-${year} ${hour}:${minutes} ${time}`;
   console.log(showdate)
}
Display()