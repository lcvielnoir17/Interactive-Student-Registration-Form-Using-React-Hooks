import React, { useState, useEffect } from "react";
import "./RegistrationForm.css";

function RegistrationForm() {

  const [studentName, setStudentName] = useState("");
  const [studentEmail, setStudentEmail] =useState("");
  const [selectedCourse, setSelectedCourse] = useState("");
  const [consentToEmails, setConsentToEmails] = useState(false);

  const [submittedData,setSubmittedData]=useState(null);
  const [formErrors,setFormErrors]=useState({});

  useEffect(()=>{

    if(submittedData){
      document.title=`Registered: ${submittedData.studentName}`;
    }else{
      document.title="Register for a Course";
    }

    console.log("RegistrationForm component mounted!");

  },[submittedData]);

  const handleSubmit=(e)=>{

    e.preventDefault();

    let errors={};

    if(studentName===""){
      errors.studentName="Student Name is required.";
    }

    if(studentEmail===""){
      errors.studentEmail="Student Email is required.";
    }else if(!/\S+@\S+\.\S+/.test(studentEmail)){
      errors.studentEmail="Please enter a valid email address.";
    }

    if(selectedCourse===""){
      errors.selectedCourse="Please select a course.";
    }

    setFormErrors(errors);

    if(Object.keys(errors).length===0){

      setSubmittedData({
        studentName,
        studentEmail,
        selectedCourse,
        consentToEmails
      });

    }

  };

  return (

    <div className="registration-form-container">

      <form className="registration-form" onSubmit={handleSubmit}>

        <div className="form-group">

          <label>Student Name</label>

          <input
            type="text"
            value={studentName}
            onChange={(e)=>setStudentName(e.target.value)}
          />

          {formErrors.studentName &&
            <p className="error-message">{formErrors.studentName}</p>
          }

        </div>

        <div className="form-group">

          <label>Student Email</label>

          <input
            type="email"
            value={studentEmail}
            onChange={(e)=>setStudentEmail(e.target.value)}
          />

          {formErrors.studentEmail &&
            <p className="error-message">{formErrors.studentEmail}</p>
          }

        </div>

        <div className="form-group">

          <label>Select Course</label>

          <select
            value={selectedCourse}
            onChange={(e)=>setSelectedCourse(e.target.value)}
          >

            <option value="">-- Please choose an option --</option>
            <option>React Fundamentals</option>
            <option>Advanced State Management</option>
            <option>Fullstack Development</option>
            <option>UI/UX Design Principles</option>

          </select>

          {formErrors.selectedCourse &&
            <p className="error-message">{formErrors.selectedCourse}</p>
          }

        </div>

        <div className="checkbox-group">

          <input
            type="checkbox"
            checked={consentToEmails}
            onChange={(e)=>setConsentToEmails(e.target.checked)}
          />

          <label>I agree to receive promotional emails</label>

        </div>

        <button type="submit">
          Register
        </button>

      </form>

      {submittedData && (

        <div className="submitted-data">

          <h2>Registration Successful!</h2>

          <p><strong>Name:</strong> {submittedData.studentName}</p>

          <p><strong>Email:</strong> {submittedData.studentEmail}</p>

          <p><strong>Course:</strong> {submittedData.selectedCourse}</p>

          <p>
            <strong>Promotional Emails:</strong>{" "}
            {submittedData.consentToEmails ? "Yes":"No"}
          </p>

        </div>

      )}

    </div>

  );

}

export default RegistrationForm;