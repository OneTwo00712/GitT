// let getname=function(){
//     return "hey yo";
// }
// console.log(getname());

// function getname(name){
//     return name;
// }
// console.log(getname("One Wah"))

// let getname=name=>name;
// console.log(getname("Hi"));

// let numbers=[
//     "one",
//     "two",
//     "three"
// ]
// // foreach 
// // map
// let filtered=numbers.map((name)=>{
//     return "shi "+ name; 
// })
// console.log(filtered);

// function constructor 

function person(name,age,married){
    this.name=name;
    this.age=age;
    this.married=married;
}
let person1=new person("kiwi",23,true)
console.log(person1);