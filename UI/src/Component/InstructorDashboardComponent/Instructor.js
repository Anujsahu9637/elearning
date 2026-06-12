import './Instructor.css';
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { apiurlcontact, apiurlcourse, apiurlenrollment, apiurluser } from '../../ApiUrl';
import axios from 'axios';
import { useEffect, useState } from 'react';

function Instructor(){
    const [courses,setcourses]=useState([]);
        const [studentcount,setStudentCount]=useState();
        const [instructorcount,setInstructorCount]=useState();
        const [coursecount,setCourseCount]=useState();
        const [encount,setEnCount]=useState();
        const [revenue,setRevenue]=useState();
        const [comments,setcomments]=useState([]);

    useEffect(()=>{
        axios.get(apiurlcourse+"fatch?status=1&&instructorid="+localStorage.getItem("_id")).then((res)=>{
            setcourses(res.data);
            //console.log(res.data);
            setCourseCount(res.data.length);
        }).catch()


    },[]);

        useEffect(()=>{
        axios.get(apiurlcourse+"getcomments?instructorId="+localStorage.getItem("_id")).then((res)=>{
            setcomments(res.data);
            console.log(res.data);
            //setCourseCount(res.data.length);
        }).catch((e)=>{console.log(e)})


    },[]);

        useEffect(()=>{
        axios.get(apiurlenrollment+"fetchcountins?instructorid="+localStorage.getItem("_id")).then((res)=>{
            setEnCount(res.data.length);
            console.log(res.data.length);

            const totalAmount = res.data.reduce((sum, item) => {
  return sum + item.amount;
}, 0);

console.log(totalAmount);
            setRevenue(totalAmount);
        }).catch()


    },[]);

    

    useEffect(()=>{
        axios.get(apiurluser+"fatch?status=1").then((res)=>{
            let users=res.data;
            console.log(res.data);
            

            const counts = users.reduce((acc, user) => {
  const role = user.role.toLowerCase();
  acc[role] = (acc[role] || 0) + 1;
  return acc;
}, {});
            setStudentCount(counts.student);
            setInstructorCount(counts.instructor);
            console.log(counts);

            //console.log(ins);
        }).catch()


    },[]);


    return (
        <div id='main'>
                    <div className="p-3">
            
                  <Container fluid>
            
                    {/* PAGE TITLE */}
                    <h2 className="mb-4">Instructor Dashboard</h2>
            
                    {/* ===== DASHBOARD STATS ===== */}
                    <Row className="g-3 mb-4">
                      <Col xs={12} md={4}>
                        <Card className="shadow-sm border-0 bg-primary text-white">
                          <Card.Body>
                            <h6>Total Student Enrolled</h6>
                            <h2>{encount}</h2>
                          </Card.Body>
                        </Card>
                      </Col>
            
                      <Col xs={12} md={4}>
                        <Card className="shadow-sm border-0 bg-success text-white">
                          <Card.Body>
                            <h6>Total Courses</h6>
                            <h2>{coursecount}</h2>
                          </Card.Body>
                        </Card>
                      </Col>
            
                      <Col xs={12} md={4}>
                        <Card className="shadow-sm border-0 bg-warning text-dark">
                          <Card.Body>
                            <h6>Total Revenue</h6>
                            <h2>{revenue}</h2>
                          </Card.Body>
                        </Card>
                      </Col>
                    </Row>
            
                    {/* ===== PAYMENT MONITORING ===== */}
                    {/* <Row className="g-3 mb-4">
                      <Col xs={12} md={6}>
                        <Card className="shadow-sm border-0 bg-success text-white">
                          <Card.Body>
                            <h6>Total Revenue</h6>
                            <h2>₹{revenue}</h2>
                          </Card.Body>
                        </Card>
                      </Col>
            
                      <Col xs={12} md={6}>
                        <Card className="shadow-sm border-0 bg-info text-white">
                          <Card.Body>
                            <h6>Total Enrollments</h6>
                            <h2>{encount}</h2>
                          </Card.Body>
                        </Card>
                      </Col>
                    </Row> */}
            
                    {/* ===== REPORTS ===== */}
                    <Row>
                      <Col xs={12}>
                        <Card className="shadow-sm border-0">
                          <Card.Body className="d-flex flex-column flex-md-row justify-content-between align-items-md-center">
                            <div className="container">
              <h2>Course Comments</h2>
              {/* <p>Contact form detailed data</p>             */}
              <table className="table table-bordered">
                <thead>
                  <tr>
                    <th>Course Name</th>
                    <th>Student Name</th>
                    <th>Comments</th>
                    {/* <th>Message</th> */}
                  </tr>
                </thead>
                <tbody>
                  {comments.map((a)=>(
                  <tr key={a._id}>
                    <td>{a.courseName}</td>
                    <td>{a.studentName}</td>
                    <td>{a.courseComment}</td>
                    {/* <td>{a.message}</td> */}
                  </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            
                          </Card.Body>
                        </Card>
                      </Col>
                    </Row>
            
                  </Container>
                </div>
            
            
        </div>
    );
}

export default Instructor;