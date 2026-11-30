// 1. an interface defines an type of object it solves the problem where we have to repeatedly define teh variable types in the object 
// 2. optional property is the prop which we may or may not provide as an argument to the variable but readonly property can only be declared once and then it cant be reassigned a new value
// 3.  i forget this
// 4. an interface cant represent unions and other types but type aliases can
// 5. no typescript does validate that data at runtime we have to use zod validation for that

// 6. email is missing as an argument

// interface User {
//     id: number;
//     name: string;
//     email: string;
// }

// const user: User = {
//     id: 1,
//     name: "Alex",
//     email: "alex@gmail.com"
// };

// 7. changing the id is incorrect becoz we cant change a property which is readonly

// 8. we are using a status value that does not exist '

// 9. 

// 10. no thsi is not valid becoz we havent passed name

// 11. 

interface User {
    id: number,
    name: string,
    email: string,
    age: number,
    role: "admin" | "user";
}

const users : User []= [

    {
        id: 1,
        name: "bhuwan",
        email: "bhudfdsfds",
        age: 21,
        role: "admin"
    },
    {
        id: 2,
        name: "asdas",
        email: "sfds",
        age: 21,
        role: "user"
    }

]

function getAdmins(users : User[]){

    for(let i=0;i<users.length;i++){
        if(users[i].role === "admin"){
            console.log(users[i]);
            
        }
    }

}

getAdmins(users);

interface Employee{

    id: number,
    name: string,
    salary: number

}

interface Developer extends Employee{

    skills : [],
    experience: number

}

const developers : Developer[] = {

    {
        id: 1,
        name: "bhuwan",
        salary: 2000,
        
    }

}