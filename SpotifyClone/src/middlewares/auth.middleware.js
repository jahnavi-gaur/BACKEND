import jwt from "jsonwebtoken";

async function authArtist(req,res,next) {
    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({ message: "Unauthorized" })
    }

    try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET)

            if (decoded.role !== "artist") {
                return res.status(403).json({ message: "you dont have access" })
            }

            req.user = decoded;
    
            next()
        } 
        catch (err) {
            console.log(err)
            return res.status(401).json({ message: "Unauthorized" })
        }
}

async function authUser(req,res,next) {
    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({ message: "Unauthorized" })
    }

    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        if (decoded.role !== "user" && decoded.role !== "artist") {
            return res.status(403).json({ message: "you dont have access" })
        }

        req.user = decoded 

        next()
    }
    catch(err){
        console.log(err)
        return res.status(401).json({ message: "Unauthorized" })
    }
}

export {authArtist, authUser}

//middleware -
//request k ander jo bhi data aata h sab read kr skte h
//request k ander jo bhi data aata h use nodify kr skte h
//response bhi send kr skte h