import React, { useRef } from "react";
import "./Testimonials.css";
import Slider from "react-slick";

// IMPORTANT: Import slick CSS files wherever your slider is defined
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Import your user images
import user1 from "../../assests/user-1.png";
import user2 from "../../assests/user-2.png";
import user3 from "../../assests/user-3.png";
import user4 from "../../assests/user-4.png";

export default function Testimonials() {
  // Use a Ref to control the slider programmatically
  const sliderRef = useRef(null);

  const testimonialsData = [
    {
      img: user1,
      name: "Emily Williams",
      place: "Educity, USA",
      text: "Choosing to pursue my degree at Educity was one of the best decisions I've ever made. The supportive community, state-of-the-art facilities, and commitment to academic excellence have truly exceeded my expectations."
    },
    {
      img: user2,
      name: "William Jackson",
      place: "Educity, USA",
      text: "The hands-on learning environment and experienced faculty helped me gain confidence in my skills. I feel ready to tackle real-world challenges thanks to the practical curriculum."
    },
    {
      img: user3,
      name: "Samantha Lee",
      place: "Educity, USA",
      text: "I was impressed by the diversity and inclusive culture on campus. It's a place where you can truly grow both personally and professionally while making lifelong friends."
    },
    {
        img: user4,
        name: "Michael Brown",
        place: "Educity, USA",
        text: "The career support services were outstanding. They guided me through internships and interviews, landing me a job before I even graduated."
    }
  ];

  // --- Custom Arrow Components ---
  // We create custom buttons and attach the slider's next/prev methods to them
  const CustomPrevArrow = (props) => {
    return (
      <button className="slider-arrow arrow-prev" onClick={() => sliderRef.current.slickPrev()}>
        {/* Simple HTML arrow, you can replace with an icon like <FaChevronLeft/> */}
        &#8592; 
      </button>
    );
  };

  const CustomNextArrow = (props) => {
    return (
      <button className="slider-arrow arrow-next" onClick={() => sliderRef.current.slickNext()}>
        &#8594;
      </button>
    );
  };


  // --- Slider Settings Configuration ---
  const settings = {
    dots: false,         // No dots at bottom
    infinite: true,      // Loops endlessly
    speed: 500,          // Animation speed
    slidesToShow: 2,     // Show 2 cards at a time on desktop
    slidesToScroll: 1,   // Scroll 1 at a time
    arrows: false,       // We are using custom arrows instead of default
    responsive: [        // Settings for smaller screens
      {
        breakpoint: 850, // Below 850px width...
        settings: {
          slidesToShow: 1, // ...show only 1 card
          slidesToScroll: 1
        }
      }
    ]
  };

  return (
    <section className="testimonials-section">
      <div className="container testimonial-container-relative">
        
        {/* Title Section */}
        <div className="title-box">
          <p>TESTIMONIALS</p>
          <h2>What Student Says</h2>
        </div>

        {/* The Slider Component */}
        {/* We pass the ref to control it with custom arrows */}
        <Slider ref={sliderRef} {...settings} className="testimonial-slider">
          {testimonialsData.map((data, index) => (
            // This div is needed for slick-slider spacing
            <div key={index} className="slide-padding-wrapper">
                 {/* The actual card */}
                <div className="testimonial-card">
                <div className="user-info">
                    <img src={data.img} alt={data.name} />
                    <div>
                        <h3>{data.name}</h3>
                        <span>{data.place}</span>
                    </div>
                </div>
                <p className="user-text">"{data.text}"</p>
                </div>
            </div>
          ))}
        </Slider>

        {/* Render Custom Arrows outside the slider but inside the relative container */}
        <CustomPrevArrow />
        <CustomNextArrow />

      </div>
    </section>
  );
}