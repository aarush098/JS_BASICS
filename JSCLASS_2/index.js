console.log('chaliye shuru karte hai');

// object create
let rectangle={
    length: 1,
    breadth:2,

    draw: function(){
        console.log('drawing rectangle');
    }
};

// factory function

// function createRectangle(len, bre){
//     return rectangle={
//     length: len,
//     breadth: bre,

//     draw: function(){
//         console.log('drawing rectangle');
//     }
//   };
// }

// let rectangleObj1=createRectangle(5,4);
// let rectangleObj2=createRectangle(2,3);
// let rectangleObj3=createRectangle(7,9);

//Camelcase -> numberOfStudents
//constructor function -> Pascel Notation -> first letter of every word is capital -> NumberOfStudents
function rectangle(){
    this.length=1;
    this.breadth=2;
    this.draw=function(){
        console.log('drawing');
    }
}

//object creation using constructor function
let rectangleObject=new rectangle();

rectangleObject.color='Yellow';
console.log(rectangleObject);

delete rectangleObject.color;

// rectangle.length;
// rectangle.breadth;

// rectangle.draw();

// let rectangle1={
//     length: 1,
//     breadth:2,

//     draw: function(){
//         console.log('drawing rectangle');
//     }
// };

// let rectangle2={
//     length: 1,
//     breadth:2,

//     draw: function(){
//         console.log('drawing rectangle');
//     }
// };