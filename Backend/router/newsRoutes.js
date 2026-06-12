import express from "express";
import * as newscon from '../controller/newsController.js'
const router = express.Router();

router.post("/save", newscon.save);
router.get("/fetch1", newscon.fetch1);
export default router;