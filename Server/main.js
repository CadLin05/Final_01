import express from "express";
import translateHandler from "./Routes/translate_r.js";
import historyHandler from "./Routes/history_r.js";
import usersHandler from "./Routes/users_r.js";
import path from "path";
import cors from "cors";
const app = express();




app.use(express.json());
app.use(cors());




//handlers
app.use("/translate", translateHandler);
app.use("/history", historyHandler);
app.use("/users", usersHandler)




//static
//root
const dirname = path.resolve();
app.use(express.static(path.join(dirname, "public")));



app.use((req, res, next) => {
    res.setHeader("Content-Security-Policy", "default-src 'self' 'unsafe-inline' 'unsafe-eval' http://127.0.0.1:*");
    next();
});



app.use((req, res) => {
    res.sendFile(path.join(dirname, "public/html/index.html"));
});

app.use((req, res, next) => {
    console.log("Request received:", req.method, req.url);
    next();
});



//testing
app.get("/test", (req, res) => res.send("Server is working!"));
app.get("/ping", (req, res) => res.send("pong"));






const PORT = 3000;

app.listen(PORT, "127.0.0.1", () => console.log(`Server running on http://127.0.0.1:${PORT}`));





/*app.listen(3000, ()=>{
    console.log("Server started on port 3000");
});*/
