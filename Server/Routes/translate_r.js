//log to db here too
import { executePy } from "../Controllers/translate.js";
import { Router} from "express";
import pool from "../Controllers/utils/connection.js";
import path from "path";
import { fileURLToPath } from "url";
import { saveLastTranslation } from "../Controllers/history.js";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);



const router = Router();

//Post for translation
const TranslatePath = path.join(__dirname, '../../Python/Translate.py');
router.post("/", async(req,res)=>{
    const text = req.body.text || null;
    const targetLang = req.body.targetLang || null;
    if(text && targetLang){
        const translatedText = await executePy (TranslatePath, [text, targetLang]);
        console.log("POST hit:", req.body);
        res.json({ translation: translatedText.trim()});
    }
    else{
        console.log("Bad Request: 'text' and 'targetLang' are required.");
    }
    
    
});

export default router;






//logging to database
    /*if (req.user.id){
        await saveLastTranslation(req.user.id, translatedText.trim());
    }else{
        console.log("User ID wasn't found, so cannot save translation to history.")
    }

    /*const token = localStorage.getItem("token");
    if(token && await loggedIn()){
        console.log("about to save")
        await fetch("http://127.0.0.1:3000/history/save", {
            method: 'POST',
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + token
            },
            body: JSON.stringify({ text: outputText }),
            
        })

    }else{
        console.log("Error with validating token and saving last translation")
    }*/



    //await pool.execute('INSERT INTO translations (idusers, current_translation) VALUES (?,?)',[req.user.id, translatedText.trim()]); // will work after login and jwt made