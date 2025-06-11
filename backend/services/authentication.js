const jwt = require('jsonwebtoken');
const ACCESS_TOKEN_SECRET = process.env.ACCESS_TOKEN_SECRET;
const bcrypt = require('bcrypt');

async function authenticateUser({email, password}, users, res) {

    const user = users.find((u) => {
        return u.email === email;
    })
    if (user && await checkPassword(password, user.password)) {
        const accessToken = jwt.sign({
            id: user.id,
            name: user.name,
            username: user.username,
            role: user.isAdmin,
        }, ACCESS_TOKEN_SECRET, {expiresIn: '1h'});

        res.cookie('accessToken', accessToken, {httpOnly: true});
        res.json({
            user: {
                id: user.id,
                name: user.name,
                username: user.username,
                isAdmin: user.isAdmin,
                email: user.email
            }
        });
    } else {
        res.status(401).json({ message: 'Username or password incorrect' });
    }
}

function authenticateJWT(req, res, next) {
    const token = req.cookies['accessToken'];

    if (token) {
        jwt.verify(token, ACCESS_TOKEN_SECRET, (err, user) => {
            if (err) {
                return res.status(403).json({ error: 'Forbidden' });
            }
            console.log(user);
            req.user = user;
            next();
        })
    } else {
        return res.status(401).json({ error: 'Unauthorized' });
    }
}

async function checkPassword(password, hash) {
    let pw = await bcrypt.compare(password, hash)
    return pw;
}

module.exports = {
    authenticateUser,
    authenticateJWT,
}

//TODO: Change the JWT to be sent via HEADERS instead of cookies!!!!