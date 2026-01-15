const fs = require('fs')

function readStudentFile(){
    const studentRecord = [];
   try {
    if(!fs.existsSync('./student.txt')) return studentRecord;  // checks if file exist, if its doesn't its return or gives back an empty array.
   
    const studentData = fs.readFileSync('./student.txt','utf8');
    if(studentData){
        return JSON.parse(studentData);
    }
    else{
        return studentRecord
    }
   } catch (error) {
        console.log(error.message);
        return studentRecord;
   }
}

// readStudentFile()

function writeStudentFile(studentRecord){
    try {
        fs.writeFile('student.txt', JSON.stringify(studentRecord,null,2), function(err){
        if(err){
            console.log(err)
        }
        console.log("Student written successfully")
    } )
    } catch (error) {
        console.log(error);
    }
}
// writeStudentFile()

module.exports = {readStudentFile, writeStudentFile}