import React from "react";
import "./App.css";

const App = () => {
  const name = "Muhammad Abdullah";
  const profession = "Frontend Developer";
  const experience = 2;

  const skills = ["HTML", "CSS", "JavaScript", "React"];

  const developers = [
    {
      id: 1,
      name: "Ali Afridi",
      profession: "Frontend Developer",
      experience: 2,
      skills: ["HTML", "CSS", "React"],
      image: "https://via.placeholder.com/100",
      bio: "Passionate about building UI",
    },
    {
      id: 2,
      name: "Ahmed khan",
      profession: "Backend Developer",
      experience: 3,
      skills: ["Node.js", "Express", "MongoDB"],
      image: "https://via.placeholder.com/100",
      bio: "Loves server-side development",
    },
    {
      id: 3,
      name: "Usman khan",
      profession: "Full Stack Developer",
      experience: 4,
      skills: ["React", "Node.js", "MySQL"],
      image: "https://via.placeholder.com/100",
      bio: "Builds complete web apps",
    },
  ];

  return (
    <>
      <div
        className="card-profile"
        style={{ display: "flex", flexDirection: "row" }}
      >
        <div className="profile-card" style={{ padding: "20px" }}>
          <img
            src="https://via.placeholder.com/100"
            alt="profile"
            className="profile-image"
          />

          <h2 className="profile-name" style={{ color: "blue" }}>
            {name}
          </h2>

          <p>{profession}</p>
          <p>Experience: {experience} years</p>

          <p>Frontend enthusiast who loves clean UI.</p>

          <ul className="skills-list">
            {skills.map((skill, index) => (
              <li key={index}>{skill}</li>
            ))}
          </ul>

          <button
            className="contact-button"
            style={{ backgroundColor: "black", color: "white" }}
          >
            Contact
          </button>
        </div>

        {developers.map((dev) => (
          <div key={dev.id} className="profile-card">
            <img src={dev.image} alt="profile" className="profile-image" />

            <h2 className="profile-name">{dev.name}</h2>

            <p>{dev.profession}</p>
            <p>Experience: {dev.experience} years</p>

            <p>{dev.bio}</p>

            <ul className="skills-list">
              {dev.skills.map((skill, index) => (
                <li key={index}>{skill}</li>
              ))}
            </ul>

            <button className="contact-button">Contact</button>
          </div>
        ))}
      </div>
    </>
  );
};

export default App;
