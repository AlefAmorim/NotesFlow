import dotenv from 'dotenv';

dotenv.config();

const configsDotenv = {
    APP_PORT: process.env.APP_PORT,
    DB_URI: process.env.DB_URI,
    JWT_SECRET: process.env.JWT_SECRET
};

function getConfigs() {
    const required_values = ["APP_PORT", "DB_URI", "JWT_SECRET"];

    const missing = required_values.filter(value => !configsDotenv[value]);
    if(missing.length) {
        console.error("\x1b[33mConfigure as variáveis de ambiente para executar o programa.\x1b[0m");
        process.exit(0);
    }

    return configsDotenv;
}

export default getConfigs;