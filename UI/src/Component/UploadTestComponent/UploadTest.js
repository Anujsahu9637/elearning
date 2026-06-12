import axios from 'axios';
import './UploadTest.css'
import React, { useState } from "react";
import { apiurlcourse } from '../../ApiUrl';
import { useParams } from 'react-router-dom';

function UploadTest(){
    const [opt1,setopt1]= useState("");
    const [opt2,setopt2]= useState("");
    const [opt3,setopt3]= useState("");
    const [opt4,setopt4]= useState("");
    const [opt5,setopt5]= useState("");
    const [question,setQuestion]= useState("");
    const {id}=useParams();
    const qsubmit=()=>{
        const testdata={
                    "question":question,
                    "option1":opt1,
                    "option2":opt2,
                    "option3":opt3,
                    "option4":opt4,
                    "answer":opt5,
        }
        axios.post(apiurlcourse+"savetest?id="+id,testdata).then(()=>{
            alert("Question saved");
            setopt1("");
            setopt2("");
            setopt3("");
            setopt4("");
            setopt5("");
            setQuestion("");
          }  
        ).catch((e)=>{console.log(e)})
    }
    return(
        <>
        <div className="admin-container text-center">
      <h2>Create MCQs</h2>

      
        <div className="mt-5">
          <h4>Question </h4>

          <input
            type="text"
            style={{height:"30px",width:"600px"}}
            placeholder="Enter question"
            value={question}
            onChange={(e) =>
              setQuestion(e.target.value)
            }
          />

          <div className="options mt-3">
              <div className="mt-2">
                <input
                  type="text"
                  placeholder="A"
                  value={opt1}
                  onChange={(e) =>
                    setopt1(e.target.value)
                  }
                />  
              </div>
              <div className="mt-2">
                <input
                  type="text"
                  placeholder="B"
                  value={opt2}
                  onChange={(e) =>
                    setopt2(e.target.value)
                  }
                />  
              </div>
              <div className="mt-2">
                <input
                  type="text"
                  placeholder="C"
                  value={opt3}
                  onChange={(e) =>
                    setopt3(e.target.value)
                  }
                />  
              </div>
              <div className="mt-2">
                <input
                  type="text"
                  placeholder="D"
                  value={opt4}
                  onChange={(e) =>
                    setopt4(e.target.value)
                  }
                />  
              </div>
               <span>Correct  </span>
                            <div className="mt-2">
                               
                <input
                  type="text"
                  placeholder="Answer"
                  value={opt5}
                  onChange={(e) =>
                    setopt5(e.target.value)
                  }
                />  
              </div>
        
          </div>
                  <button onClick={qsubmit} className='btn btn-primary mt-5'>Save</button>
        </div>
        </div>
        </>

    )
}

export default UploadTest;