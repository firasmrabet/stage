import { Router } from "express";
import { handleEmailRequest } from "../controllers/Email.controller";
import { Paths } from "../utils/paths";

const emailRoutes = Router();

emailRoutes.post(Paths.SEND_EMAIL, handleEmailRequest);

export default emailRoutes;
