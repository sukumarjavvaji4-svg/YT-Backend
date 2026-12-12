const jwt = require('jsonwebtoken')

async function middleware(req,res,next){
    const token = req.cookies.token;
    if(!token)
        return res.status(401).json({message:"No token exists"});
    let decoded;
    try {
        decoded = jwt.verify(token, process.env.Token_Key);
        
        if (decoded.role !== "artist") {
          return res.status(403).json({ message: "Only artists can create albums" });
        }
      } catch (err) {
        return res.status(401).json({ message: "Unauthorized or invalid token" });
      }
      req.user = decoded;
      next();
}

async function authUser(req,res,next){
    const token = req.cookies.token;
    if(!token)
        res.status(401).json({message:"No token is available"})
    try{
        const decoded = jwt.verify(token,process.env.Token_Key)
        if(decoded.role!=="user")
            res.status(401).json({message:"You donot have access"})
        req.user = decoded;
        next()
    }
    catch(err){
        res.status(200).json(err);
    }
}
module.exports = {middleware,authUser} 