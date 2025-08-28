import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import mainRoute from './routes/mainRoute';
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;


app.use(
    cors({
        origin: process.env.WHITELISTED_DOMAIN
            ? process.env.WHITELISTED_DOMAIN.split(" ")
            : [],
    })
)

app.use(express.json());
app.use(bodyParser.json())
app.use("/api", mainRoute);


app.listen(PORT, () => {
  console.log(`Server is running http://localhost:${PORT}`);
});

