import { Router, type IRouter } from "express";
import healthRouter from "./health";
import giveawaysRouter from "./giveaways";

const router: IRouter = Router();

router.use(healthRouter);
router.use(giveawaysRouter);

export default router;
