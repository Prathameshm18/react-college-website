import React from "react";
import "./Campus.css";
// 1. Make sure these paths match your actual folder name (assets vs assests)
import campus1 from "../../assests/gallery-1.png";
import campus2 from "../../assests/gallery-2.png";
import campus3 from "../../assests/gallery-3.png";
import campus4 from "../../assests/gallery-4.png";

export default function Campus(){
  // 2. ERROR WAS HERE: Do not use strings like "/assets/...". 
  // Use the variables you imported above.
  const imgs = [campus1, campus2, campus3, campus4];

  return (
    <section id="campus" className="section">
      <div className="container">
        <h2 style={{textAlign:"center"}}>Campus Life</h2>
        <p className="section-subtitle" style={{textAlign:"center"}}>Vibrant community, modern facilities.</p>

        <div className="grid-4" style={{marginTop:28}}>
          {imgs.map((s, i) => (
            <div key={i} className="campus-card">
              <img src={s} alt={`campus-${i}`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}