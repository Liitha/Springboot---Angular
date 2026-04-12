import { cricketClass } from "./cricketClass";
import { golfClass } from "./golfClass";
import type { main } from "./main";

let mygolf = new golfClass();
// console.log(mygolf.getDialyWorkout());


let myCricket = new cricketClass();
// console.log(myCricket.getDialyWorkout());

let theCoaches: main[] = [];

theCoaches.push(mygolf);
theCoaches.push(myCricket);

for(let tempCoach of theCoaches){
    console.log(tempCoach.getDialyWorkout())
}