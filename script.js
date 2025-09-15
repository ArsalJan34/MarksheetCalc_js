var English = +prompt("enter english marks");
var Math = +prompt("enter math marks");
var Java = +prompt("enter java marks");
var Python = +prompt("enter python marks");
var Cybersecurity = +prompt("enter cybersecurity marks");
Obtained_marks = English+Math+Java+Python+Cybersecurity;
Total_marks = 500;
Percentage = (Obtained_marks / Total_marks)*100;
if (Percentage > 80 && Percentage < 100){
    alert("You got A Grade")
    alert("Congratulations")
}
else if(Percentage > 70 && Percentage < 80){
    alert("You got B Grade")
    alert("Congratulations")
}
else if(Percentage > 60 && Percentage < 70){
    alert("You got C Grade")
    alert("Congratulations")
}
else if (Percentage > 50 && Percentage < 60){
    alert("You got D Grade")
    alert("You can do better")
}
else if (Percentage < 50){
    alert("You are fail")
}
else if (Percentage > 100){
    alert("You have entered wrong marks")
}
else if(Percentage < 0){
    alert("Yoou have entered wrong marks")
}
else{
    alert("Enter marks again")

}