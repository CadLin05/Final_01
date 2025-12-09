import pool from './utils/connection.js';
//want to put history handling here, save last 3 translations
//translation history will have its own area in html2
// going to have both last and current translation to be posted to the respective spots, client side will retrieve from it 


//messenger for translation history, once translated these functions are applied for the routes
//maybe save for one of last

//posts

//this might work 
export const saveLastTranslation = async (id, translation) => {
    
    if (!id) {
        console.log("User ID not found");
        return;
    }

    if (!translation) {
        console.log("No translation to save");
        return;
    }
    //switching current to last, TEST!!!!!
    await pool.execute(`UPDATE translations SET last_translation = current_translation WHERE idusers = ?`,[id]);

    //current translation
    const values = [translation, id];
    const query = `INSERT INTO translations (current_translation, idusers) VALUES (?, ?) ON DUPLICATE KEY UPDATE current_translation = VALUES(current_translation)`;

    try {
        await pool.execute(query, values);
        console.log("Saved last");
    } catch (error) {
        console.error("Error saving translation:", error);
    }
 
}

//gets


export const getLastTranslationById = async(id) => {
    
    const query = `SELECT last_translation FROM translations WHERE idusers = ?`
    const [rows] = await pool.execute(query,[id]);
    if (rows.length > 0){
        return rows[0].last_translation;
    }else{
        return null;
    }
}

   /*try {
    const [rows] = await pool.execute(
      "SELECT input_text, translated_text, target_lang, created_at FROM translations WHERE user_id = ? ORDER BY created_at DESC",
      [req.user.id]
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Could not fetch history" });
  }
});*/