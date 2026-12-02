// // 1. an interface defines an type of object it solves the problem where we have to repeatedly define teh variable types in the object 
// // 2. optional property is the prop which we may or may not provide as an argument to the variable but readonly property can only be declared once and then it cant be reassigned a new value
// // 3.  i forget this
// // 4. an interface cant represent unions and other types but type aliases can
// // 5. no typescript does validate that data at runtime we have to use zod validation for that

// // 6. email is missing as an argument

// // interface User {
// //     id: number;
// //     name: string;
// //     email: string;
// // }

// // const user: User = {
// //     id: 1,
// //     name: "Alex",
// //     email: "alex@gmail.com"
// // };

// // 7. changing the id is incorrect becoz we cant change a property which is readonly

// // 8. we are using a status value that does not exist '

// // 9. 

// // 10. no thsi is not valid becoz we havent passed name

// // 11. 

// interface User {
//     id: number,
//     name: string,
//     email: string,
//     age: number,
//     role: "admin" | "user";
// }

// const users : User []= [

//     {
//         id: 1,
//         name: "bhuwan",
//         email: "bhudfdsfds",
//         age: 21,
//         role: "admin"
//     },
//     {
//         id: 2,
//         name: "asdas",
//         email: "sfds",
//         age: 21,
//         role: "user"
//     }

// ]

// function getAdmins(users : User[]){

//     for(let i=0;i<users.length;i++){
//         if(users[i].role === "admin"){
//             console.log(users[i]);
            
//         }
//     }

// }

// getAdmins(users);

// interface Employee{

//     id: number,
//     name: string,
//     salary: number

// }

// interface Developer extends Employee{

//     skills : [],
//     experience: number

// }

// const developers : Developer[] = {

//     {
//         id: 1,
//         name: "bhuwan",
//         salary: 2000,
        
//     }

// }


// 1.
// an interface is a structure we define for objects with defined types of the variables in it
// an interface works with extends

// type 
//  it is also an structure of objects we define by defining types
// its uses &


// 2. 
// optional : these are the props that are optional to pass as arguments
// readonly : these are the props that can only be readed not writable

// 3.
// union is like options we have from which we can use the value not other than that
// & is a combination of different objects whihc we use in types

// 4. we use extends in interface to inherit the props of the parent interface in child interface and in the child interface we can define new props

// 5. email is not initialized any value and we cant change the id becoz its readonly

// 6. there is union used which allows us to only use any one from both values not any kind of third

// 7. no this isnt valid becoz we havent initialize any strign array in hte admin object

// 8. 
interface User {

    id: number,
    name: string,
    email: string

}

interface Admin extends User {

    permissions: string[]

}

const admin : Admin = {

    id: 1,
    name: "bhuwan",
    email: "sdfdsf",
    permissions: ["admin"]

}


function findUser(id: number | string): number | string{

    return id;

}

console.log(findUser("sdfds"));


type PersonalDetails = {
    name: string;
    age: number;
};

type EmploymentDetails = {
    company: string;
    salary: number;
};

const Employee : PersonalDetails & EmploymentDetails = {

    name: "bhuwan",
    age: 23,
    company: "terragrit",
    salary: 20000

}

console.log(Employee);

interface workoutSet {

    reps: number,
    weight: number,
    completed: boolean

}

interface Exercise {

    id: number,
    name: string,
    sets: workoutSet[]

}

interface Workout {
    
    id: number,
    title: string,
    exercises: Exercise[]

}

const workout: Workout = {
    id: 1,
    title: "Push Day",
    exercises: [
        {
            id: 101,
            name: "Bench Press",
            sets: [
                {
                    reps: 12,
                    weight: 40,
                    completed: true
                },
                {
                    reps: 10,
                    weight: 50,
                    completed: false
                }
            ]
        },
        {
            id: 102,
            name: "Shoulder Press",
            sets: [
                {
                    reps: 10,
                    weight: 20,
                    completed: true
                }
            ]
        }
    ]
};

console.log(workout);


function calculateVolume(workout: Workout): number {
  let sum = 0;

  for (let j = 0; j < workout.exercises.length; j++) {
    const exercise = workout.exercises[j];

    for (let k = 0; k < exercise.sets.length; k++) {
      const set = exercise.sets[k];
      sum += set.weight * set.reps;
    }
  }

  return sum;
}

console.log(calculateVolume(workout));


function findExercise(workout: Workout, id: number){

    return workout.exercises.find((exercise) => exercise.id === id);

    // if(exercise){
    //     return exercise;
    // }
    // return undefined;

}

console.log(findExercise);
