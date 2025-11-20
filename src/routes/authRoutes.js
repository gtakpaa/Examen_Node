import AuthController from "../controllers/AuthController.js";

const controller = new AuthController();

export default function (app){
    app.post("/register", controller.register.bind(controller));
    app.post("/login", controller.login.bind(controller));
}