// majorly modified from the "complete example" in the lab doc

const express = require("express");
const fs = require("fs");   

const app = express();
const port = 3000;

app.use(express.static("public")); 

// configure express to access variables in req.body object when submitting forms
app.use(express.urlencoded({ extended: true }));


app.get("/", (req, res) => {
    res.sendFile(__dirname + "/index.html"); 
});

// a POST route (for root) for when the user submits the login form in the req object
app.post("/app", (req, res) => {        //req = request, res = response.

    fs.readFile(__dirname + "/users.json", "utf8", (err, jsonString) => {
        
        if (err) {
            console.log("Error reading file:", err);
            return;
        }

        try {
            // Parse the JSON string into a JavaScript array
            const users = JSON.parse(jsonString);
        
            const submittedEmail = req.body.email; 
            const submittedPassword = req.body.password;
            
            // validating if users actually has submittedEmail and submittedPassword
            if (users.find(user=>
                submittedEmail === user.email 
                && submittedPassword === user.password))
            {
                res.sendFile(__dirname + "/todo.html");     //sending todo.html if valid
            }
            else{  
                res.redirect("/");                          //back to login (inndex.html) page if not - also one of the lab requirements
            }

        } catch (err) {
            console.log("Error parsing JSON:", err);
        }
    });
});


app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});