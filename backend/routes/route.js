import Router from 'express';
import pool from '../db.js';


const router = Router();

router.post("/", async (req, res) => {
    try {
        const {description, completed} = req.body;
        const newTodo = await pool.query(
            "INSERT INTO todo (description, completed) VALUES ($1, $2) RETURNING *",
            [description, completed || false]
        );
        res.json(newTodo.rows[0]);
    }

    catch (err) {
        console.log(err.message);
        res.status(500).send("server error");
    }
});
router.get('/' , async (req, res) => {
    try {
    const getalltodos = await pool.query(
        "SELECT * FROM todo"
    )
    res.json(getalltodos.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('server error');

    }
});

router.put('/:id' , async(req, res) => {
    try {
    const {id} = req.params;
    const {description, completed} = req.body;
    await  pool.query("UPDATE todo SET description = $1, completed = $2 WHERE todo_id = $3 RETURNING *",
    [description, completed, id]);
        res.json("todo has been updated");
    }
    catch (err) {
        console.error(err.message);
        res.status(500).send("server error");

    };
});

router.delete('/:id' , async(req, res) => {
    try {
        const {id} = req.params;
        await pool.query("DELETE FROM todo WHERE todo_id = $1 RETURNING *" ,[id]);
        res.json("todo has been deleted");
    }
    catch (err) {
        console.error(err.message);
        res.status(500).send("server error");
    };
})


export default router;