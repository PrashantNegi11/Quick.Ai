import { pool } from "../configs/db.js";

export const getUserCreations = async (req,res) =>{
    try {
        const {userId} = req.auth();

        const creations = await pool.query(`SELECT * FROM "Creations" WHERE user_id = $1 ORDER BY created_at DESC`,[userId]);

        res.json({
            success : true,
            creations: creations.rows
        });

    }catch (err){
        res.json({
            success: false,
            message: err.message
        })
    }
}

export const getPusblishedCreations = async (req,res) =>{
    try {

        const creations = await pool.query(`SELECT * FROM "Creations" WHERE publish = true ORDER BY created_at DESC`);

        res.json({
            success : true,
            creations: creations.rows
        });
        
    }catch (err){
        console.error("getPublishedCreations error:", err);

        res.json({
            success: false,
            message: err.message
        })
    }
}

export const toggleLikeCreations = async (req,res) =>{
    try {
        const {userId} = req.auth();
        const {id} = req.body;

        if (!id) {
            return res.status(400).json({
                success: false,
                message: "Creation ID is required"
            })
        }

        const result = await pool.query(
            `UPDATE "Creations"
             SET likes = CASE
                 WHEN $1 = ANY(likes) THEN array_remove(likes, $1)
                 ELSE array_append(likes, $1)
             END
             WHERE id = $2
             RETURNING likes`,
            [userId, id]
        );

        if (result.rowCount === 0) {
            return res.status(404).json({
                success: false,
                message: "Creation not found"
            });
        }

        res.json({
            success : true,
            message: result.rows[0].likes.includes(userId) ? "Creation liked" : "Creation unliked"
        });
        
    }catch (err){
        res.json({
            success: false,
            message: err.message
        })
    }
}