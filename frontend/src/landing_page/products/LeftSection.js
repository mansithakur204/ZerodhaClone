import React from "react";
import ExternalLink from "../ExternalLink";

function LeftSection({
  imageURL,
  productName,
  productDescription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) {
  return (
    <div className="container mt-5">
      <div className="row ">
        <div className="col-12 col-md-6">
          <img src={imageURL} alt={productName} />
        </div>
        <div className="col-12 col-md-6 p-5 mt-5">
          <h1>{productName}</h1>
          <p>{productDescription}</p>
          <div>
            {tryDemo && <ExternalLink href={tryDemo} className="me-5">Try Demo <i aria-hidden="true" className="fa-solid fa-arrow-right-long"></i></ExternalLink>}
            <ExternalLink href={learnMore}>Learn More <i aria-hidden="true" className="fa-solid fa-arrow-right-long"></i></ExternalLink>
          </div>
          <div className="mt-3">
            {googlePlay && (
              <ExternalLink href={googlePlay} className="me-4">
                <img src="/media/images/googlePlayBadge.svg" alt="Get it on Google Play" />
              </ExternalLink>
            )}
            {appStore && (
              <ExternalLink href={appStore}>
                <img src="/media/images/appstoreBadge.svg" alt="Download on the App Store" />
              </ExternalLink>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default LeftSection;
