import React from "react";
import ServiceImg from "../assets/service1_img.jpeg"


const Services = () => {
  const services = [
    {
      title: "Product Design",
      description: "Welcome to the Services page of Nexpioneer.",
      image: "https://flowbite.com/docs/images/blog/image-1.jpg",
      link: "#",
      buttonText: "Read more",
    },
    {
      title: "Web Development",
      description: "We create stunning and functional websites.",
      image: "https://flowbite.com/docs/images/blog/image-2.jpg",
      link: "#",
      buttonText: "Read more",
    },
    {
      title: "Mobile App Development",
      description: "Building mobile applications for all platforms.",
      image: "https://flowbite.com/docs/images/blog/image-3.jpg",
      link: "#",
      buttonText: "Read more",
    },
    {
      title: "Digital Marketing",
      description: "Helping you reach your audience effectively.",
      image: "https://flowbite.com/docs/images/blog/image-4.jpg",
      link: "#",
      buttonText: "Read more",
    },
    {
      title: "SEO Services",
      description: "Optimizing your website for search engines.",
      image: ServiceImg,
      link: "#",
      buttonText: "Read more",
    },
    {
      title: "Content Creation",
      description: "Creating engaging content for your brand.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5qPCUp7RF2nN-SXM5b470E-VwQKPlQF3w0A&s",
      link: "#",
      buttonText: "Read more",
    },
  ];
 

  return (
    <div className=" p-12  min-h-screen bg-gray-100">
     <h1 className="text-4xl font-bold text-center text-indigo-600">Our Services</h1>
     <p className="mt-2 text-lg text-center text-gray-600">Welcome to the Services page of <span className="font-semibold text-indigo-500">Nextpioneer</span>.</p>

      {/* srevices list */}
      <div className="flex p-12  flex-wrap justify-center bg-gray-100 gap-2">
        {services.map((service,index)=>{
          return(
            <div key={index}  className="max-w-sm bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
          <a href="#">
            <img
              className="rounded-t-lg h-[250px] w-full object-cover"
              src={service.image}
            
            />
          </a>
          
          <div className="p-5">
            <a href={service.link}>
              <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                {service.title}
              </h5>
            </a>
            <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
              {service.description}
            </p>
            <a
              href="#"
              className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
            >
              {service.buttonText}
              <svg
                className="rtl:rotate-180 w-3.5 h-3.5 ms-2"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 14 10"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M1 5h12m0 0L9 1m4 4L9 9"
                />
              </svg>
            </a>
          </div>
        </div>
          )

        })}
      </div>
    </div>
  );
};

export default Services;
