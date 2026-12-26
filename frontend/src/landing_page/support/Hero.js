import React from "react";
import ExternalLink from "../ExternalLink";
import links from "../../links";

const quickTopics = [
  ["Track account opening", "Online Account Opening"],
  ["Track segment activation", "Account Modification and Segment Addition"],
  ["Intraday margins", "Margin/leverage, Product and Order types"],
  ["Kite user manual", "Kite Web and Mobile"],
];

function Hero({ search, onSearch, onTopic, onTrack }) {
  return (
    <section className="container-fluid" id="supportHero">
      <div className="py-5" id="supportWrapper">
        <h4>Support Portal</h4>
        <button className="hero-link" onClick={onTrack}>
          Track Tickets
        </button>
      </div>

      <div className="row p-md-5 m-md-5 mt-0">
        <div className="col-12 col-md-6 p-3 p-lg-5">
          <h1 className="fs-3">Search for an answer or browse help topics to create a ticket</h1>
          <input
            type="search"
            aria-label="Search help topics"
            placeholder="Eg. funds, IPO, kite, login..."
            value={search}
            onChange={(e) => onSearch(e.target.value)}
          />
          <div id="links-container">
            {quickTopics.map(([label, topic]) => (
              <button className="hero-link" key={label} onClick={() => onTopic(topic)}>
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="col-12 col-md-6 p-3 p-lg-5">
          <h1 className="fs-3">Featured</h1>
          <ol>
            <li>
              <ExternalLink href={links.supportPortal}>Zerodha support articles</ExternalLink>
            </li>
            <li>
              <ExternalLink href={links.charges}>List of charges</ExternalLink>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}

export default Hero;
