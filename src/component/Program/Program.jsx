import React from "react";
import "./Program.css";
import program1 from "../../assests/program-1.png";
import program2 from "../../assests/program-2.png";
import program3 from "../../assests/program-3.png";

export default function Program(){
const cards = [
  { img: program1, title: "Computer Science", desc: "B.Tech / M.Tech / Short Courses" },
  { img: program2, title: "Business Studies", desc: "MBA / BBA / Executive Programs" },
  { img: program3, title: "Design & Arts", desc: "B.Des / Short Courses" }
];

  return (
    <section id="programs" className="section">
      <div className="container">
        <h2 style={{textAlign:"center", marginBottom:8}}>Our Programs</h2>
        <p className="section-subtitle" style={{textAlign:"center", marginBottom:28}}>Industry-aligned diplomas, degrees & certification courses.</p>

        <div className="grid-3">
          {cards.map((c, i) => (
            <div className="prog-card" key={i}>
              <img src={c.img} alt={c.title} />
              <div className="prog-body">
                <h3>{c.title}</h3>
                <p className="prog-desc">{c.desc}</p>
                <div className="prog-actions">
                  <a className="prog-link" href="#contact">Apply</a>
                  <button className="btn btn-ghost">Details</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
