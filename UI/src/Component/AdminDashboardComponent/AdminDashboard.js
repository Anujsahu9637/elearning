import { useEffect, useState } from 'react';
import './AdminDashboard.css';
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { apiurlcontact, apiurlcourse, apiurlenrollment, apiurlnews, apiurluser } from '../../ApiUrl';
import axios from 'axios';

function AdminDashboard(){
        const [courses,setcourses]=useState([]);
        const [studentcount,setStudentCount]=useState();
        const [instructorcount,setInstructorCount]=useState();
        const [coursecount,setCourseCount]=useState();
        const [encount,setEnCount]=useState();
        const [revenue,setRevenue]=useState();
        const [contactdata,setcontactdata]=useState([]);
        const [newsdata,setnewsdata]= useState([]);

    useEffect(()=>{
        axios.get(apiurlcourse+"fatch?status=1").then((res)=>{
            setcourses(res.data);
            console.log(res.data.length);
            setCourseCount(res.data.length);
        }).catch()
        axios.get(apiurlnews+"fetch1").then((res)=>{
            setnewsdata(res.data);
            
        }).catch()
        

    },[]);

        useEffect(()=>{
        axios.get(apiurlcontact+"fetch1").then((res)=>{
            setcontactdata(res.data);
            console.log(res.data);
            //setCourseCount(res.data.length);
        }).catch((e)=>{console.log(e)})


    },[]);

        useEffect(()=>{
        axios.get(apiurlenrollment+"fetchcount").then((res)=>{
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



 const handleDownload = (type) => {
    alert(`Downloading ${type} report`);
    // connect backend API here
  };
    return (
        <>
               <div className="p-3">

      <Container fluid>

        {/* PAGE TITLE */}
        <h2 className="mb-4">Admin Dashboard</h2>

        {/* ===== DASHBOARD STATS ===== */}
        <Row className="g-3 mb-4">
          <Col xs={12} md={4}>
            <Card className="shadow-sm border-0 bg-primary text-white">
              <Card.Body>
                <h6>Total Instructor</h6>
                <h2>{instructorcount}</h2>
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
                <h6>Active Students</h6>
                <h2>{studentcount}</h2>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* ===== PAYMENT MONITORING ===== */}
        <Row className="g-3 mb-4">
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
        </Row>

        {/* ===== REPORTS ===== */}
        <Row>
          <Col xs={12}>
            <Card className="shadow-sm border-0">
              <Card.Body className="d-flex flex-column flex-md-row justify-content-between align-items-md-center">
                <div className="container">
  <h2>Contact Data</h2>
  <p>Contact form detailed data</p>            
  <table className="table table-bordered">
    <thead>
      <tr>
        <th>Name</th>
        <th>Email</th>
        <th>Subject</th>
        <th>Message</th>
      </tr>
    </thead>
    <tbody>
      {contactdata.map((a)=>(
      <tr key={a._id}>
        <td>{a.name}</td>
        <td>{a.email}</td>
        <td>{a.subject}</td>
        <td>{a.message}</td>
      </tr>
      ))}
    </tbody>
  </table>
</div>


              </Card.Body>
            </Card>
          </Col>
        </Row>
 {/* ===== newsdata ===== */}
        <Row>
          <Col xs={12}>
            <Card className="shadow-sm border-0">
              <Card.Body className="d-flex flex-column flex-md-row justify-content-between align-items-md-center">
                <div className="container">
  <h2>Newsletter data</h2>
  {/* <p>Contact form detailed data</p>             */}
  <table className="table table-bordered">
    <thead>
      <tr>
        <th>Emails</th>
        
      </tr>
    </thead>
    <tbody>
      {newsdata.map((a)=>(
      <tr key={a._id}>
        <td>{a.email}</td>
        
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


    
        </>
    );
}

export default AdminDashboard;