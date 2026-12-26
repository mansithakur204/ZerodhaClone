import React from "react";
import ExternalLink from "../ExternalLink";
import links from "../../links";

function Hero() {
  return (
    <div className="container border-bottom mb-5">
      <div className="text-center mt-5 p-3">
        <h1>Features</h1>
        <h3 className="text-muted mt-3 fs-4">Everything you need to practice trading</h3>
        <p className="mt-3 mb-5">
          The code is open.{" "}
          <ExternalLink href={links.github} style={{ textDecoration: "none" }}>
            See it on GitHub <i aria-hidden="true" className="fa-solid fa-arrow-right-long"></i>
          </ExternalLink>
        </p>
      </div>
    </div>
  );
}

export default Hero;
