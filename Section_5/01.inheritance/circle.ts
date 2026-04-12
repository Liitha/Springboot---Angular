import { shape } from "./Shape";

export class circle extends shape{

    public area: Number = 0;
    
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

    calculateArea(): string {
        this.area = 2 * Math.PI *this.radius
        return this.area.toString();
    }

    
}