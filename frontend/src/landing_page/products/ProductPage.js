import React from "react";
import Hero from "./Hero";
import LeftSection from "./LeftSection";
import RightSection from "./RightSection";
import TechStack from "./TechStack";

function ProductPage() {
  return (
    <>
      <Hero />
      <LeftSection
        imageURL="/media/images/dashboard.png"
        productName="Dashboard"
        productDescription="See your balance, holdings and watchlist in one place. Prices and profit and loss update every 3 seconds."
      />
      <RightSection
        imageURL="/media/images/order.png"
        productName="Orders"
        productDescription="Place market or limit orders for delivery or intraday. A limit order waits until its price is reached, and you can cancel it before that."
      />
      <LeftSection
        imageURL="/media/images/holdings.png"
        productName="Portfolio"
        productDescription="Track the average cost, current value and day change of every stock you own, with a chart of the whole portfolio."
      />
      <RightSection
        imageURL="/media/images/chart.png"
        productName="Price charts"
        productDescription="Open a live chart for any stock in your watchlist to see how its price moved in the last few minutes."
      />
      <TechStack />
    </>
  );
}

export default ProductPage;
