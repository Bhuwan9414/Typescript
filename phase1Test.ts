// function printName(name: string): void {
//     console.log(name);
// }

// const result = printName("Alex");

// console.log(result);


// const isAdult = (age: number): boolean => {
//     return age >= 18;
// };
// console.log(isAdult(34));

// 9 : 

// function calculatePrice(price: number, quantity: number): number{

//     return price * quantity

// }

// console.log(calculatePrice(2,2));


// let isEligible = (age: number): boolean => {

//     return age>=18

// }

// console.log(isEligible(54));


// const createUser = (name: string, email?: string, role: string = "user"): {} => {

//     return {
//         name, email, role
//     }

// }

// console.log(createUser("bhuwan", "afdsf", "sdas"));



interface product {
    id: number,
    name: string,
    price: number,
    inStock: boolean
}

const productArr: product[] = [

    {
        id: 1,
        name: "soap",
        price: 20,
        inStock: true
    },
    {
        id: 2,
        name: "scrubber",
        price: 23,
        inStock: false
    },
    {
        id: 3,
        name: "tea",
        price: 20,
        inStock: true
    }


]

// productArr.forEach(product => {
//     console.log(product);
// })

function calculateInventory(productArr: product[]): number{

    let inventory = 0;
    productArr.forEach(element => {
        inventory+=element.price;
    });

    return inventory
}

const ans = calculateInventory(productArr);
console.log(ans);

function findProduct(id: number, productArr: product[]){

    return productArr.find(product=> product.id === id);

}

const temp = findProduct(1, productArr);
console.log(temp);

1. 
// type annotation is when we provide the type for the variable or anything we are declaring or returning
// type inference is when we dont provide any type for anything and the type is automatically configured

2. 
// this will throw an error becoz we are passnig an strign to a number type variable whihc ts does not allow

3. 
// void does not return anything and where as number return a value of type number

// 4. optional parameters are the ones whihc are optional and it does not matter if we provide or not 
//  default parameters are the values that are used as default ones when no values is passed to those variables

// 6. this will thow an error becoz again we are going against teh type 

// 7. yes this code is valid and the first output will be 100 and next will be 500

