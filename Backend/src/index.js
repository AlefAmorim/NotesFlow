import express from 'express';
import { fileURLToPath } from 'url';
import bodyParser from 'body-parser';
import getConfigs from './config/dotenv.js';


const app = express();
const envConfigs = getConfigs();
app.use(bodyParser.json());


if(process.argv[1] === fileURLToPath(import.meta.url)) {
    app.listen(envConfigs.APP_PORT, () => {
        console.log(`Server rodando em http://127.0.0.1:${envConfigs.APP_PORT}`)
    });
}

export default app;