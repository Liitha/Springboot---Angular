class Customer{
    private firstName: String;
    private lastName: String

    constructor(firstName: String, lastName: String) {
        this.firstName = firstName;
        this.lastName = lastName;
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
