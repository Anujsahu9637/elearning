import express from 'express';
import {fetch1, save} from '../controller/progressController.js'
import * as coursecont from '../controller/courseController.js';
import upload from '../config/mutler.config.js';
//import upload from '../middleware/upload.js'
const router=express.Router();

router.post("/save",upload.single('thumbnail'),coursecont.save);
router.get("/fatch",coursecont.fatch);
router.delete("/delete",coursecont.del);
router.post("/comments",coursecont.coursecomments);
router.get("/getcomments",coursecont.getcoursecomments);
router.post("/savetest", coursecont.addtest);
router.get("/gettest5", coursecont.gettest);
router.post("/add-module", coursecont.addModule);

router.post("/add-video", upload.single("video"), coursecont.addVideo);

router.post("/upload-pdf",upload.single("pdf"),coursecont.uploadPdf);


router.post("/progress",save);
router.get("/prdata",fetch1)
router.get("/test", (req, res) => {
  console.log("TEST HIT");
  res.send("working");
});
router.get("/:id", coursecont.getSingleCourse);



router.patch("/update",upload.single("thumbnail"),coursecont.update);
/*router.get("/verify/:token",usercont.verifyEmail);
router.post("/confirmPassword",usercont.confirmPass);
router.patch("/updatePassword",usercont.updatePass);
router.patch("/approveI",usercont.approveInstructor);



router.get("/fatch",usercont.fatch);

 */
export default router;