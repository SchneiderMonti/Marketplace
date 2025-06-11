function validateGameId(req, res, next) {
    const id = parseInt(req.params.id, 10);
    if (![0, 1, 2].includes(id)) {
        return res.status(400).json({ error: 'Invalid game ID' });
    }
    next();
}

module.exports = {
    validateGameId,
}