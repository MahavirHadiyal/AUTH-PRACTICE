import express from 'express'
import cors from 'cors'
import userRoute from './routes/userRoutes.js';
import connectDB from './configs/connectDb.js';

const app = express()
const port = 5000;

app.use(cors())
app.use(express.json())

app.get('/',(req,res)=>{

    res.send("hello bhai")

})

await connectDB()


app.use('/api/user',userRoute);


app.listen(port,()=>{

    console.log(`live on ${port}`);

})

