import { Router, type IRouter } from "express";
import path from "path";
import { fileURLToPath } from "url";

const router: IRouter = Router();

router.get("/download/website", (req, res) => {
  const __dirname = path.dirname(fileURLToPath(import.meta.url));
  const filePath = path.resolve(__dirname, "../../giveaways-site/public/giveaways-website.html");
  res.download(filePath, "giveaways-website.html", (err) => {
    if (err) {
      req.log.error({ err }, "Failed to send file for download");
      res.status(500).json({ error: "File not found" });
    }
  });
});

export default router;
