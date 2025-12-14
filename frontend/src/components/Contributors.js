import React from "react";
import "./Contributors.css";

const Contributors = ({ contributors = [] }) => {
  return (
    <div className="contributors-container visible">
      <h3>CONTRIBUTORS</h3>
      <p>
        This Student OD Application was created by the following students as a
        summer internship project:
      </p>
      <div className="contributors-grid">
        {contributors.map((c) => {
          const key = `${c.name}-${c.roll}`;
          return (
            <div className="contributor" key={key}>
              <img src={`/${c.img}`} alt={c.name} className="contributor-img" />
              <div className="contributor-name">{c.name}</div>
              <div className="contributor-role">{c.roll}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Contributors;
