// for(let i=0; i<5;i++){
//     console.log(i);
// }

//---

let reviews: number[] =[1,2,3];
let total: number = 0;

for(let i=0; i<reviews.length; i++){
    const value = reviews[i];
    if(value !== undefined){
    console.log(value);
    total += value;
    }
}

let average= total/ reviews.length;
console.log(` total average ${average}`);


