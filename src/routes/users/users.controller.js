function httpGetUser(req, res) {
    return res.status(200).json(['Hello'])
}

export { httpGetUser }