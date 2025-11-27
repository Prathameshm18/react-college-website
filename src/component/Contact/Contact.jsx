import React from "react";
import "./Contact.css";

// Import your icons
import msg_icon from "../../assests/msg-icon.png";
import mail_icon from "../../assests/mail-icon.png";
import phone_icon from "../../assests/phone-icon.png";
import location_icon from "../../assests/location-icon.png";

// Note: If you don't have white-arrow.png, you can use dark-arrow.png
// I will use CSS to make the dark arrow white (see CSS file)
import white_arrow from "../../assests/dark-arrow.png"; 

export default function Contact() {
  
  // This function handles the form submission
  const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    // Enter your Web3Forms Access Key here if you want it to work
    formData.append("access_key", "YOUR_ACCESS_KEY_HERE");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };

  return (
    <section id="contact" className="contact">
        
      {/* Title Section (Optional, based on your design) */}
      <div className="title-box">
         <p>CONTACT US</p>
         <h2>Get in Touch</h2>
      </div>

      <div className="contact-col-group">
        
        {/* Left Column: Contact Info */}
        <div className="contact-col">
          <h3>
            Send us a message <img src={msg_icon} alt="" />
          </h3>
          <p>
            Feel free to reach out through contact from or find our contact
            information below. Your feedback, questions, and suggestions are
            important to us as we strive to provide exceptional service to our
            university community.
          </p>
          <ul>
            <li>
              <img src={mail_icon} alt="" /> contact@gmail.com
            </li>
            <li>
              <img src={phone_icon} alt="" /> +1 123-246-7890
            </li>
            <li>
              <img src={location_icon} alt="" /> 77 Massachusetts Ave, Cambridge
              <br /> MA 02139, United States.
            </li>
          </ul>
        </div>

        {/* Right Column: Form */}
        <div className="contact-col">
          <form onSubmit={onSubmit}>
            <label>Your Name</label>
            <input type="text" name="name" placeholder="Enter your name" required />
            
            <label>Your Number</label>
            <input type="tel" name="phone" placeholder="Enter your mobile number" required />
            
            <label>Write Your Message</label>
            <textarea name="message" rows="6" placeholder="Enter your message" required></textarea>
            
            <button type="submit" className="btn dark-btn">
              Submit Now <img src={white_arrow} alt="" className="btn-arrow"/>
            </button>
          </form>
          <span style={{display:"block", marginTop:20}}>{result}</span>
        </div>
      </div>
    </section>
  );
}