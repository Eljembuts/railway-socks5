const socks5 = require('simple-socks');

const USERNAME = "eljembut";
const PASSWORD = "d73gg834db3";
const PORT = process.env.PORT || 1080;

const server = socks5.createServer({
    authenticate: (username, password, socket, callback) => {
        if (username === USERNAME && password === PASSWORD) {
            console.log(`Client authenticated: ${username}`);
            return setImmediate(callback);
        } else {
            console.warn(`Authentication failed for user: ${username}`);
            return setImmediate(callback, new Error('Authentication failed'));
        }
    }
});

server.listen(PORT, '0.0.0.0', () => {
    console.log(`SOCKS5 server running on port ${PORT}`);
});

server.on('error', err => {
    console.error('Server error:', err);
});