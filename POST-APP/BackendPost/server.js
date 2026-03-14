import app from "./src/app.js";
import 'dotenv/config'
import connectDb from "./src/db/db.js";

connectDb();

const Port = 3000;

app.listen(Port,()=>{
    console.log(`Server start at port num ${Port}`);
});