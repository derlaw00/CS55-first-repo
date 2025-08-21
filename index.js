//cs55 week1

//use http package from node.js
let myhttp = require("http");

//after creating http use createServer to make server
let myserver = myhttp.createServer(
    function(myRequest, myResponse){
        console.log( myRequest.url );

        let myText;
        if(myRequest.url === '/hellothere'){
            myText = "General Kenobi...";
        }
        else if(myRequest.url ==='/test'){
            myText = "yes this is working";
        }
        else if(myRequest.url === '/git'){
            myText = "first time using git!";
        }
        else{
            myText = "huh?";
        }
        //writeHead creates an response header
        //first argue is status code (like error 404), second is called a mimetype 
        myResponse.writeHead(200,{"Content-Type":"text/plain"});

        //end returns some data and closes the response
        myResponse.end(myText + '\n');
    }
);


//asking http package to listen for user accessing the page
//takes 2 arguements, the protocol and the ip address. Looks for this specific ip and port
myserver.listen(8080, "127.0.0.1");

//in terminal do "node FILENAME.js" to run server