import React from "react";
import Card from "../components/common/Card";
import Button from "../components/common/Button";

export default function Home() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-6">ALX Listing App</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card
          title="Cozy Apartment"
          description="A cozy apartment in the city center with all amenities."
          imageUrl="/assets/house1.jpg"
        />
        <Card
          title="Luxury Villa"
          description="Spacious villa with pool and ocean view."
          imageUrl="/assets/house2.jpg"
        />
      </div>

      <div className="mt-6">
        <Button label="Explore More" onClick={() => alert("More Listings")} />
      </div>
    </div>
  );
}
