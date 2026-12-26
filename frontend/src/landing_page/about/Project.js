import React from "react";
import { Link } from "react-router-dom";
import ExternalLink from "../ExternalLink";
import links from "../../links";

function Project() {
  return (
    <div className="container">
      <div className="row p-5 mb-5 border-top text-center">
        <h1 className="mt-4">The project</h1>
        <p className="text-muted">
          Read the source code, or make an account and place your first order.
        </p>
        <p>
          <ExternalLink href={links.github} className="btn btn-outline-primary p-3 m-2">
            <i aria-hidden="true" className="fa-brands fa-github"></i> View on GitHub
          </ExternalLink>
          <Link to="/signup" className="btn btn-primary p-3 m-2">
            Open a demo account
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Project;
