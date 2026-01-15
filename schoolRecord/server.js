const http = require ('http');
const url = require ('url');
const PORT = 3000;


const {addStudent, getStudentRecord, getStudentRecordById, updateStudentRecordById, deleteStudentRecordById} = require('./studentController');
const server = http.createServer(function(req,res){
    const nUrl = url.parse(req.url, true);
    console.log(nUrl);


    const pathName = nUrl.pathname;
    const reqMethod = req.method;

    if(pathName === '/student' && reqMethod === 'POST'){
        try {
            let body = ''
            req.on('data', (chunks) =>{
                body = body + chunks.toString();
                // body += chunks.toString();
            })
            req.on('end', () =>{
                bodyData = JSON.parse(body)
                const newStudRecord = addStudent(bodyData)
                res.writeHead(200, {'content-type': 'application/json'});
                res.end(JSON.stringify({message: "New Student Added", data: newStudRecord}))
            })
        } catch (error) {
            console.log(error)
            res.writeHead(400, {'content-type': 'application/json'});
            res.end(JSON.stringify({message: "Error", error: error.message}))
        }
    }
    else if(pathName === '/student' && reqMethod === 'GET'){
        try {
            const getAllStudent = getStudentRecord();
            res.writeHead(200, {'content-type': 'application/json'});
            res.end(JSON.stringify({message: "Student Retrieved", data: getAllStudent}))
        } catch (error) {
            res.writeHead(400, {'content-type': 'application/json'});
            res.end(JSON.stringify({message: "Error", error: error.message}))
            console.log(error)
        }
    }
    else if(pathName.startsWith('/student') &&  reqMethod === 'GET'){
        
        try {
            const id = pathName.split('/')[2];
            
            const studentRecord = getStudentRecordById(id);
            if(!studentRecord){
                res.writeHead(404, {'content-type': 'application/json'});
                res.end(JSON.stringify({message: 'Student Record(ID) not found'}));
                return;
            }
            res.writeHead(200, {'content-type': 'application/json'});
            res.end(JSON.stringify({message: 'Student Record retrieved successfully', data: studentRecord}));
       } catch (error) {
            res.writeHead(400, {'content-type': 'application/json'});
            res.end(JSON.stringify({error: 'Invalid JSON format', error: error.message}));
       }  
    }
    
    else if(pathName.startsWith('/students/') && req.method === 'PUT'){  
        try {
            const id =  pathName.split('/')[2];
            let body = "";

        req.on('data', (datachunk) =>{
            body += datachunk.toString();
        });

        req.on('end', ()=> {
            const updateBody = JSON.parse(body);
            const studentRecord = updateStudentRecordById(id, updateBody);

            if(studentRecord === null){
                res.writeHead(404, {'content-type': 'application/json'});
                res.end(JSON.stringify({message: 'Student Record not found'}));
                return;
            }
            res.writeHead(200, {'content-type': 'application/json'});
            res.end(JSON.stringify({message: 'Student Record updated successfully', data: studentRecord}));
        });
       } catch (error) {
            res.writeHead(400, {'content-type': 'application/json'});
            res.end(JSON.stringify({error: 'Invalid JSON format', error: error.message}));
       }   
    }

    //To delete student record
    else if(pathName.startsWith('/students') && req.method === 'DELETE'){
         try {
            const id = pathName.split('/')[2];
            const studentRecord = deleteStudentRecordById(id);
            if(studentRecord === -1){
                res.writeHead(404, {'content-type': 'application/json'});
                res.end(JSON.stringify({message: 'Student Record not found'}));
                return;
            }
            res.writeHead(200, {'content-type': 'application/json'});
            res.end(JSON.stringify({message: 'Student Record deleted successfully'}));
       } catch (error) {
            res.writeHead(400, {'content-type': 'application/json'});
            res.end(JSON.stringify({error: 'Invalid JSON format', error: error.message}));
       }   
    }
    else{
        res.writeHead(400, {'content-type': 'application/json'});
        res.end(JSON.stringify({error: 'Route not found'}));
    }

})
server.listen(PORT, function(){
    console.log(`SERVER is listening at port ${PORT}`)
})