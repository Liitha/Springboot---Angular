import { shape } from "./Shape";

export class circle extends shape{

    calculateArea(): number {
        return Math.PI * Math.pow(this.radius,2);
    }
    constructor(theX: number, theY:number, private radius: number){
        super(theX, theY)
    }

    public getradius(): number {
        return this.radius;
    }
    public setradius(value: number) {
        this.radius = value;
    }

    getinfo(): string {
        return super.getinfo() + ` radius =${this.radius}`
    }

    
}