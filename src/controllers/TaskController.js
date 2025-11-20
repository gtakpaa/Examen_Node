import TaskService from "../services/TaskService.js";
import UserService from "../services/UserService.js";



const userService = new UserService();
const taskService= new TaskService();

export default class TaskController{

    async create(req, res){
        try {
            console.log("creation");
            
            const taskData= req.body;
            const userId = req.params.user_id;

            const existUser= await userService.getById(parseInt(userId));

            if (!existUser) {
                return res.status(400).json({"message": "User non trouver"});
            }

            // taskData.user=existUser;
            taskData.userId=parseInt(userId);
            const taskSave= await taskService.create(taskData);

            return res.status(200).json({ "message": "tache cree  avec succes", "task": taskSave});
            
        } catch (error) {

            console.log(error);

            return res.status(500).json({"message":"erreur du serveur"});
        }
    }

    async get(req, res){
        try {

            const userId = req.params.user_id;
            
            const userTasks= await taskService.getByUserId(parseInt(userId));

            const existUser= await userService.getById(parseInt(userId));

            if (!existUser) {
                return res.status(400).json({"message": "User non trouver"});
            }

            return res.status(200).json({ "message": "tache recuperer  avec succes", "tasks": userTasks});
            
        } catch (error) {

            console.log(error);

            return res.status(500).json({"message":"erreur du serveur"});
        }
    }

    async delete(req, res){
        try {

            const taskId=req.params.id;
            await taskService.delete(parseInt(taskId));
            return res.status(200).json({ "message": "tache supprimmer  avec succes"});

        } catch (error) {
            console.log(error);

            return res.status(500).json({"message":"erreur du serveur"});
        }
    }

    async update(req, res){
        try {

            const taskData= req.body;
            const taskId= req.params.id;

            const taskUpdate=await taskService.update(parseInt(taskId), taskData);
            return res.status(200).json({ "message": "tache modifier  avec succes", "task": taskUpdate});

        } catch (error) {
            
            console.log(error);

            return res.status(500).json({"message":"erreur du serveur"});
        }
    }
}
