import React from "react";
import Hero from "./Hero";
import LeftSection from "./LeftSection";
import RightSection from "./RightSection";
import Universe from "./Universe";
import ExternalLink from "../ExternalLink";
import links from "../../links";

function ProductPage() {
  return (
    <>
      <Hero />
      <LeftSection
        imageURL="/media/images/kite.png"
        productName="Kite"
        productDescription="Our ultra-fast flagship trading platform with streaming market data, advanced charts, an elegant UI, and more. Enjoy the Kite experience seamlessly on your Android and iOS devices."
        tryDemo={links.kiteDemo}
        learnMore={links.kite}
        googlePlay={links.kitePlay}
        appStore={links.kiteAppStore}
      />
      <RightSection
        imageURL="/media/images/console.png"
        productName="Console"
        productDescription="The central dashboard for your Zerodha account. Gain insights into your trades and investments with in-depth reports and visualisations."
        learnMore={links.console}
      />

      <LeftSection
        imageURL="/media/images/coin.png"
        productName="Coin"
        productDescription="Buy direct mutual funds online, commission-free, delivered directly to your Demat account. Enjoy the investment experience on your Android and iOS devices."
        learnMore={links.coin}
        googlePlay={links.coinPlay}
        appStore={links.coinAppStore}
      />
      <RightSection
        imageURL="/media/images/kiteconnect.png"
        productName="Kite Connect API"
        productDescription="Build powerful trading platforms and experiences with our super simple HTTP/JSON APIs. If you are a startup, build your investment app and showcase it to our clientbase."
        learnMore={links.kiteConnect}
      />

      <LeftSection
        imageURL="/media/images/varsity.png"
        productName="Varsity mobile"
        productDescription="An easy to grasp, collection of stock market lessons with in-depth coverage and illustrations. Content is broken down into bite-size cards to help you learn on the go."
        learnMore={links.varsity}
        googlePlay={links.varsityPlay}
      />
      <p className="text-center mt-5 mb-5">Want to know more about our technology stack? Check out the <ExternalLink href={links.techBlog}>Zerodha.tech</ExternalLink> blog.</p>
      <Universe />
    </>
  );
}

export default ProductPage;
