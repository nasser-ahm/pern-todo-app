import express from 'express'
import todoroute from './routes/route.js'
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const port = process.env.PORT_ENV ;

const app = express();
app.use(cors());
app.use(express.json());
app.use('/todos' , todoroute);

app.listen(port, () => {
    console.log(`server runing on port ${port}`)
});