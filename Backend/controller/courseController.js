import commentsSchemaModel from '../models/commentsModel.js';
import '../models/connection.js'
import courseScModel from '../models/courseModel.js'

export const save= async(req,res)=>{
    try{
        const coursedetails=req.body;
        //console.log(coursedetails);
        
        let coursedata=await courseScModel.find();
            let len=coursedata.length;
            let _id=(len==0)?1:coursedata[len-1]._id+1;
            //console.log(coursedetails);
            let courseDetail ={...req.body,"_id":_id,"status":0,"info":Date()};
                
            
            if(req.file)
        {
            courseDetail.thumbnail=req.file.filename;
        }  
            //console.log(courseDetail);
                //let userid=if()userdata[userdata.length-1]._id+1;
                //console.log(_id);
                await courseScModel.create(courseDetail);
                res.status(200).json({"course":"saved"});
          

    }catch(e){console.log(e)}
}

export const fatch=async(req,res)=>{
    try{
        let condition = req.query;
        //console.log(condition);
        let coursedata=await courseScModel.find(condition);
        //console.log(coursedata);
        
        res.status(200).json(coursedata);
        
    }
    catch(err){
        console.log(err);
    }


}

export const update=async(req,res)=>{

    try{
    let condition=req.query;
    let newdata=req.body;
    if(req.file)
    {
      newdata.thumbnail=req.file.filename;
    }
    //console.log(condition);
    //console.log(newdata);
   // let updatereturn=await userCollection.updateOne({email:em},{$set:newdata});
    let updatereturn=await courseScModel.updateMany(condition,{$set:newdata});
    //console.log(updatereturn);
    if(updatereturn.modifiedCount>0)
    {
   //console.log(updatereturn.modifiedCount);
    res.status(200).json({"msg":"data updated"});
    }
    else
    {
    res.status(500).json({"msg":"Err in data updated"});
    }
    }
    catch(err){console.log(err)}
}

export const del=async(req,res)=>{
    let deldata=req.query;
    let delreturn=await courseScModel.deleteMany(deldata);
    //console.log(delreturn);
    res.status(200).json({"msg":"data deleted"});
}


 // GET SINGLE COURSE (ADD THIS)
export const getSingleCourse = async (req, res) => {
  try {
    const course = await courseScModel.findOne({ _id: req.params.id });

    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    res.json(course);

  } catch (err) {
   // console.log(err);
    res.status(500).json({ message: "Error fetching course" });
  }
};

 // ADD MODULE
 export const addModule = async (req, res) => {
 // console.log("Adding module...");
  try {
    const { courseId, title } = req.body;

    //console.log("CourseId:", courseId);
   // console.log("Title:", title);

    const course = await courseScModel.findOne({ _id: courseId });

    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    // agar syllabus nahi hai to init karo
    if (!course.syllabus) {
      course.syllabus = [];
    }

    course.syllabus.push({
      title,
      videos: []
    });

    await course.save();

    res.json({ message: "Module Added" });

  } catch (err) {
    console.log(err); //  error print karega
    res.status(500).json({ message: "Error adding module" });
  }
};
//add vedio
export const addVideo = async (req, res) => {
  try {
    const { courseId, title } = req.body;

    const moduleIndex = Number(req.body.moduleIndex);

    const course = await courseScModel.findOne({ _id: courseId });

    //console.log("Module Index:", moduleIndex);
    //console.log("Syllabus:", course.syllabus);

    if (!course.syllabus[moduleIndex-1]) {
      return res.status(400).json({
        message: "Module not found"
      });
    }

    course.syllabus[moduleIndex-1].videos.push({
      title,
      url: req.file?.filename || ""
    });

    await course.save();

    res.json({ message: "Video Added" });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Error adding video" });
  }
};
//upload syllabus
export const uploadPdf = async (req, res) => {
  //console.log("Uploading PDF...");
  try {
    const { courseId } = req.body;
    //console.log("Course ID:", courseId);
    await courseScModel.updateOne(
      { _id: courseId },
      { syllabusPdf: req.file.filename }
    );

    res.json({ message: "PDF Uploaded" });

  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Error" });
  }
};

export const coursecomments = async (req, res) => {
 
  try {
    const coursecomments  = req.body;
    //console.log("Course com:", coursecomments);
    await commentsSchemaModel.create(coursecomments);
        res.json({ message: "Comment Submitted" });
    //console.log("com saved")
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Error" });
  }
};

export const getcoursecomments = async (req, res) => {
 
  try {
    const coursecomments  = req.query;
    console.log("Course com:", coursecomments);
    let coursecomdata = await commentsSchemaModel.find(coursecomments);
        res.json(coursecomdata);
    console.log(coursecomdata)
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Error" });
  }
};

export const addtest = async (req, res) => {
  try {
    console.log("add test called");
    const { id } = req.query;
    const testdata = req.body;
    console.log(id);
    const course = await courseScModel.findOne({ _id: id });
    console.log(course);
    if (!course.test) {
      course.test = [];
    }

    course.test.push(testdata);

    await course.save(); // IMPORTANT (don't forget this)

    console.log(testdata);

    res.status(200).json({ msg: "test added" });
  } catch (e) { console.log(e) }
}

export const gettest=async(req,res)=>{
  try{
    console.log("gettest called");
    const id=req.query;
    console.log(id);
    const result=await courseScModel.findOne(id);
    const test=result.test;
    console.log(test);
    res.json(test);
  }catch(e){console.log(e)}
}