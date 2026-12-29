// console.log('kya haal');

// // function deceleration
// function run(){
//     console.log('running');
// }

// //function call or invoke
// run();



// //Named function assignment
// let stand=function walk(){
//     console.log('walking');
// };

// //Anonymous function assignment
// let stand2=function(){
//     console.log('walking');
// };

// stand();

// let jump =stand;

// jump();

// stand2();



// let x=1;
// x='a';

// console.log(x);

// function sum(a,b){
//     return a+b;
// }

// //console.log(sum(1,2));
// //console.log(sum(1));
// //console.log(sum());
// //console.log(sum(1,2,3,4,5));



// // Rest operator

// function sum(num, value, ...args){
//     console.log(args);
// }

// sum(1,2,3,4,5,6);



//Default Parameters

// function interest(p,r=6,y=9){
//     return p*r*y/100;
// }



//GETTER SETTER

//getter -> access properties
//setter -> change or mutate properties

//console.log(interest(1000,undefined,8));

// let person={
//     fName : 'Love',
//     lName : 'Babbar',
//     get fullName(){
//     return `${person.fName} ${person.lName}`;
//    },
// set fullName(value){
//     if(typeof value !== String){
//         throw new Error("You have not sent a string");
//     }
//     let parts=value.split(' ');
//     this.fName=parts[0];
//     this.lName=parts[1];
// }
// };

// //console.log(person);

// // issue -> read only function hai ye

// console.log(fullName());

// try{
//     person.fullName=true;
// }
// catch(e){
//     alert(e);
// }



// scopes

// {
//     var a=5;
// }
// console.log(a);

// function walk(){
//     var a=5;
// }

// console.log(a);

// for(var i=0; i<10; i++){

// }
// console.log(i);

// if(true){
//     var a=5;
// }
// console.log(a);

// function a(){
//     const ab=5;
// }
// const ab=5;
// function b(){
//     const ab=5;
// }