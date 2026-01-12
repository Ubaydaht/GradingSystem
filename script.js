
function calculateSecondary() {
    let score = Number(document.getElementById("score").value);
    let displayGrade = document.getElementById("displayGrade");
    if(score >= 0 && score < 40){
    displayGrade.value = "Your grade is F";
    }else if(score >= 40 && score < 50){
        displayGrade.value = "Your grade is D";
    }else if(score >= 50 && score < 60){
        displayGrade.value = "Your grade is C";
    }else if (score >= 60 && score < 70){
        displayGrade.value = "Your grade is B";
    }else if (score>=70 &&   score <= 100){
        displayGrade.value = "Your grade is A";
    }else{
        displayGrade.value = "Invalid score";
    }
}

function calculatePolytechnics() {
    let NdScore = Number(document.getElementById("NdScore").value);
    let polyGrade = document.getElementById("polyGrade");
    if (NdScore >= 0 && NdScore < 2) {
        polyGrade.value = "Fail"
    }else if (NdScore >= 2 && NdScore < 2.50){
        polyGrade.value = "Pass"
    }else if (NdScore >= 2.50 && NdScore < 3.00){
        polyGrade.value = "Lower Credit"
    }else if (NdScore >= 3 && NdScore < 3.5){
        polyGrade.value = "Upper Credit"
    }else if (NdScore >=3.5  && NdScore <= 4){
        polyGrade.value = "Distinction"
    }else{
        polyGrade.value = "Invalid Score"
    }
}

function calculateTertiary5Points() {
    let Uni5Score = Number(document.getElementById("score").value);
    let Uni5Grade = document.getElementById("displayGrade");
    if (Uni5Score >= 0 && Uni5Score < 1) {
        Uni5Grade.value = "Advise to withdraw"
    }else if(Uni5Score >= 1 && Uni5Score < 1.50) {
        Uni5Grade.value = "Pass"
    }else if(Uni5Score >= 1.50 && Uni5Score < 2.40) {
        Uni5Grade.value = "Third Class"
    }else if(Uni5Score >= 2.40 && Uni5Score < 3.50) {
        Uni5Grade.value = "Second Class Lower"
    }else if(Uni5Score >= 3.50 && Uni5Score < 4.50) {
        Uni5Grade.value = "Second Class Upper"
    }else if(Uni5Score >= 4.50 && Uni5Score <= 5.00) {
        Uni5Grade.value = "First Class Honours"
    }else{
        Uni5Grade.value = "Invalid Score"
    }
}


function calculateTerPoints() {
    let Uni4Score = Number(document.getElementById("score").value);
    let Uni4Grade = document.getElementById("displayGrade");
    if (Uni4Score >= 0 && Uni4Score < 1) {
        Uni4Grade.value = "Advise to withdraw"
    }else if(Uni4Score >= 1 && Uni4Score < 2.00) {
        Uni4Grade.value = "Third Class Honours"
    }else if(Uni4Score >= 2.00 && Uni4Score < 3.00) {
        Uni5Grade.value = "Second Class Honours (Lower Division)"
    }else if(Uni4Score >= 3.00 && Uni4Score < 3.50) {
        Uni4Grade.value = "Second Class Honours (Upper Division)"
    }else if(Uni4Score >= 3.50 && Uni4Score <= 4.00) {
        Uni4Grade.value = "First Class Honours"
    }else{
        Uni4Grade.value = "Invalid Score"
    }
}
