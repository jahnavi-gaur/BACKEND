import app from './src/app.js';
import connectDb from './db/db.js';


connectDb()

const port = 3000;

app.listen(port,()=>{
    console.log('server start successfully...')
})