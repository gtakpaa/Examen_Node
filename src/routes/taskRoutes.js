import TaskController from "../controllers/TaskController.js";
import authenticateToken from "../middlewares/authMidleware.js";

const controller = new TaskController();

export default function (app){
    app.post("/tasks/:user_id", authenticateToken, controller.create.bind(controller));
    app.get("/tasks/:user_id", authenticateToken, controller.get.bind(controller));
    app.delete("/tasks/:id", authenticateToken, controller.delete.bind(controller));
    app.put("/tasks/:id",authenticateToken, controller.update.bind(controller));
}