const id =document.getElementById("id");
const submit= document.getElementById("b1");
const p =document.getElementById("p");
let age;
submit.onclick = function(){
    age = id.value;
    age= Number(age);
  if( age < 18 ){
    p.textContent ="You cant vote ( your age is below 18)!";
  }
   else{
    p.textContent =" You have successfully voted !";
   }
}
