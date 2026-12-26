import React from "react";
import { Link } from "react-router-dom";

const stack = [
  ["React", "Landing site and dashboard"],
  ["Express", "API, login and order matching"],
  ["MongoDB", "Users, orders and holdings"],
];

function TechStack() {
  return (
    <div className="container mt-5">
      <div className="row text-center">
        <h1>Built with</h1>
        {stack.map(([name, use]) => (
          <div className="col-12 col-md-4 p-3 mt-4" key={name}>
            <h2 className="fs-4">{name}</h2>
            <p className="text-muted">{use}</p>
          </div>
        ))}
        <Link to="/signup" className="p-3 btn btn-primary fs-5 my-5" style={{ width: "auto", margin: "0 auto" }}>
          Signup Now
        </Link>
      </div>
    </div>
  );
}

export default TechStack;
