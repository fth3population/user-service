import { config } from 'dotenv';
config();

const options = {
  dialect: process.env.DB_DIALECT ?? 'postgres',
  password: process.env.DB_PASSWORD,
  username: process.env.DB_USERNAME,
  host: process.env.DB_HOST,
  port: +process.env.DB_PORT,
  database: process.env.DB_DATABASE,
};

export default options;