const Pool = require('pg').Pool;

const pool = new Pool({
    user: "postgres",
    password: "pgpass",
    database: "hw4",
    host: "localhost",
    port: "5432"
});

const execute = async(query) => {
    try {
        console.log('connecting to the database...');
        await pool.connect(); // create a connection
        console.log('connected to the database');
        await pool.query(query); // executes a query
        return true;
    } catch (error) {
        console.error(error.stack);
        return false;
    }
};

/* 
gen_random_uuid() A system function to generate a random Universally Unique IDentifier (UUID)
An example of generated uuid:  32165102-4866-4d2d-b90c-7a2fddbb6bc8
*/

const createTblQuery = `
    CREATE TABLE IF NOT EXISTS "users" (
        id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        email VARCHAR(200) NOT NULL UNIQUE,
        password VARCHAR(200) NOT NULL 
    );`;

    // TIMESTAMPTZ makes it easy for us to store dates and takes care of creating the date when the post is created. It is easy to interpret this date when rendering posts.
const createPostsTblQuery = `
    CREATE TABLE IF NOT EXISTS "posts" (
        "id" SERIAL PRIMARY KEY,
        "body" VARCHAR(300) NOT NULL,
        "posted_at" TIMESTAMPTZ NOT NULL DEFAULT now()
    );`;

execute(createTblQuery).then(result => {
    if (result) {
        console.log('Table "users" is created');
    }
});

execute(createPostsTblQuery).then(result => {
    if (result) {
        console.log('Table "posts" is created');
    }
});

module.exports = pool;