const db= require('../db');
const async= require('async');

exports.getUsers=(req,res)=>{
    db.query("Select * from user_detail", (err,result)=>{
        if (err) throw err;
        res.json(result);
    });
};

exports.getUsersbyID=(req, res)=>{
    db.query("select * from user_detail where id =?", [req.params.id],
        (err, result)=>{
            if (err) throw err;
            res.json(result[0]);
        }
    )
}

exports.adduser = (req, res) => {
    const { username, age } = req.body;

    const sql = "INSERT INTO user_detail (username, age) VALUES (?, ?)";

    db.query(sql, [username, age], (err, result) => {
        if (err) {
            console.error("Error inserting user:", err);
            return res.status(500).json({ error: "Database error" });
        }
        res.json({ message: "User Added", id: result.insertId });
    });
};

exports.updateuser =(req, res)=>{
    const { id ,username , age} = req.body;
    // [req.params.id]
    async.waterfall([
        function (callback){
            const checkid='SELECT * FROM user_detail WHERE id=?';
            db.query(checkid,[id],(err,result)=>{
                if (err) return callback(err);
                if (result.length === 0) return callback( new Error("user not found"));
                callback(null);
            });
        },
        function (callback){
            const updateid='UPDATE user_detail SET username=?, age=? WHERE id=?';
            db.query(updateid,[username,age,id],(err, result)=>{
            if (err){
                console.log(err);
                callback(err);
                return
            } 
            callback(null,result);
        });
        }
    ], function(err, result){
        if (err) {
            console.error("Error updating user:", err.message);
            return res.status(500).json({ error: err.message });
        }
        res.json({ message: "User updated successfully", result });
    });
};
