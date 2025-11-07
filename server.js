const exp = require('express')
const sql = require('mysql2')

const server = exp();
const port = 8080;

server.use(exp.json())

server.listen(port, () =>{
    console.log("server is now running")
});

const db = sql.createConnection({
    host: "localhost",
    user: "root",
    password:"user123",
    database: "tejeros",
});

db.connect((err) =>{
    if (err)throw err;
    console.log('database is connected')
});

//search by id 
server.get('/api/user', (req, res) => {
    db.query('SELECT * FROM USER', (error, result)=> {
    if (error) throw error;
    res.json(result);
    });
}); 



//search by id 
server.get('/api/user/:id', (req, res) => {
    const id = req.params.id;
    db.query('SELECT * FROM USER WHERE id = ?', [id], (error, result)=> {
        if (error) throw error;
        res.json(result);
    });
}); 

// post/put method
server.post('/api/user', (req, res) => {
    const {id, name, gender, address} = req.body;
    
   db.query('INSERT INTO user (id, name, gender, address) VALUES (?,?,?,?)', [id, name, gender, address],

    (error, results) => {
      if (error) return res.json({ error: error.message});
      res.json({message:"Done",results});
    }
  );
});

server.put('/api/user/:id', (req,res) =>{
    const {id} = req.params
    const {name,gender, address } = req.body
    
    db.query('UPDATE user SET name = ?, gender = ? , address = ? WHERE id = ?', [name, gender, address ,id],
        (err,resu)=>{
            if (err) return err;
            res.json({message:"Mana",resu});
    });
})

server.delete("/api/user/:id", (req,res) => {
    const id = req.params.id;

    db.query("DELETE FROM user WHERE id = ?", [id],
        (error, result) => {
            if (error) return res.json({error: error.message})
            res.json({message: "deleted",result})
            console.log(result);
        }
    )
})

console.log("Open: 'http://localhost:"+ port + '/api/user' + "' ")