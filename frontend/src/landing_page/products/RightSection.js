import React from "react";
import ExternalLink from "../ExternalLink";

function RightSection({
  imageURL,
  productName,
  productDescription,
  learnMore,
}) {
   return (
    <div className="container mt-5">
      <div className="row">
       
        <div className="col-12 col-md-6 p-5 mt-5">
          <h1>{productName}</h1>
          <p>{productDescription}</p>
          <div>
            <ExternalLink href={learnMore}>Learn More <i aria-hidden="true" className="fa-solid fa-arrow-right-long"></i></ExternalLink>
          </div>
        </div>

         <div className="col-12 col-md-6">
          <img src={imageURL} alt={productName} />
        </div>
      </div>
    </div>
  );
}

export default RightSection;
