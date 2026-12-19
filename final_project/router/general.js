const axios = require('axios');
const BASE_URL = 'http://localhost:5000';
const express = require('express');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;

const public_users = express.Router();

// Task 6: Register a new user
public_users.post("/register", (req, res) => {
    const username = req.body.username;
    const password = req.body.password;

    if (username && password) {
        if (!isValid(username)) {
            users.push({
                username: username,
                password: password
            });

            return res.status(200).json({
                message: "User successfully registered. Now you can login"
            });
        } else {
            return res.status(404).json({
                message: "User already exists!"
            });
        }
    }

    return res.status(404).json({
        message: "Unable to register user."
    });
});

// Task 1: Get all books
public_users.get('/', function (req, res) {
    res.send(JSON.stringify(books, null, 4));
});

// Task 2: Get book details based on ISBN
public_users.get('/isbn/:isbn', function (req, res) {
    const isbn = req.params.isbn;
    res.send(books[isbn]);
});

// Task 3: Get book details based on author
public_users.get('/author/:author', function (req, res) {
    const author = req.params.author;
    let filtered_books = [];

    let keys = Object.keys(books);

    keys.forEach((isbn) => {
        if (books[isbn].author === author) {
            filtered_books.push(books[isbn]);
        }
    });

    res.send(filtered_books);
});

// Task 4: Get all books based on title
public_users.get('/title/:title', function (req, res) {
    const title = req.params.title;
    let filtered_books = [];

    let keys = Object.keys(books);

    keys.forEach((isbn) => {
        if (books[isbn].title === title) {
            filtered_books.push(books[isbn]);
        }
    });

    res.send(filtered_books);
});
    public_users.get('/async/books', function (req, res) {
        axios.get(`${BASE_URL}/`)
            .then((response) => {
                res.status(200).json(response.data);
            })
            .catch((error) => {
                res.status(500).json({
                    message: "Error retrieving books",
                    error: error.message
                });
            });
    });
    public_users.get('/async/author/:author', async function (req, res) {
        try {
            const response = await axios.get(
                `${BASE_URL}/author/${encodeURIComponent(req.params.author)}`
            );
    
            res.status(200).json(response.data);
        } catch (error) {
            res.status(error.response?.status || 500).json({
                message: "Error retrieving books by author"
            });
        }
    });
    public_users.get('/async/isbn/:isbn', async function (req, res) {
        try {
            const response = await axios.get(
                `${BASE_URL}/isbn/${encodeURIComponent(req.params.isbn)}`
            );
    
            res.status(200).json(response.data);
        } catch (error) {
            res.status(error.response?.status || 500).json({
                message: "Error retrieving book by ISBN"
            });
        }
    });
    public_users.get('/async/title/:title', async function (req, res) {
        try {
            const response = await axios.get(
                `${BASE_URL}/title/${encodeURIComponent(req.params.title)}`
            );
    
            res.status(200).json(response.data);
        } catch (error) {
            res.status(error.response?.status || 500).json({
                message: "Error retrieving books by title"
            });
        }
    });
// Task 5: Get book reviews
public_users.get('/review/:isbn', function (req, res) {
    const isbn = req.params.isbn;
    res.send(books[isbn].reviews);
});

module.exports.general = public_users;
