const http = require('http');
const fs = require('fs');
const path = require('path');

const server = http.createServer((req, res) => {
    let url = req.url;

    // Обработка главной страницы
    if (url === '/') {
        fs.readFile(path.join(__dirname, 'index.html'), (err, data) => {
            if (err) {
                res.statusCode = 500;
                res.end('Ошибка сервера');
            } else {
                res.writeHead(200, { 'Content-Type': 'text/html' });
                res.end(data);
            }
        });
    }
    // Обработка страницы about
    else if (url === '/about') {
        fs.readFile(path.join(__dirname, 'about.html'), (err, data) => {
            if (err) {
                res.statusCode = 500;
                res.end('Ошибка сервера');
            } else {
                res.writeHead(200, { 'Content-Type': 'text/html' });
                res.end(data);
            }
        });
    }
    // Обработка страницы contacts
    else if (url === '/contacts') {
        fs.readFile(path.join(__dirname, 'contacts.html'), (err, data) => {
            if (err) {
                res.statusCode = 500;
                res.end('Ошибка сервера');
            } else {
                res.writeHead(200, { 'Content-Type': 'text/html' });
                res.end(data);
            }
        });
    }
    // Обработка остальных случаев (404)
    else {
        res.statusCode = 404;
        res.setHeader('Content-Type', 'text/html');
        res.end('<h1>404 - Страница не найдена</h1>');
    }
});

server.listen(3000, () => {
    console.log('Сервер запущен на http://localhost:3000');
});