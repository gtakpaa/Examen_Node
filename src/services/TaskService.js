import { PrismaClient } from "@prisma/client";

const prismaClient = new PrismaClient();

export default class TaskService{

    async create(task){
        try {
            return await prismaClient.tache.create({
                data:task
            })
        } catch (error) {
            console.log(error); 
        }
    }

    async getByUserId(userId){
        try {
            return await prismaClient.tache.findUnique({
                where:{
                    id: userId
                }
            })
        } catch (error) {
            console.log(error);
        }
    }

    async update(id, task){
        try {
            return await prismaClient.tache.update({
                where:{
                    id: id,
                },
                data:task
            })
        } catch (error) {
            console.log(error);
        }
    }

    async delete(id){
        try {
            return await prismaClient.tache.delete({
                where:{
                    id:id
                }
            })
        } catch (error) {
            console.log(error);
            
        }
    }

}