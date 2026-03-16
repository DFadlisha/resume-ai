import React, { forwardRef } from "react";

const ResumeTemplate3 = forwardRef(({ data }, ref) => {
  const defaultData = {
    name: "Alice Thompson",
    email: "alice.thompson@gmail.com",
    phone: "+44 7911 123456",
    location: "London, United Kingdom",
    title: "HR MANAGER",
    objective: "",
    experience: [
      {
        title: "Senior HR Manager",
        company: "XYZ Solutions, London, United Kingdom",
        date: "May 2021 - Present",
        bullets: [
          "Led recruitment strategy, managing the hiring process for over 50+ positions annually.",
          "Developed and implemented HR policies that enhanced employee satisfaction by 30%.",
          "Initiated employee training programs that improved performance metrics across departments.",
          "Collaborated with department heads to create tailored HR solutions to meet business objectives.",
          "Introduced new wellness programs that decreased employee absenteeism by 15%."
        ]
      },
      {
        title: "HR Generalist",
        company: "ABC Corp, London, United Kingdom",
        date: "Nov 2019 - May 2021",
        bullets: [
          "Handled full-cycle recruitment, onboarding, and training for all new hires.",
          "Developed performance appraisal processes and conducted quarterly reviews for 100+ employees.",
          "Implemented employee engagement strategies, improving retention rates by 20%.",
          "Administered benefits and compensation programs, ensuring compliance with legal standards.",
          "Coordinated employee relations initiatives to foster a positive and productive work environment."
        ]
      }
    ],
    education: [
      {
        degree: "MSc in Human Resources Management",
        institution: "University of London",
        date: "Sept 2017 - Jun 2018",
        cgpa: ""
      },
      {
        degree: "BSc in Business Administration",
        institution: "University of Oxford",
        date: "Sept 2014 - Jun 2017",
        cgpa: ""
      }
    ],
    skills: [
      "Employee Recruitment & Retention",
      "HR Policies & Compliance",
      "Employee Relations & Conflict Resolution",
      "Training & Development",
      "Performance Management Systems",
      "HRIS & ATS Systems (Workday, ADP, SAP SuccessFactors)",
      "Microsoft Office Suite (Excel, PowerPoint, Word)",
      "Data Analysis & Reporting"
    ]
  };

  const d = data || defaultData;
  const themeGray = "#e0e4eb"; // Light gray for sections
  
  return (
    <div
      ref={ref}
      style={{
        width: "210mm",
        minHeight: "297mm",
        padding: "15mm 20mm",
        background: "white",
        color: "black",
        fontFamily: "'Segoe UI', 'Arial', sans-serif",
        boxSizing: "border-box",
        margin: "0 auto",
      }}
    >
      <style>{`
        * { box-sizing: border-box; }
        .t3-text { color: #000; font-size: 10pt; line-height: 1.4; }
        
        .t3-header-container {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          margin-bottom: 12pt;
        }
        
        .t3-name-box {
          text-align: left;
        }
        .t3-name { 
          font-size: 24pt; 
          font-weight: bold;
          margin-bottom: 2pt;
          color: #1a1a1a;
        }
        .t3-title {
          font-size: 10.5pt;
          text-transform: uppercase;
          color: #333;
          letter-spacing: 0.5px;
        }
        
        .t3-contact-box {
          text-align: right;
          font-size: 9.5pt;
          color: #333;
          line-height: 1.5;
        }

        .t3-section-header { 
          background-color: ${themeGray}; 
          text-align: center;
          font-weight: bold; 
          text-transform: uppercase; 
          font-size: 10pt;
          padding: 3pt 0;
          margin-bottom: 12pt;
          margin-top: 10pt;
        }
        .t3-item-header {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          margin-bottom: 2pt;
        }
        .t3-item-title { 
          font-weight: bold; 
          font-size: 10.5pt; 
        }
        .t3-item-date {
          font-size: 10pt;
        }
        .t3-item-subtitle { 
          font-weight: bold;
          font-size: 10pt; 
          margin-bottom: 4pt; 
        }
        .t3-bullets { 
          margin: 0; 
          padding-left: 18pt; 
        }
        .t3-bullets li { 
          margin-bottom: 3pt; 
        }
      `}</style>

      {/* Header */}
      <div className="t3-header-container">
        <div className="t3-name-box">
          <div className="t3-name">{d.name}</div>
          {(d.title || d.objective) && <div className="t3-title">{d.title || "PROFESSIONAL"}</div>}
        </div>
        <div className="t3-contact-box">
          {d.phone && <div>{d.phone}</div>}
          {d.email && <div>{d.email}</div>}
          {d.location && <div>{d.location}</div>}
          {d.linkedin && <div>{d.linkedin}</div>}
        </div>
      </div>

      {/* Profile/Summary */}
      {d.objective && (
        <>
          <div className="t3-section-header">PROFESSIONAL SUMMARY</div>
          <p className="t3-text" style={{ textAlign: "justify", margin: "0 0 10pt 0" }}>
            {d.objective}
          </p>
        </>
      )}

      {/* Work Experience */}
      {d.experience && d.experience.length > 0 && (
        <>
          <div className="t3-section-header">WORK EXPERIENCE</div>
          {d.experience.map((exp, i) => (
            <div key={i} style={{ marginBottom: "12pt" }}>
              <div className="t3-item-header">
                <div className="t3-item-title">{exp.title}</div>
                <div className="t3-item-date">{exp.date}</div>
              </div>
              <div className="t3-item-subtitle">{exp.company}</div>
              {exp.bullets && exp.bullets.length > 0 && (
                <ul className="t3-bullets t3-text">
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
          <div className="t3-section-header">EDUCATION</div>
          {d.education.map((edu, i) => (
            <div key={i} style={{ marginBottom: "10pt" }} className="t3-text">
              <div className="t3-item-header">
                <div className="t3-item-title">{edu.degree || edu.institution}</div>
                <div className="t3-item-date">{edu.date}</div>
              </div>
              <div>{edu.degree ? edu.institution : ""}</div>
              {edu.cgpa && <div style={{ marginBottom: "2pt" }}>CGPA: {edu.cgpa}</div>}
              {edu.coursework && (
                <div style={{ marginTop: "2pt" }}>
                   Relevant Coursework: {edu.coursework}
                </div>
              )}
            </div>
          ))}
        </>
      )}

      {/* Skills */}
      {d.skills && d.skills.length > 0 && (
        <>
          <div className="t3-section-header">SKILLS</div>
          <ul className="t3-bullets t3-text" style={{ paddingLeft: "24pt" }}>
            {d.skills.map((skill, i) => (
              <li key={i} dangerouslySetInnerHTML={{ __html: skill }} />
            ))}
          </ul>
        </>
      )}

      {/* Certifications & Workshops */}
      {( (d.certifications && d.certifications.length > 0) || (d.workshops && d.workshops.length > 0) ) && (
        <>
          <div className="t3-section-header">CERTIFICATIONS & WORKSHOPS</div>
          <div className="t3-text">
            {d.certifications && d.certifications.length > 0 && (
              <>
                <strong>Certifications:</strong>
                <ul className="t3-bullets" style={{ marginBottom: "8pt", marginTop: "4pt" }}>
                  {d.certifications.map((cert, i) => <li key={i}>{cert}</li>)}
                </ul>
              </>
            )}

            {d.workshops && d.workshops.length > 0 && (
              <>
                <strong>Workshops:</strong>
                <ul className="t3-bullets" style={{ marginTop: "4pt" }}>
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

export default ResumeTemplate3;
