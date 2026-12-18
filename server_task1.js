const http = require('http');

// Create a new server
const server = http.createServer((req, res) => {
    // Check the requested URL
    if (req.url === '/') {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.write('Home Page.');
        res.end();

    } else if (req.url === '/about') {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.write('About Page.');
        res.end();

    } else if (req.url === '/contact') {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.write('Contact Page.');
        res.end();

    } else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.write('Invalid Request!');
        res.end();
    }

});

server.listen(5000, () => {
    console.log('The NodeJS server on port 5000 is now running….');
});
