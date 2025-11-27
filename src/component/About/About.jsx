import React from "react";
import "./About.css";

// 1. Import the image
import aboutImg from "../../assests/about.png";
import playIcon from "../../assests/play-icon.png"; // Optional: Add this if you want the play button overlay later

export default function About(){
  return (
    <section id="about" className="section">
      <div className="container about-container">
        
        {/* Left Side: Image */}
        <div className="about-left">
          <img src={aboutImg} alt="about" className="about-img" />
          {/* If you want a play icon overlay, you can add it here later */}
        </div>

        {/* Right Side: Text Content */}
        <div className="about-right">
          <h3>ABOUT UNIVERSITY</h3>
          <h2>Nurturing Tomorrow's Leaders Today</h2>
          <p>
            Embark on a transformational educational journey with our university's 
            comprehensive education programs. Our cutting-edge curriculum is designed 
            to empower students with the knowledge, skills, and experiences needed to 
            excel in the dynamic field of education.
          </p>
          <p>
            With a focus on innovation, hands-on learning, and personalized mentorship, 
            our programs prepare aspiring educators to make a meaningful impact in 
            classrooms, schools, and communities.
          </p>
          
          <div style={{marginTop:18}}>
            <button className="btn btn-primary">Explore Campus</button>
          </div>
        </div>
        
      </div>
    </section>
  );
}