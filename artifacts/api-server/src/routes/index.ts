import { Router, type IRouter } from "express";
import healthRouter from "./health";
import giveawaysRouter from "./giveaways";
import downloadRouter from "./download";

const router: IRouter = Router();

router.use(healthRouter);
router.use(giveawaysRouter);
router.use(downloadRouter);

export default router;
