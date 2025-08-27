import React from "react";
import CardComponent from "./CardComponent";

const ServiceTest = () => {
  return (
    <div className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

      <CardComponent
        name="Website Development"
        description="Professional web development service for your business or portfolio."
        price={500}
        availability={true}
        category="IT Services"
        image="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=60"
      />

      <CardComponent
        name="Graphic Design Package"
        description="Creative logo, banners, and brand identity designs."
        price={200}
        availability={true}
        category="Design Services"
        image="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=60"
      />

      <CardComponent
        name="Digital Marketing"
        description="SEO, social media marketing, and ad campaigns for business growth."
        price={350}
        availability={true}
        category="Marketing Services"
        image="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=60"
      />
      
    </div>
  );
};

export default ServiceTest;
