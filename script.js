
function calculateSecondary() {
   secScore.value = score;
    if(score >= 0 && score < 40){
    console.log("Your grade is F");
    }else if(score >= 40 && score < 50){
    console.log("Your grade is D");
    }else if(score >= 50 && score < 60){
    console.log("Your grade is C");
    }else if (score >= 60 && score < 70){
    console.log("Your grade is B");
    }else if (score>=70 &&   score <= 100){
    console.log("Your grade is A");
    }else{
    console.log("Invalid score");
    }
}

function calculatePolytechnics() {
    polyScore.value = NdScore;
    if (NdScore >= 0 && NdScore < 2) {
        polyGrade.value = "Fail"
    }else if (NdScore >= 2 && NdScore < 2.50){
        polyGrade.value = "Pass"
    }else if (NdScore >= 2.50 && NdScore < 3.00){
        polyGrade.value = "Lower Credit"
    }else if (NdScore >= 3 && NdScore < 3.5){
        polyGrade.value = "Upper Credit"
    }else if (NdScore >=3.5  && NdScore <= 4){
        polyGrade.value = "Pass"
    }else{
        polyGrade.value = "Invalid Score"
    }

function calculateTertiary5Points() {
    University5Score.value = Uni5Score;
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

function calculateTertiary4Points() {
     University4Score.value = Uni4Score;
    if (Uni5Score >= 0 && Uni5Score < 1) {
        Uni5Grade.value = "Advise to withdraw"
    }else if(Uni5Score >= 1 && Uni5Score < 2.00) {
        Uni5Grade.value = "Third Class Honours"
    }else if(Uni5Score >= 2.00 && Uni5Score < 3.00) {
        Uni5Grade.value = "Second Class Honours (Lower Division)"
    }else if(Uni5Score >= 3.00 && Uni5Score < 3.50) {
        Uni5Grade.value = "Second Class Honours (Upper Division)"
    }else if(Uni5Score >= 3.50 && Uni5Score <= 4.00) {
        Uni5Grade.value = "First Class Honours"
    }else{
        Uni5Grade.value = "Invalid Score"
    }
}}
