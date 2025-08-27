import React from "react";
import CardComponent from "./CardComponent";

const Products = () => {
  return (
    <div className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <CardComponent
        name="Premium Laptop"
        description="High-performance laptop with 16GB RAM, 512GB SSD and Intel i7 processor."
        price={1200}
        availability={true}
        category="Electronics"
        image="https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=60"
      />

      <CardComponent
        name="Smartphone"
        description="Latest Android phone with 5G, 128GB storage, and 48MP camera."
        price={800}
        availability={false}
        category="Electronics"
        image="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=60"
      />

      <CardComponent
       name="Smart Tv"
        description="Noise-cancelling over-ear with deep bass."
        price={15000}
        availability={true}
        category="Electronics"
        image="https://fpdvision.com/cdn/shop/files/fpd-43-inch-palette-series-smart-tv-frameless-tv-google-tv-dolby-hdr-10-support-342745.png?v=1745474788" 
      />
    </div>
  );
};

export default Products;

