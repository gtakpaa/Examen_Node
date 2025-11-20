import {PrismaClient} from "@prisma/client";


const prismaClient= new PrismaClient();

export default  class UserService{

    async create(user){
        try {
            return await prismaClient.user.create({
                data: user
            });
        } catch (error) {
            console.log(error);
        }
    }

    async getByEmail(email){
        try {
            return await prismaClient.user.findUnique({
                where:{
                    email: email
                }
            })
        } catch (error) {
            console.log(error);
        }
    }

    async getById(id){
        try {
            return await prismaClient.user.findUnique({
                where:{
                    id:id
                }
            });
        } catch (error) {
            console.log(error);
        }
    }

    
}