import { Router } from 'express';
import { validatePassword, verifyPassword } from '../Controllers/utils/passwords.js';
import { registerUser} from '../Controllers/users.js';
import { generatejwt } from '../Controllers/utils/jwt.js';
import { getUserByUsername } from '../Controllers/utils/user_query.js';
const router = Router();

//register
router.post("/register", async (req,res) => {
    const username = req.body.username || null;
    const password = req.body.password || null;

    if(username && password){
        const exist = await getUserByUsername(username);
        if(!exist){
            if(validatePassword(password)){
                const created = await registerUser(username,password);
                console.log("user created: ", created)
                if(created){
                    //res.send(`The user, ${username} was created successfully`);
                    const token = await generatejwt({ id: created.idusers, username: created.username});
                    return res.status(201).json({
                        success: true,
                        token,
                        user: { id: created.idusers, username: created.username }
                    });
                }else{
                    console.log("something went wrong while creating user account")
                }
            }else{
                res.status(400).json({success: false, message: `Your provided password does not match the complexity requirements`});
            }
        }else{
            res.status(400).json(({success: false, message:`An account with that username already exists` }));
        }
    }else{
        res.status(400).json(({success:false, message: `PLease provide all the required data for registering`}));
    }
});

//login route
router.post("/login", async(req,res)=>{
    const username = req.body.username || null;
    const password = req.body.password || null;
  

    if(username && password ){
        const exist = await getUserByUsername(username);
        if(exist){
            //verify password
             const matches = await verifyPassword(exist.password, password); // just "password since passed in above"
            if(matches){
                //Need to generate JWT 
                const token = await generatejwt({id: exist.idusers, username: exist.username});
                return res.json({success: true, token, user: {id: exist.idusers, username:exist.username}});
            }else{
                return res.status(401).json({ success: false, message: "Invalid username or password" });
            }
            }else{
                return res.status(401).json({ success: false, message: "Invalid username or password" });
            }
            }else{
                return res.status(400).json({ success: false, message: "Please provide username and password" });
            }
});

//logout
router.post("/logout", (req, res) => {
  
  return res.json({ success: true, message: "Logged out" });
});
export default router;