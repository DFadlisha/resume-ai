import React, { forwardRef } from "react";

const ResumeTemplate = forwardRef(({ data }, ref) => {
  const defaultData = {
    name: "NURDHANIYAH FADLISHA BINTI HASNORFADLI",
    email: "fadlishadhaniyah@gmail.com",
    phone: "+6013-7138266",
    linkedin: "https://www.linkedin.com/in/dhaniyahfadlisha",
    location: "Kuala Lumpur, Malaysia",
    title: "SOFTWARE ENGINEERING STUDENT",
    objective: "Motivated third-year Software Engineering student seeking an internship opportunity to apply technical skills in Java, JavaScript, React.js, and Flutter while gaining hands-on experience in software development. Eager to contribute to innovative projects and learn from industry professionals in a collaborative environment.",
    experience: [
      {
        title: "Technical Support Intern",
        company: "Ishan Tech (M) Sdn Bhd",
        date: "March 2021 - July 2021",
        bullets: [
          "Provided comprehensive customer service and technical support to clients using ESET antivirus solutions",
          "Collaborated with marketing and project management departments to develop new service initiatives",
          "Improved equipment maintenance protocols and safety standards across client companies",
          "Enhanced problem-solving and communication skills through direct client interaction"
        ]
      }
    ],
    education: [
      {
        institution: "Universiti Teknologi Malaysia, Kuala Lumpur",
        degree: "Bachelor of Computer Science (Software Engineering) with Honours",
        date: "Expected Oct 2026",
        cgpa: "3.16",
        coursework: "Software Engineering, Object-Oriented Programming, Data Structures, Web & Mobile Development, Database Systems"
      },
      {
        institution: "Kolej Vokasional Datuk Seri Mohd Zin, Melaka",
        degree: "Diploma in Information Technology",
        date: "Graduated Sept 2021",
        cgpa: "3.41",
        coursework: "Computer System Maintenance, Network Security, Programming Languages, Database Fundamentals"
      }
    ],
    skills: [
      "<strong>Programming Languages:</strong> Java, JavaScript, C++, C#, PHP, Python, HTML, CSS",
      "<strong>Frameworks & Tools:</strong> React.js, Node.js, Flutter, Git, GitHub, VS Code, MySQL",
      "<strong>Soft Skills:</strong> Problem-solving, Team collaboration, Customer service, Cross-departmental communication"
    ],
    certifications: [
      "Cisco IT Essentials \u2013 Cisco Vocational Information Technology",
      "The Essentials of AI & Data Fundamentals Certificate"
    ],
    workshops: [
      "Introduction to Git and GitHub Workshop \u2013 Software Engineering Society UTMKL (June 2024)",
      "AI & Data Fundamentals Seminar \u2013 Mastering AI & Data Certifications (June 2024)",
      "Silent Symphony: Sign Language Workshop (April 2024)"
    ]
  };

  const d = data || defaultData;
  const themeLightBlue = "#dce4f0";

  const contactItems = [];
  if (d.phone) contactItems.push(d.phone);
  if (d.email) contactItems.push(d.email);
  if (d.location) contactItems.push(d.location);
  if (d.linkedin) {
    let displayLi = d.linkedin.replace(/^https?:\/\/(www\.)?/, '');
    contactItems.push(displayLi);
  } else if (defaultData.linkedin && !data) {
    let displayLi = defaultData.linkedin.replace(/^https?:\/\/(www\.)?/, '');
    contactItems.push(displayLi);
  }

  const contactString = contactItems.join(" | ");

  return (
    <div
      ref={ref}
      style={{
        width: "210mm",
        minHeight: "297mm",
        padding: "15mm 20mm",
        background: "white",
        color: "black",
        fontFamily: "'Arial', sans-serif",
        boxSizing: "border-box",
        margin: "0 auto",
      }}
    >
      <style>{`
        * { box-sizing: border-box; }
        .resume-text { color: #000; font-size: 10pt; line-height: 1.4; }
        
        .resume-name { 
          font-family: 'Times New Roman', serif; 
          font-size: 24pt; 
          text-align: center; 
          text-transform: uppercase; 
          margin-bottom: 2pt;
          font-weight: normal;
          letter-spacing: 1px;
        }
        .resume-title {
          text-align: center;
          font-size: 10pt;
          text-transform: uppercase;
          margin-bottom: 8pt;
          letter-spacing: 0.5px;
        }
        hr.header-line {
          border: none;
          border-top: 1px solid #000;
          margin: 8pt 0;
        }
        .resume-contact { 
          text-align: center; 
          font-size: 9pt; 
          margin-bottom: 14pt; 
        }
        .section-header { 
          background-color: ${themeLightBlue}; 
          text-align: center;
          font-weight: bold; 
          text-transform: uppercase; 
          font-size: 11pt;
          padding: 4pt 0;
          margin-bottom: 10pt;
          margin-top: 12pt;
        }
        .resume-item-header {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          margin-bottom: 2pt;
        }
        .resume-item-title { 
          font-weight: bold; 
          font-size: 10.5pt; 
        }
        .resume-item-date {
          font-size: 10pt;
        }
        .resume-item-subtitle { 
          font-style: italic; 
          font-size: 10pt; 
          margin-bottom: 4pt; 
        }
        .resume-bullets { 
          margin: 0; 
          padding-left: 18pt; 
        }
        .resume-bullets li { 
          margin-bottom: 3pt; 
        }
      `}</style>

      {/* Header */}
      <div className="resume-name">{d.name}</div>
      {d.title && <div className="resume-title">{d.title}</div>}
      <hr className="header-line" />
      <div className="resume-contact resume-text">
        {contactString}
      </div>

      {/* Profile/Summary */}
      {d.objective && (
        <>
          <div className="section-header">PROFESSIONAL SUMMARY</div>
          <p className="resume-text" style={{ textAlign: "justify", margin: "0 0 10pt 0" }}>
            {d.objective}
          </p>
        </>
      )}

      {/* Work Experience */}
      {d.experience && d.experience.length > 0 && (
        <>
          <div className="section-header">WORK EXPERIENCE</div>
          {d.experience.map((exp, i) => (
            <div key={i} style={{ marginBottom: "12pt" }}>
              <div className="resume-item-header">
                <div className="resume-item-title">{exp.title}</div>
                <div className="resume-item-date">{exp.date}</div>
              </div>
              <div className="resume-item-subtitle">{exp.company}</div>
              {exp.bullets && exp.bullets.length > 0 && (
                <ul className="resume-bullets resume-text">
                  {exp.bullets.map((b, bi) => (
                     <li key={bi} dangerouslySetInnerHTML={{ __html: b }} />
                  ))}
                </ul>
              )}
            </div>
          ))}
        </>
      )}

      {/* Education */}
      {d.education && d.education.length > 0 && (
        <>
          <div className="section-header">EDUCATION</div>
          {d.education.map((edu, i) => (
            <div key={i} style={{ marginBottom: "10pt" }} className="resume-text">
              <div className="resume-item-header">
                <div className="resume-item-title">{edu.degree || edu.institution}</div>
                <div className="resume-item-date">{edu.date}</div>
              </div>
              <div className="resume-item-subtitle">{edu.degree ? edu.institution : ""}</div>
              {edu.cgpa && <div style={{ marginBottom: "2pt" }}><strong>CGPA:</strong> {edu.cgpa}</div>}
              {edu.coursework && (
                <div style={{ marginTop: "2pt" }}>
                   <strong>Relevant Coursework:</strong> {edu.coursework}
                </div>
              )}
            </div>
          ))}
        </>
      )}

      {/* Skills */}
      {d.skills && d.skills.length > 0 && (
        <>
          <div className="section-header">SKILLS</div>
          <ul className="resume-bullets resume-text">
            {d.skills.map((skill, i) => (
              <li key={i} dangerouslySetInnerHTML={{ __html: skill }} />
            ))}
          </ul>
        </>
      )}

      {/* Certifications & Workshops */}
      {( (d.certifications && d.certifications.length > 0) || (d.workshops && d.workshops.length > 0) ) && (
        <>
          <div className="section-header">CERTIFICATIONS & WORKSHOPS</div>
          <div className="resume-text">
            {d.certifications && d.certifications.length > 0 && (
              <>
                <strong>Certifications:</strong>
                <ul className="resume-bullets" style={{ marginBottom: "8pt", marginTop: "4pt" }}>
                  {d.certifications.map((cert, i) => <li key={i}>{cert}</li>)}
                </ul>
              </>
            )}

            {d.workshops && d.workshops.length > 0 && (
              <>
                <strong>Workshops:</strong>
                <ul className="resume-bullets" style={{ marginTop: "4pt" }}>
                  {d.workshops.map((ws, i) => <li key={i}>{ws}</li>)}
                </ul>
              </>
            )}
          </div>
        </>
      )}

    </div>
  );
});

export default ResumeTemplate;
