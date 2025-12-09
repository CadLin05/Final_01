
export default {
    server: {
        host: "127.0.0.1",
        port: 3000
    },
    database: {
        host: "localhost",
        user: "root",
        password: "InfiniteHeart0",
        database: "translator",
        connectionLimit: 10
    },
    passwords: {
        salt: 10
    },
    jwt: {//JSON WEB TOKEN
        secret: "doolickey",
        expiresIn: "24h"
    }
}