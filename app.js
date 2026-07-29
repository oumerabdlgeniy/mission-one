// Practical Mission Build a Student Grade Calculator Requirements Create at least 8 reusable functions. Use arrow functions where appropriate. Use callback functions. Use default parameters. Use rest parameters. Return calculated values. Display results in the browser console. Organize your code with meaningful function names
// function addStudent(name,age){
// const student={
//     name:"abdu",
//     Id:12

// } 
// }


// function addScores(...scores){

// return scores
// }
// const studentscores=addScores(80,90,100,75,83)

// function calculateTotal(scor){
// let total=0;
// for(let i=0;i<scor.length;i++)
// {
//     total+=scor[i]
// }
// return total
// }
//  const tot=calculateTotal(studentscores)
//  console.log(tot)

// function calculateAverage(){
//  let average=(tot/studentscores.length)
// return average
// }
// const avg=calculateAverage()
// console.log(avg)
// // function calculateGrade(){}
// // function isPassed(){}
// // function displayResult(){}
// // function processStudent(){}
// 1. Add Student
function addStudent(name, age = 18) {
    return {
        name,
        age
    };
}

// 2. Add Scores (Rest Parameter)
function addScores(...scores) {
    return scores;
}

// 3. Calculate Total
function calculateTotal(scores) {
    let total = 0;

    for (let i = 0; i < scores.length; i++) {
        total += scores[i];
    }

    return total;
}

// 4. Calculate Average (Arrow Function)
const calculateAverage = (total, scores) => {
    return total / scores.length;
};

// 5. Calculate Grade
function calculateGrade(average) {
    if (average >= 90) {
        return "A";
    } else if (average >= 80) {
        return "B";
    } else if (average >= 70) {
        return "C";
    } else if (average >= 60) {
        return "D";
    } else {
        return "F";
    }
}

// 6. Check Pass (Arrow Function)
const isPassed = (average) => {
    return average >= 50;
};

// 7. Display Result
function displayResult(student, total, average, grade, passed) {
    console.log("Student Name:", student.name);
    console.log("Age:", student.age);
    console.log("Total:", total);
    console.log("Average:", average);
    console.log("Grade:", grade);
    console.log("Passed:", passed);
}

// 8. Callback Function
function processStudent(student, callback) {
    callback(student);
}

// ----------------------
// Main Program
// ----------------------

const student = addStudent("Abdulgeni", 22);

const studentScores = addScores(80, 90, 75, 95, 88);

const total = calculateTotal(studentScores);

const average = calculateAverage(total, studentScores);

const grade = calculateGrade(average);

const passed = isPassed(average);

processStudent(student, function (student) {
    displayResult(student, total, average, grade, passed);
});
