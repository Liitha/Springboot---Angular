class Customer{
    private firstName: String;
    private lastName: String
    private count: Number;

    constructor(firstName: String, lastName: String, count: Number) {
        this.firstName = firstName;
        this.lastName = lastName;
        this.count = count;
    }

    public setcount(count: Number):void{
        this.count=count;
    }

    public getcount(): Number{
        return this.count;
    }

    public setfirstName(firstName: String): void{
        this.firstName=firstName;
    }

    public getfirstName(): String{
        return this.firstName;
    }

    public setlastName(value: String): void{
        this.lastName= value;
    }

    public getlastName(): String{
        return this.lastName;
    }
}

    let myCustomer = new Customer("martin", "dixon");

    console.log(myCustomer.getfirstName())   // Added ()
    console.log(myCustomer.getlastName())    // Added ()




// export {}; // Makes this file a module to avoid global scope conflicts    
