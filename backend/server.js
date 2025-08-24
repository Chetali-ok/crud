const express=require('express');
const bodyParser=require('body-parser');
const cors = require('cors');

const app=express();
app.use(cors());
app.use(bodyParser.json());

const crud_routes=require('./routes/crud_routes');
app.use('/api/users',crud_routes)

const port=3000;
app.listen(port , ()=> console.log(`server started at ${port}`));