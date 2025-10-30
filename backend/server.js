import express from 'express';
import cookieParser from 'cookie-parser';
import csurf from 'csurf';
import cors from 'cors';

const app = express();
app.use(cookieParser());
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

// aktivera cors så att react kan prata med servern
app.use(cors({
    origin: "http://localhost:5173", 
    credentials: true           // viktigt för att cookies ska skickas
}));

// skapa csrf-skyddet, baserad på cookies
const csrfProtection = csurf({ cookie: true });

// endpoint för att hämta en csrf-token
app.get("/csrf-token", csrfProtection, (req, res) => {
    res.send(req.csrfToken());
    console.log("kom hit");
});

// exempel på skyddat POST-anrop
app.post("/add-item", csrfProtection, (req, res) => {
    console.log("add item");
    
    console.log("Received Data: ", req.body.data);
    res.send("Data mottagen, CSRF-token verifierad.");
});

app.listen(3000, () => {
    console.log('Server running on localhost 3000');
});