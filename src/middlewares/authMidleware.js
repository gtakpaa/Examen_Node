import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET_KEY || "cle_secrete";

export default function authenticateToken(req, res, next) {

    console.log(req.headers["authorization"]);
    
    console.log(req.headers["authorization"]?.split(" "));


    let tokenessai = req.headers["authorization"]?.split(" ")[1];

    tokenessai= tokenessai.split("<")[1];

    const token= tokenessai.split(">")[0];

    if (!token){

        return res.status(401).json({ message: "Acces refuser" });

    } 
    console.log(token);
    
    jwt.verify(token, JWT_SECRET, (err, user) => {

        if (err){

            return res.status(403).json({ message: "Token invalide" });

        }

        req.user = user;

        next();

    });
}