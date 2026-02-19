import { circle } from "./circle";
import { shape } from "./Shape";

let myShape = new shape(10, 15);
// console.log(myShape.getinfo())

let myCircle = new circle(5,10, 15);
// console.log(myCircle.getinfo())

//declare using array instead of console
let theShapes: shape[]=[];

theShapes.push(myShape);
theShapes.push(myCircle);

for(let x of theShapes){
    console.log(x.getinfo());
}
