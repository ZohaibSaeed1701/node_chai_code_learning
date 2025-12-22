import express from "express";
import dotenv from "dotenv"

dotenv.config();

const app = express();

app.get('/', (req, res) => {
    res.send('Hello World'); // yahan res.send properly call ho raha hai
});

app.get('/login', (req, res)=>{

    res.send("Login page");

})

const port = process.env.PORT || 2000;

app.listen(port, () => {
    console.log(`Server is listen on port ${port}`);
});
