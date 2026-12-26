import React from 'react'
import ExternalLink from "../ExternalLink";
import links from "../../links";

function Hero() {
  return ( 
    <div className='container border-bottom mb-5'>
      <div className='text-center mt-5 p-3'>
      <h1>Technology</h1>
      <h3 className='text-muted mt-3 fs-4'>Sleek, modern and intuitive platforms</h3>
      <p className='mt-3 mb-5'>Check out our <ExternalLink href={links.investments} style={{textDecoration: "none"}}>investment offerings<i aria-hidden="true" className="fa-solid fa-arrow-right-long"></i></ExternalLink> </p>
      </div>
    </div>
   );
}

export default Hero ;