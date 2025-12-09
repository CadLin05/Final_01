import pool from './utils/connection.js';
import { hashPassword } from '../Controllers/utils/passwords.js';


export const registerUser = async (username,password) => {
    const hashedPassword = await hashPassword(password);

    const [data] = await pool.execute(`INSERT INTO users(username,password) VALUES(?,?)`,[username,hashedPassword]);

    if(data.affectedRows > 0){
        return { idusers: data.insertId, username };
    }else{
        return false;
    }
};








/*export const registerUser = async (username,password) => {
    const hashedPassword = await hashPassword(password);

    const data = await pool.execute(`INSERT INTO users(username,password) VALUES(?,?)`,[username,hashedPassword]);

    if(data[0].affectedRows > 0){
        return true;
    }else{
        return false;
    }
};*/