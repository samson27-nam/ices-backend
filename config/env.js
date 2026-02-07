import {config} from "dotenv";

config({path: `.env.${process.env.NODE_ENV || 'development'}.local`});

export const {
    PORT,
    NODE_ENV,
    DB_URI,
    JWT_SECRET,
    JWT_EXPIRES_IN,
    ADMIN_CODE,
    PAYCHANGU_API_KEY,
    PAYCHANGU_API_SECRET,
    PAYCHANGU_WEBHOOK_SECRET
} = process.env;
