import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import '../StudentLearnComponent/StudentLearn.css';
import { apiurlcourse } from "../../ApiUrl";
import Button from "../../ReusableComponent/Button";

function StudentLearn() {
  const navigate=useNavigate();
  const [p, setP]=useState(false);
  const { id } = useParams();
  const [progress, setProgress]=useState([]);
  var progres1=[];
  const [vcount, setVcont]=useState(0);
  const [course, setCourse] = useState(null);
  const [courseName, setcourseName] = useState("");
  const [currentVideo, setCurrentVideo] = useState(null);
  const [module1, setmodule1]=useState("");
  // flatten videos list (important for next/prev)
  const [videoList, setVideoList] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [com,setCom]=useState("");
  const [instructorId,setInstructorId]=useState("");
  let a=0;
  let b=0;
  let b1=0;
  let c;
    const comSubmit=(e)=>{
      e.preventDefault();
      const comdata={
             "courseId":id,
             "courseName":courseName,
             "studentId":localStorage.getItem("_id"),
             "studentName":localStorage.getItem("name"),
             "instructorId":instructorId,
             "courseComment":com   
      }
      axios.post(apiurlcourse+"comments",comdata).then(()=>{
        alert("Comments saved !");
        setCom("");
      }).catch((e)=>{console.log(e)})
    }

    useEffect(()=>{
    let getdata={"courseId":id,"studentId":localStorage.getItem("_id")}
      //console.log(getdata);
      axios.get("http://localhost:5000/course/prdata",{params:getdata}).then((res)=>{//console.log(res.data)
        setProgress(res.data);
        progres1=res.data;
        //console.log(progres1);
        setP(false);
      }).catch((e)=>{console.log(e);})
  },[p])

  useEffect(()=>{
      axios.get(`http://localhost:5000/course/${id}`)
      .then(res => {

        setCourse(res.data);
        setcourseName(res.data.title);
        setInstructorId(res.data.instructorid);
        res.data.syllabus.map((mod)=>{
          a=a+mod.videos.length;
        
        })

        console.log("a--"+a);
        res.data.syllabus.map((m)=>{
          m.videos.map((vid)=>{checkComplete1(vid.url)})
        })
      })
    

  },[p])

  useEffect(() => {
    axios.get(`http://localhost:5000/course/${id}`)
      .then(res => {

        /* setCourse(res.data);
        setcourseName(res.data.title);
        setInstructorId(res.data.instructorid);
        res.data.syllabus.map((mod)=>{
          a=a+mod.videos.length;
        
        })

        console.log("a--"+a);
        res.data.syllabus.map((m)=>{
          m.videos.map((vid)=>{checkComplete1(vid.url)})
        })
 */
        


        //console.log("Learn");
        //console.log(res.data);
        //  flatten syllabus → videos
        let allVideos = [];

        res.data.syllabus?.forEach((mod) => {
          mod.videos.forEach((vid) => {
            allVideos.push(vid);
          });
        });

        setVideoList(allVideos);

        if (allVideos.length > 0) {
          setCurrentVideo(allVideos[0].url);
          setCurrentIndex(0);
        }
      });

     /*  let getdata={"courseId":id,"studentId":localStorage.getItem("_id")}
      console.log(getdata);
      axios.get("http://localhost:5000/course/prdata",{params:getdata}).then((res)=>{console.log(res.data)
        
        res.data.
        
        setProgress(res.data);
        setP(false);
  }); */
      
  }, [id]);




  useEffect(()=>{
    
    var i = 0;
    var id = setTimeout(frame,1000);
    function frame() {
  if (i == 0) {
    //console.log("hii")
    i = 1;
    var elem = document.getElementById("myBar");
    if(elem){
    var width = b1/a*100;
    //if(width==0){width=1}
      //console.log(b);
      //console.log(a);
      console.log(b1/a*100);
      if (width >= 100) {
        clearInterval(id);
        i = 0;
         elem.style.width = width + "%";
        elem.innerHTML = width  + "%";
      } else {
        
        elem.style.width = width + "%";
        elem.innerHTML = width  + "%";
      }
    }
  }
}
  },[c])

  // handle click video
  const playVideo = (video, index) => {
    console.log(video.url);
    setCurrentVideo(video.url);
    setCurrentIndex(index);
  };

  // NEXT VIDEO
  const handleNext = () => {
    if (currentIndex < videoList.length - 1) {
      const nextIndex = currentIndex + 1;
      setCurrentVideo(videoList[nextIndex].url);
      setCurrentIndex(nextIndex);
    }
  };

  // PREVIOUS VIDEO
  const handlePrev = () => {
    if (currentIndex > 0) {
      const prevIndex = currentIndex - 1;
      setCurrentVideo(videoList[prevIndex].url);
      setCurrentIndex(prevIndex);
    }
  };
  const checkComplete=(vi)=>{
   let p1=progress.find(item=>item.videoUrl===vi)
   c=p1; 
   console.log("ppa1---"+p1);
    if(p1!=undefined)
    { b=b+1;
    return true;
    }
    console.log("b--"+b);
  }
    const checkComplete1=(vi)=>{
      //console.log(progress);
   let p1=progres1.find(item=>item.videoUrl===vi)
   c=p1; 
   //console.log(p1);
    if(p1!=undefined)
    { b1=b1+1;
    //return true;
    }
    console.log(b1+"  -b1");
  }
  const [isComplete, setIsComplete]=useState(false);
  // AUTO NEXT
  const handleEnded = () => {
    setP(true);
    let data={"courseId":id,
              "studentId":localStorage.getItem("_id"),
              "videoUrl":currentVideo,
              "isComplete":true
    }
     axios.post("http://localhost:5000/course/progress",data).then((req,res)=>{console.log("true")}).catch((e)=>{console.log(e)})
    //setIsComplete(true); 
    handleNext();
  };

  if (!course) return <h3>Loading...</h3>;

  return (
    <div className="container mt-4">

      <h1>Course Completed</h1>

<div id="myProgress">
  <div id="myBar">10%</div>
</div>

<br/>
      <div className="row">

        {/* LEFT SIDE */}
        <div className="col-md-4" style={{ maxHeight: "500px", overflowY: "auto" }}>
          <h5>Course Content</h5>

          {course.syllabus?.map((module, i) => (
            <div key={i} className="mb-3">
                {/* {console.log(module.videos.lenght)}
               {setVcont(vcount+module.videos.lenght)}  */}
              <strong>Module : {module.title}</strong>

              {module.videos.map((vid, j) => {

                // 🔥 find global index
                const globalIndex = videoList.findIndex(v => v.url === vid.url);

                return (
                  <p
                    key={j}
                    onClick={() => playVideo(vid, globalIndex)}
                    style={{
                      cursor: "pointer",
                      marginLeft: "10px",
                      color: currentIndex === globalIndex ? "green" : "black",
                      fontWeight: currentIndex === globalIndex ? "bold" : "normal"
                    }}
                  >
                    ▶ {vid.title}
                       {checkComplete(vid.url) && (
                        <span style={{ color: "green" }}>  ✔ Completed</span>
                        )}
                  </p>
                );
              })}
            
            </div>
            
          ))}

          {/* <button className="btn btn-primary"  onClick={() => navigate(`/test/${id}`)}>Test</button> */}
          <Button className="btn btn-primary"  onClick={() => navigate(`/test/${id}`)}  >Test</Button>
        </div>

        {/* RIGHT SIDE */}
        <div id="" className="col-md-8">

          {currentVideo ? (
            <> 
              <video
               
               src={`http://localhost:5000/uploads/${currentVideo}`}
                controls
                width="100%"
                height="450px"
                onEnded={handleEnded}   //  auto next
              />

              {/* CONTROLS */}
              <div className="mt-3 mb-3 d-flex justify-content-between">
                <button
                  className="btn btn-secondary"
                  onClick={handlePrev}
                  disabled={currentIndex === 0}
                >
                  ◀ Previous
                </button>

                <button
                  className="btn btn-success"
                  onClick={handleNext}
                  disabled={currentIndex === videoList.length - 1}
                >
                  Next ▶
                </button>
              </div>
               <div style={{height:"300px"}}>
        
          <form>
            <div className="d-flex">
             <strong > Comments about the course </strong>
             <div className="col-md-1">
                                            
                                            {/* <select onChange={(e)=>setmodule1(e.target.value)}   required>
                                                <option value="">1</option>
                                                <option>2</option>
                                                <option>3</option>
                                                <option>4</option>
                                                <option>5</option>
                                                <option>6</option>
                                                <option>7</option>
                                                <option>8</option>
                                                <option>9</option>
                                                <option>10</option>
                                                <option>11</option>
                                                <option>12</option>
                                                <option>13</option>

                                            </select>
                                             */}
                                            </div>
                                        
              <br/><br/>
            </div> 
             <div className="form-group">
                <textarea required type="text" value={com} onChange={(e)=>setCom(e.target.value)} className="form-control border-0 p-5" placeholder="Comments" />
              </div>
            <div className="text-center">
            <button onClick={comSubmit} type="button" className="btn-primary btn">Submit</button>
            </div>
          </form>
        </div>
            </>
          ) : (
            <p>Select a video</p>
          )}
       
        </div>

      </div>
    </div>
  );
}

export default StudentLearn;