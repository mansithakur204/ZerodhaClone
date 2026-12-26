import React from "react";
import { Link } from "react-router-dom";

function RightSection({ imageURL, productName, productDescription }) {
  return (
    <div className="container mt-5">
      <div className="row align-items-center">
        <div className="col-12 col-md-6 p-5">
          <h1>{productName}</h1>
          <p>{productDescription}</p>
          <Link to="/signup">
            Try it <i aria-hidden="true" className="fa-solid fa-arrow-right-long"></i>
          </Link>
        </div>
        <div className="col-12 col-md-6">
          <img src={imageURL} alt={productName} className="screenshot" />
        </div>
      </div>
    </div>
  );
}

export default RightSection;
