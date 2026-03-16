import React, { forwardRef } from "react";

const ResumeTemplate2 = forwardRef(({ data }, ref) => {
  const defaultData = {
    name: "JESSICA ANDERSON",
    email: "jessica.anderson@email.com",
    phone: "+1 987 654 3210",
    location: "San Francisco, USA",
    title: "",
    objective: "Creative and detail-oriented Graphic Designer with over 5 years of experience in developing engaging and innovative digital and print designs. Proficient in Adobe Creative Suite, UI/UX design, branding, and visual storytelling. Adept at collaborating with clients and marketing teams to deliver compelling visuals that drive engagement. Passionate about design trends and committed to delivering high-quality creative solutions.",
    experience: [
      {
        title: "Senior Graphic Designer",
        company: "Creative Edge Agency (San Francisco, USA)",
        date: "2020 - Present",
        bullets: [
          "Led the design and development of branding materials, increasing brand visibility by 40%.",
          "Designed UI/UX layouts for web and mobile applications, improving user engagement.",
          "Created compelling marketing materials, including brochures, infographics, and social media visuals.",
          "Worked closely with clients to understand their design needs and deliver customized creative solutions.",
          "Mentored junior designers and provided creative direction for projects."
        ]
      },
      {
        title: "Graphic Designer",
        company: "PixelWorks Studio (Los Angeles, USA)",
        date: "2017 - 2020",
        bullets: [
          "Developed logo designs and corporate branding for clients, enhancing brand recognition.",
          "Designed website layouts and digital graphics, improving website traffic by 30%.",
          "Created engaging social media content for advertising campaigns, increasing engagement rates.",
          "Assisted in print production for magazines, flyers, and posters.",
          "Collaborated with marketing teams to develop visually appealing advertising materials."
        ]
      }
    ],
    education: [
      {
        degree: "Bachelor's Degree in Graphic Design",
        institution: "University of California, Berkeley, USA",
        date: "2017"
      }
    ],
    skills: [
      "Adobe Creative Suite (Photoshop, Illustrator, InDesign, XD)",
      "UI/UX Design & Prototyping",
      "Branding & Visual Identity",
      "Typography & Layout Design",
      "Social Media Graphics & Marketing Materials",
      "Print & Digital Media",
      "Web Design (HTML, CSS, WordPress)",
      "Creativity & Attention to Detail",
      "Communication & Client Collaboration"
    ]
  };

  const d = data || defaultData;
  const contactString = [d.location, d.phone].filter(Boolean).join(" \u2022 ");

  return (
    <div
      ref={ref}
      style={{
        width: "210mm",
        minHeight: "297mm",
        padding: "15mm 20mm",
        background: "white",
        color: "black",
        fontFamily: "'Calibri', 'Arial', sans-serif",
        boxSizing: "border-box",
        margin: "0 auto",
      }}
    >
      <style>{`
        * { box-sizing: border-box; }
        .t2-text { color: #000; font-size: 10pt; line-height: 1.5; }
        
        .t2-name { 
          font-size: 20pt; 
          font-weight: bold;
          text-transform: uppercase; 
          margin-bottom: 4pt;
        }
        .t2-contact { 
          font-size: 10pt; 
          margin-bottom: 2pt; 
        }
        hr.t2-header-line {
          border: none;
          border-top: 3px solid #000;
          margin: 12pt 0;
        }
        .t2-section-header { 
          font-weight: bold; 
          text-transform: uppercase; 
          font-size: 12pt;
          margin-bottom: 8pt;
          margin-top: 14pt;
        }
        .t2-item-header {
          display: flex;
          justify-content: space-between;
          align-items: baseline;
          margin-bottom: 2pt;
        }
        .t2-item-title { 
          font-weight: bold; 
          font-size: 10.5pt; 
        }
        .t2-item-date {
          font-size: 10pt;
        }
        .t2-item-subtitle { 
          font-size: 10pt; 
          margin-bottom: 4pt; 
        }
        .t2-bullets { 
          margin: 0; 
          padding-left: 18pt; 
        }
        .t2-bullets li { 
          margin-bottom: 3pt; 
        }
        .t2-skills-grid {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: 10px;
          padding-left: 18pt;
          margin: 0;
        }
        .t2-skills-grid li {
          margin-bottom: 4pt;
        }
      `}</style>

      {/* Header */}
      <div className="t2-name">{d.name}</div>
      <div className="t2-contact t2-text">
        {contactString}
      </div>
      {d.email && <div className="t2-contact t2-text">{d.email}</div>}
      <hr className="t2-header-line" />

      {/* Profile/Summary */}
      {d.objective && (
        <>
          <div className="t2-section-header">SUMMARY</div>
          <p className="t2-text" style={{ textAlign: "justify", margin: "0 0 10pt 0" }}>
            {d.objective}
          </p>
        </>
      )}

      {/* Skills */}
      {d.skills && d.skills.length > 0 && (
        <>
          <div className="t2-section-header">SKILLS</div>
          <ul className="t2-skills-grid t2-text">
            {d.skills.map((skill, i) => (
              <li key={i} dangerouslySetInnerHTML={{ __html: skill }} />
            ))}
          </ul>
        </>
      )}

      {/* Education */}
      {d.education && d.education.length > 0 && (
        <>
          <div className="t2-section-header">EDUCATION</div>
          {d.education.map((edu, i) => (
            <div key={i} style={{ marginBottom: "10pt" }} className="t2-text">
              <div className="t2-item-header">
                <div>{edu.degree || edu.institution}</div>
                <div className="t2-item-date">{edu.date}</div>
              </div>
              <div className="t2-item-subtitle">{edu.degree ? edu.institution : ""}</div>
              {edu.cgpa && <div style={{ marginBottom: "2pt" }}>CGPA: {edu.cgpa}</div>}
            </div>
          ))}
        </>
      )}

      {/* Work Experience */}
      {d.experience && d.experience.length > 0 && (
        <>
          <div className="t2-section-header">PROFESSIONAL EXPERIENCE</div>
          {d.experience.map((exp, i) => (
            <div key={i} style={{ marginBottom: "12pt" }}>
              <div className="t2-item-header">
                <div className="t2-item-title">{exp.title}</div>
                <div className="t2-item-date">{exp.date}</div>
              </div>
              <div className="t2-item-subtitle">{exp.company}</div>
              {exp.bullets && exp.bullets.length > 0 && (
                <ul className="t2-bullets t2-text">
                  {exp.bullets.map((b, bi) => (
                     <li key={bi} dangerouslySetInnerHTML={{ __html: b }} />
                  ))}
                </ul>
              )}
            </div>
          ))}
        </>
      )}

      {/* Certifications & Workshops */}
      {( (d.certifications && d.certifications.length > 0) || (d.workshops && d.workshops.length > 0) ) && (
        <>
          <div className="t2-section-header">CERTIFICATIONS & WORKSHOPS</div>
          <div className="t2-text">
            {d.certifications && d.certifications.length > 0 && (
              <>
                <strong>Certifications:</strong>
                <ul className="t2-bullets" style={{ marginBottom: "8pt", marginTop: "4pt" }}>
                  {d.certifications.map((cert, i) => <li key={i}>{cert}</li>)}
                </ul>
              </>
            )}

            {d.workshops && d.workshops.length > 0 && (
              <>
                <strong>Workshops:</strong>
                <ul className="t2-bullets" style={{ marginTop: "4pt" }}>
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

export default ResumeTemplate2;
