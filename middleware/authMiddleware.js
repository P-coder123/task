const { header } = require('express-validator');
const jwt = require('jsonwebtoken');

exports.protect = (req, res, next) =>{
    const header = req.headers.authorization;
    if(!header || !header.startsWith('Bearer ')){
        return res.status(401).json({message:'No token provided'});
    }

    const token = header.split(' ')[1];
    console.log(`Token: ${token}`);

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        console.log('Decoded Token:', decoded);
        req.user = {id : decoded.id,role: decoded.role};
        console.log('Authenticated User:', req.user);
        next();
        
    } catch (error) {
        return res.status(401).json({message:'Invalid token'});
    }

}