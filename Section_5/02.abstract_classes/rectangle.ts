import { shape } from "./Shape";

export class rectangle extends shape{
    
    calculateArea(): number {
        return this.width * this.length;
    }
    // private width;
    // private length;

    constructor(theX: number, theY: number, private width: number,private length: number){
        super(theX, theY);
    }

    public setwidth(value: number){
        this.width= value;
    }
    public getwidth(): number{
        return this.width;
    }

    public setlength( value: number){
        this.length= value;
    }
    public getlength(): number{
        return this.length;
    }

    getinfo(): string {
        return super.getinfo() + ` width = ${this.width} and length = ${this.length}`
    }
}