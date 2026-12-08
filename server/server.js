const express = require('express');
const pool = require('./database');
const cors = require('cors');
const bcrypt = require('bcrypt');
const cookieParser = require('cookie-parser');
const jwt = require('jsonwebtoken');

const port = process.env.PORT || 3000;

const app = express();

app.use(cors({ origin: 'http://localhost:8080', credentials: true }));
// We need to include "credentials: true" to allow cookies to be represented

app.use(express.json()); // Parses incoming requests with JSON payloads and is based on body-parser.
app.use(cookieParser()); // Parse Cookie header and populate req.cookies with an object keyed by the cookie names.

const secret = "itisasecretdonotreadit";
const maxAge = 60 * 60; //unlike cookies, the expiresIn in jwt token is calculated by seconds not milliseconds

const generateJWT = (id) => {
    return jwt.sign({ id }, secret, { expiresIn: maxAge })
    //jwt.sign(payload, secret, [options, callback]), and it returns the JWT as string
}

app.listen(port, () => {
    console.log("Server is listening to port " + port)
});

app.post('/auth/signup', async (req, res) => {
    try {
        console.log("a signup request has arrived");
        //console.log(req.body);
        const { email, password } = req.body;
        const user = await pool.query("SELECT * FROM users WHERE email = $1", [email]);
        if (user.rows.length > 0) return res.status(401).json({ error: "User with such email already exists" });
        const salt = await bcrypt.genSalt(); //  generates the salt, i.e., a random string
        const bcryptPassword = await bcrypt.hash(password, salt) // hash the password and the salt 
        const authUser = await pool.query( // insert the user and the hashed password into the database
            "INSERT INTO users(email, password) values ($1, $2) RETURNING*", [email, bcryptPassword]
        );
        console.log(authUser.rows[0].id);
        const token = await generateJWT(authUser.rows[0].id); // generates a JWT by taking the user id as an input (payload)
        //console.log(token);
        res
            .status(201)
            .cookie('jwt', token, { maxAge: 6000000, httpOnly: true })
            .json({ user_id: authUser.rows[0].id })
            .send;
    } catch (err) {
        console.error(err.message);
        res.status(400).json({ error: err.message })
            .send;
    }
});

app.post('/auth/login', async (req, res) => {
    try {
        console.log("a login request has arrived");
        const { email, password } = req.body;
        const user = await pool.query("SELECT * FROM users WHERE email = $1", [email]);
        if (user.rows.length === 0) return res.status(401).json({ error: "User is not registered" });
        //Checking if the password is correct
        const validPassword = await bcrypt.compare(password, user.rows[0].password);
        //console.log("validPassword:" + validPassword);
        if (!validPassword) return res.status(401).json({ error: "Incorrect password" });

        const token = await generateJWT(user.rows[0].id);
        res
            .status(201)
            .cookie('jwt', token, { maxAge: 6000000, httpOnly: true })
            .json({ user_id: user.rows[0].id })
            .send;
    } catch (error) {
        res.status(401).json({ error: error.message });
    }
});

// is used to check whether a user is authenticated
app.get('/auth/authenticate', async(req, res) => {
    console.log('authentication request has been arrived');
    const token = req.cookies.jwt; // assign the token named jwt to the token const
    //console.log("token " + token);
    try {
        if (token) { //checks if the token exists
            await jwt.verify(token, secret, (err) => { //token exists, now we try to verify it
                if (err) { // not verified, redirect to login page
                    console.log(err.message);
                    console.log('token is not verified');
                    res.send({ "authenticated": false });
                } else { // token exists and it is verified 
                    console.log('author is authenticated');
                    res.send({ "authenticated": true });
                }
            })
        } else { //applies when the token does not exist
            console.log('author is not authenticated');
            res.send({ "authenticated": false });
        }
    } catch (err) {
        console.error(err.message);
        res.status(400).send(err.message);
    }
});

//logout a user = deletes the jwt
app.get('/auth/logout', (req, res) => {
    console.log('delete jwt request arrived');
    res.status(202).clearCookie('jwt').json({ "message": "cookie cleared" }).send
});

// Creating a post
app.post('/api/posts', async(req, res) => {
    console.log("New POST request has arrived in posts")
    const post = req.body;
    if (!post.body || !post.body.trim()) {
        console.log("Post body empty")
        return res.status(400).json("Post body is required");
    }
    try {
        const newpost = await pool.query(
            "INSERT INTO posts(body) values ($1) RETURNING *", [post.body]
        );
        res.status(201).json(newpost.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json("Could not add post");
    }
})

// Fetching all posts
app.get('/api/posts', async(req, res) => {
    try {
        console.log("New GET request for all posts has arrived");

        const posts = await pool.query(
            "SELECT * FROM posts ORDER BY posted_at DESC"
        );

        res.json(posts.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).json("Could not fetch posts");
    }
})

// Fetching a single post
app.get('/api/posts/:id', async(req, res) => {
    try {
        console.log("New get request for a single post has arrived in posts");
        const id = req.params.id;

        if (!Number.isInteger(Number(id))) {
            res.status(400).json("Invalid post id.");
            return;
        }

        const posts = await pool.query(
            "SELECT * FROM posts WHERE id = $1", [id]
        );

        if (posts.rows.length === 0) {
            res.status(404).json("Post not found.")
            return;
        }

        res.json(posts.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json("Could not find post");
    }
})

// Updating a single post
app.put('/api/posts/:id', async(req, res) => {
    try {
        console.log("Request has arrived for updating a post")
        const id = req.params.id;

        if (!Number.isInteger(Number(id))) {
            res.status(400).json("Invalid post id.");
            return;
        }

        const post = req.body;
        if (!post.body || !post.body.trim()) {
            console.log("Post body empty")
            return res.status(400).json("Post body is required");
        }
        
        const updatedPost = await pool.query(
            "UPDATE posts SET body = $2 WHERE id = $1 RETURNING *", [id, post.body]
        );

        if (updatedPost.rows.length === 0) {
            res.status(404).json("Post not found.")
            return;
        }

        res.json(updatedPost.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json("Could not update post");
    }
})

// Deleting a post
app.delete('/api/posts/:id', async(req, res) => {
    try {
        console.log("Request has arrived for deleting a post")
        const id = req.params.id;

        if (!Number.isInteger(Number(id))) {
            res.status(400).json("Invalid post id.");
            return;
        }

        const deletedPost = await pool.query(
            "DELETE FROM posts WHERE id = $1 RETURNING *", [id]
        );

        if (deletedPost.rows.length === 0) {
            return res.status(404).json("Post not found.");
        }

        res.json(deletedPost.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).json("Could not delete post");
    }
})

// Deleting all posts
app.delete('/api/posts', async(req, res) => {
    try {
        console.log("Delete all posts request has arrived");

        const deleteposts = await pool.query(
            "DELETE FROM posts"
        );

        res.json(deleteposts);
    } catch (err) {
        console.error(err.message);
        res.status(500).json("Could not delete posts");
    }
});