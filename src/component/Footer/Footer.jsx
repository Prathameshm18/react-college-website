import React from "react";
import "./Footer.css";

export default function Footer(){
  return (
    <footer style={{background:"#0F1724", color:"#E6EEF8", padding:"28px 0"}}>
      <div className="container" style={{display:"flex", justifyContent:"space-between", alignItems:"center", gap:12}}>
        <div style={{display:"flex", gap:12, alignItems:"center"}}>
          {/* <img src="/Assets/logo.png" alt="logo" style={{width:44}} /> */}
          <div>
            <div style={{fontWeight:700}}>CollegeName</div>
            <div style={{fontSize:13, color:"#94A3B8"}}>© {new Date().getFullYear()} All rights reserved</div>
          </div>
        </div>

        <div style={{fontSize:14, color:"#94A3B8"}}>123 College Road, City • +91 99999 99999 • admissions@college.edu</div>
      </div>
    </footer>
  );
}
