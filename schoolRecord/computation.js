// const score = {
//     javascript: [40,20,30,50],
//     dataBase: [60, 30, 50,70],
//     html: [20,70,50,30],
//     css: [90,0,20],
// }


//iterate through courses and calculate total score
function calTotalScore(courses){
    let result = [];
    let total = 0 //start total at
    let numberOfTest = 0;
    let arrNumberOfTest = [];
    const courseScore = Object.values(courses)
    // console.log(courseScore);
    const courseLength = courseScore.length
    // console.log(courseLength);
   
    for(let i = 0; i < courseLength; i++){
        numberOfTest = courseScore[i].length
        for(let j =0; j< numberOfTest; j++){
            total = total + courseScore[i][j]
        }
        arrNumberOfTest[i] = numberOfTest;
        result[i] = total;
        total = 0
    }
    return {"_total": result,  "_numberofTest":arrNumberOfTest};
}
 
 
 
function calAverageScore(_score){
    const {_total,_numberofTest} = calTotalScore(_score)
    let totalAverage = [];
    let average = 0;
 
    for(let i = 0; i < _total.length; i++){
        average = Number((_total[i] / _numberofTest[i]).toFixed(1))
        totalAverage[i] = average
    }
 
    return totalAverage
};
 
 
function gradeAverageScore(_aveScore){
    const _totalAverage = calAverageScore(_aveScore)
    let arrGrade = [];
    let grade = "";
 
    for(let j = 0; j < _totalAverage.length; j++){
        if(_totalAverage[j] >= 90){
            grade = "A";
        }else if(_totalAverage[j] >= 80){
            grade = "B";
        }else if(_totalAverage[j] >= 60){
            grade = "C";
        }else if(_totalAverage[j] >= 50){
            grade = "D";
        }else if(_totalAverage[j] >= 30){
            grade = "E";
        }else{
            grade = "F";
        }
    arrGrade[j] = grade;
    }
 
    return arrGrade;
}

function performance(overall){
    const {_total} = calTotalScore(overall);
    const average = calAverageScore(overall);
    const grade = gradeAverageScore(overall);
    
    const result = {}
    const courseNames = Object.keys(overall)
    for (let i = 0; i < courseNames.length; i++){
        let courseName = courseNames[i]
        result[courseName] = {
            total: _total[i],
            average: average[i],
            grade: grade[i]
        }
    }
    return result
}


// calTotalScore(score);
// console.log(calTotalScore(score));
 
// calAverageScore(score);
// console.log(calAverageScore(score));
 
// gradeAverageScore(score);
// console.log(gradeAverageScore(score));

// performance(score);
// console.log(performance(score))

module.exports = {performance}
 