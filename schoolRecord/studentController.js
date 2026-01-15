const {readStudentFile, writeStudentFile} = require('./readWriteController');
const {performance} = require('./computation')
const {v4: uuidv4} = require('uuid');

function addStudent(data){
    const {studentName, courseScore} = data;
    const result = performance(courseScore);

    const newStudentRecord = {
        id: uuidv4(),
        studentName,
        courseScore,
        result
    };

    const readStudentRec = readStudentFile()

    readStudentRec.push(newStudentRecord)
    writeStudentFile(readStudentRec)
    return newStudentRecord
}

function getStudentRecord(){
    const readStudentRec = readStudentFile();
    return readStudentRec;
}

function getStudentRecordById(id){
    try {
        const readStudentRec = readStudentFile();
        
        const studentRecord = readStudentRec.find((stu) => stu.id === id);
        
        return studentRecord;

    } catch (error) {
    return error;
  } 
}

function updateStudentRecordById(id, studentUpdatedData){
    const readStudentRec = readStudentFile();
   
   
    const studentsIndex = readStudentRec.findIndex((stu) => stu.id === id);
    
    if(studentsIndex === -1) return null; 

    const {studentName, courseScore} = studentUpdatedData;
    

    if(studentName) {
        readStudentRec[studentsIndex].studentName = studentName;
    }

    if(courseScore) {
        const result = performance(courseScore);
        readStudentRec[studentsIndex].courseScore = courseScore;
        readStudentRec[studentsIndex].result = result;
    }
    
    writeStudentFile(readStudentRec);
    return readStudentRec[studentsIndex];
}

function deleteStudentRecordById(id){
    try {
        // Reads tudent file
        const readStudentRec = readStudentFile();
    
        // Finds the student index in the array using the method findIndex 
        const studentRecordIndex = readStudentRec.findIndex((stu) => stu.id === id);

        // if the index was not found return -1
        if(studentRecordIndex === -1) return -1
        
        // Splice method(Array method) to remove the student record found at the index
        readStudentRec.splice(studentRecordIndex, 1);

        writeStudentFile(readStudentRec);

        return readStudentRec;
    } catch (error) {
        return error;
    }
}


module.exports = {addStudent, getStudentRecord, getStudentRecordById, updateStudentRecordById, deleteStudentRecordById}