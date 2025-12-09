import { verifyJWT } from "../Controllers/utils/jwt.js";

//is going to check if they are logged in pretty much i guess 
export const authenticate = async(req, res, next) => { //next is function call that passes onto next middleware or to function if no more middleware
    //grab token
    const authHeader = req.headers.authorization;
    if (authHeader){
        const token = authHeader.split(' ')[1];
        if(token && token.length > 0){
            const payload = await verifyJWT(token)
            
            if(payload){
                req.user = payload;
                next();
            }else{
                return res.status(401).send('Invalid or expired token');
            }
        }else{
            return res.status(400).send("You may not be logged in.");
        }
    }else{
           return res.status(400).send("You may not be logged in.");
    }
}