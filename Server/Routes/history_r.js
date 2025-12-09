import { Router } from 'express';
import { verifyJWT } from '../Controllers/utils/jwt.js';
import { getLastTranslationById} from '../Controllers/history.js';
import { saveLastTranslation } from '../Controllers/history.js';
import { authenticate } from '../Middleware/authentication.js';
const router = Router();

router.get("/last", authenticate, async(req,res)=>{
    try{
        const lastTranslation = await getLastTranslationById(req.user.id);
        res.json({ lastTranslation });
    }catch(err){
        console.error("Error finding last translation:", err);
        return res.status(500).json({ error: err.message });
    }

});

router.post("/save", authenticate, async(req,res)=>{
    console.log("inside of save route now...")
    const id = req.user.id
    const translation = req.body.text;
    console.log("saving translation for user: ", id);
    try{
        await saveLastTranslation(id, translation)
        res.json({success:true});
    }catch(err){
        console.log("Error saving translation to history")
        res.status(500).json({ error: err.message });
    }
})

export default router;