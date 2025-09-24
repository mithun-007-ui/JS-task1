let num = 50
let marks = Number(num);                  
let grade;

switch (true) {
    case (marks>= 90 && marks<= 100):
        grade = "A";
        break;
    case (marks>= 75 && marks<= 89):
        grade = "B";
        break;
    case (marks>= 50 && marks<= 74):
        grade = "C";
        break;
    case (marks<50):
        grade = "Fail";
        break;
    default:
        grade = "Invalid Marks";
}

console.log("Grade:", grade);
