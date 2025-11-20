import UserService from "../services/UserService.js";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

dotenv.config

const secret_key= process.env.JWT_SECRET_KEY || "cle_secrete";
const service=new UserService();

export default class AuthController{

    async register(req, res){

        try {

            const userData = req.body;
            const email = userData.email;
            const existUser= await service.getByEmail(email);

            console.log(existUser);
            

            if (existUser) {

                return res.status(400).json({"message": "email deja utiliser"});
                
            }

            userData.password = await bcrypt.hash(userData.password, 10);
            console.log(userData);
            console.log("iciciciicic");

            const user = await service.create(userData);
            const token= jwt.sign({userId:user.id}, secret_key, {expiresIn:"1h"});
            
            return res.status(200).json({"token": token, "message": "user cre avec success", "user": user });
            
        } catch (error) {

            console.log(error);

            return res.status(500).json({"message":"erreur du serveur"});
            
        }
    }

    async login(req, res){
        try {

            const userData= req.body;
            const email =userData.email;
            const existUser= await service.getByEmail(email);

            if(!existUser){
                return res.status(400).json({"message": "User non trouver avec cet email"});
            }

            const validPassword= await bcrypt.compare(userData.password, existUser.password);

            if (!validPassword) {
                return res.status(400).json({"message": "Mot de passe incorrect"});
            }

            const token= jwt.sign({userId:existUser.id}, secret_key, {expiresIn:"1h"});
            
            return res.status(200).json({"token": token, "message": "user logger avec succes"});
            
        } catch (error) {

            console.log(error);

            return res.status(500).json({"message":"erreur du serveur"});
            
        }
    }
}

