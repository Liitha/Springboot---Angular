import { circle } from "./circle";
import { rectangle } from "./rectangle";
import { shape } from "./Shape";



let myCircle = new circle(5,10, 15);
let myRect = new rectangle(5, 10, 2, 1);

//declare using array instead of console
let theShapes: shape[]=[];

// theShapes.push(myShape);
theShapes.push(myCircle);
theShapes.push(myRect);

for(let x of theShapes){
    console.log(x.getinfo());
    console.log(x.calculateArea())
}
