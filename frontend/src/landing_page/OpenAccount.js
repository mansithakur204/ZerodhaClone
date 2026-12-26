import React from 'react'
import { Link } from "react-router-dom";

function OpenAccount() {
  return ( 
     <div className="container p-5 mb-5">
      <div className="row text-center">

        <h1 className="mt-5">Open a TradeKite account</h1>
        <p>Free to use. Start with ₹1,00,000 of demo money.</p>
        <Link to="/signup" className="p-3 btn btn-primary  fs-5 mb-5" style={{width:"auto", margin: "0 auto"}}>Sign up now</Link>
      </div>
    </div>
   );
}

export default OpenAccount;