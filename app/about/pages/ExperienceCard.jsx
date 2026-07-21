// "use client";
// import React from "react";
// import Image from "next/image";

// const orbitItems = [
//   { id: 1, img: "/images/logo1.jpg", title:"Mentdesk Technologies", description:"", otherDetails:"", Project:[{name:"", stack:"", description:"", subtitle:"", others:""}] },
//   { id: 2, img: "/images/logo2.jpg", title:"Securra Health", description:"", otherDetails:"", Project:[{name:"", stack:"", description:"", subtitle:"", others:""}] },
//   { id: 3, img: "/images/logo3.jpg", title:"Rsoft Technologies", description:"", otherDetails:"", Project:[{name:"", stack:"", description:"", subtitle:"", others:""}] },
// ];

// const ExperienceCard = () => {
//   return (
//     <>
//       <div className="w-full min-h-screen flex items-center justify-center container-responsive-xl relative overflow-hidden !my-24">
//         {/* Top Circle */}
//         <div className="absolute w-20 h-20 sm:w-28 sm:h-28 lg:w-48 lg:h-48 xl:w-64 xl:h-64 bg-white rounded-full top-[10%] left-[18%] md:left-[5%] lg:left-0 z-20" />

//         {/* Center Area */}
//         <div className="relative flex items-center justify-center w-[300px] sm:w-[450px] lg:w-[550px] xl:w-[800px] aspect-square">
//           {/* Ripple Circles */}
//           <div className="ripple w-[300px] h-[300px] sm:w-[500px] sm:h-[500px] lg:w-[700px] lg:h-[700px] xl:w-[900px] xl:h-[900px] border-2 border-b-gray-50" />

//           <div className="ripple delay-2 w-[400px] h-[400px] sm:w-[600px] sm:h-[600px] lg:w-[800px] lg:h-[800px] xl:w-[1000px] xl:h-[1000px] border-2 border-b-gray-50" />

//           <div className="ripple delay-3 w-[500px] h-[500px] sm:w-[700px] sm:h-[700px] lg:w-[900px] lg:h-[900px] xl:w-[1100px] xl:h-[1100px] border-2 border-b-gray-50" />

//           {/* Revolving Images */}
//           {/* <div className="orbit-ring" aria-hidden="true">
//             {orbitItems.map(({ img, label }, index) => (
//               <div
//                 key={label}
//                 className="orbit-item"
//                 style={{
//                   "--angle": `${(360 / orbitItems.length) * index}deg`,
//                   "--angle-negative": `${-(360 / orbitItems.length) * index}deg`,
//                   "--orbit-icon-size": "clamp(2.5rem, 8.5vw, 8.5rem)",
//                   "--orbit-size":
//                     "calc(100% + var(--orbit-icon-size) + (var(--orbit-gap) * 5))",
//                 }}
//               >
//                 <div className="orbit-icon orbit-image">
//                   <Image
//                     src={img}
//                     alt=""
//                     fill
//                   />
//                 </div>
//               </div>
//             ))}
//           </div> */}

//           {/* Center Circle */}
//           <div className="relative z-10 w-full h-full bg-[var(--color-foreground)] rounded-full" />
//         </div>

//         {/* Bottom Circle */}
//         <div className="absolute w-20 h-20 sm:w-28 sm:h-28 lg:w-48 lg:h-48 xl:w-64 xl:h-64 bg-white rounded-full bottom-[10%] right-[18%] md:right-[5%] lg:right-0 z-20" />
//       </div>
//     </>
//   );
// };

// export default ExperienceCard;
"use client";
import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, MousePointerClick } from "lucide-react";
import Popup from "../../utilities/Popup";

const orbitItems = [
  {
    id: 1,
    img: "/images/logo1.jpg",
    title: "Mentdesk Technologies",
    role: "Software Engineer",
    location: "Chennai, India",
    description:
      "Worked as a Full Stack Developer, building responsive web applications and REST APIs.",
    otherDetails:
      "Focused on HTML/CSS, Jquery, Ajax and UI framework for Bootstrap. Collaborated with designers and QA teams to deliver production-ready features.",
    Project: [
      {
        name: "Asset Management System",
        stack: "Jquery/Ajax, Bootstrap, javascript",
        description:
          "Developed a role-based task management application with authentication, CRUD operations, and team collaboration features.",
        subtitle: "Full Stack Development",
        others:
          "Implemented authentication, REST APIs, dashboard analytics, and responsive UI.",
      },
      {
        name: "Service Desk Management",
        stack: "Laravel, Bootstrap, MySQL",
        description:
          "Developed a Live Asset Tracking System with geolocation, QR code scanning, and barcode scanning for efficient asset management.",
        subtitle: "Web Application",
        others:
          "Integrated Respsonive UI Modules and optimized DOM Manipulation.",
      },
    ],
  },
  {
    id: 2,
    img: "/images/logo2.jpg",
    title: "Securra Health",
    role: "Frontend Developer",

    location: "Chennai, India",
    description:
      "Contributed to healthcare management solutions with a focus on secure and scalable applications.",
    otherDetails:
      "Worked closely with backend APIs, patient management modules, and responsive frontend development.",
    Project: [
      {
        name: "Ministry of Health (MoH)",
        stack: "Next Js, Tailwind CSS, SWT, React Query",
        description:
          "Built modules for patient registration, appointment scheduling, and doctor management for a Saudi Arabian government healthcare platform.",
        subtitle: "Healthcare Platform",
        others:
          "Improved UI performance and Created Calender Module for both Geogorian and Hijri Date conversion.",
      },
      {
        name: "Securra health 2.0",
        stack: "React JS, MUI, React Query, ",
        description:
          "Designed dashboards displaying patient statistics and healthcare reports in Patient Module.",
        subtitle: "Patient Module with CRUD Operration",
        others: "Implemented reusable React components and responsive layouts.",
      },
    ],
  },
  {
    id: 3,
    img: "/images/logo3.jpg",
    title: "Rsoft Technologies",
    role: "Web Developer",
    location: "Chennai, India",
    description:
      "Currently working as a Software Developer, developing AI-powered SaaS applications and enterprise web solutions.",
    otherDetails:
      "Working with Next.js, React, GSAP, Playwright, Tailwind CSS, Laravel, and MySQL while contributing to product development and UI improvements.",
    Project: [
      {
        name: "Realtors Robot (R2)",
        stack: "Next.js, React, GSAP, Tailwind CSS",
        description:
          "Developed responsive landing pages, animations, reusable components, and optimized performance.",
        subtitle: "Website Design",
        others:
          "Implemented GSAP animations, mobile responsiveness, and SEO-friendly pages.",
      },
      {
        name: "Rsoft Ai (R1)",
        stack: "Next.js, React, GSAP, Tailwind CSS, React Kino",
        description:
          "Developed responsive landing pages, animations, reusable components, and optimized performance for Both web and Mobile applications.",
        subtitle: "Website Design",
        others:
          "Implemented GSAP animations, mobile responsiveness, and SEO-friendly pages.",
      },
      {
        name: "CRM Platform",
        stack: "Jquery, Bootstrap, javascript",
        description:
          "Created reusable UI modules for Customer Relationship Management and collaborated with the Product Manager and Designer to build tables and popups that display all options clearly while reducing click events.",
        subtitle: "Web Applications",
        others:
          "Implemented GSAP animations, mobile responsiveness, and SEO-friendly pages.",
      },
    ],
  },
];

const slideVariants = {
  enter: (direction) => ({
    x: direction > 0 ? 120 : -120,
    opacity: 0,
    scale: 0.96,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (direction) => ({
    x: direction > 0 ? -120 : 120,
    opacity: 0,
    scale: 0.96,
  }),
};

const ExperienceCard = () => {
  const [[activeIndex, direction], setActiveIndex] = useState([0, 0]);
  const [openPopup, setOpenPopup] = useState(false);
  const activeItem = orbitItems[activeIndex];

  const paginate = (nextDirection) => {
    setActiveIndex(([currentIndex]) => {
      const nextIndex =
        (currentIndex + nextDirection + orbitItems.length) % orbitItems.length;

      return [nextIndex, nextDirection];
    });
  };

  return (
    <>
      <div className="w-full min-h-screen md:min-h-[125vh] lg:min-h-[150vh] flex items-center justify-center container-responsive-xl relative overflow-hidden !my-24">
        {/* Top Circle */}
        <motion.div
          initial={{ rotate: 90, opacity: 0 }}
          whileInView={{ rotate: -35, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="absolute w-20 h-20 sm:w-28 sm:h-28 grid place-content-center lg:w-48 lg:h-48 xl:w-64 xl:h-64 bg-[var(--color-violet)] rounded-full top-[10%] left-[0%] md:left-[5%] lg:left-0 z-20"
          // className="w-20 h-20 md:w-32 md:h-32 rounded-full aspect-square flex items-center justify-center bg-[var(--color-green)] text-[var(--color-foreground-secondary)]"
        >
          <p
            className="text-[var(--color-blue)]"
            style={{ fontSize: "clamp( 0.5rem, 1.5vw, 5rem)" }}
          >
            Professional <br /> Experience{" "}
          </p>
        </motion.div>
        {/* <div className="absolute w-20 h-20 sm:w-28 sm:h-28 lg:w-48 lg:h-48 xl:w-64 xl:h-64 bg-white rounded-full top-[10%] left-[18%] md:left-[5%] lg:left-0 z-20" /> */}

        {/* Center Area */}
        <div className="relative flex items-center justify-center w-[300px] sm:w-[350px] lg:w-[450px] xl:w-[600px] aspect-square">
          {/* Ripple Circles */}
          <div className="ripple w-[300px] h-[300px] sm:w-[500px] sm:h-[500px] lg:w-[700px] lg:h-[700px] xl:w-[900px] xl:h-[900px] border-2 border-b-gray-50" />
          <div className="ripple delay-2 w-[400px] h-[400px] sm:w-[600px] sm:h-[600px] lg:w-[800px] lg:h-[800px] xl:w-[1000px] xl:h-[1000px] border-2 border-b-gray-50" />
          <div className="ripple delay-3 w-[500px] h-[500px] sm:w-[700px] sm:h-[700px] lg:w-[900px] lg:h-[900px] xl:w-[1100px] xl:h-[1100px] border-2 border-b-gray-50" />

          {/* Center Carousel */}
          <div className="relative z-10 w-full h-full bg-[var(--color-foreground)] rounded-full overflow-hidden flex items-center justify-center text-[var(--color-blue)]">
            <button
              type="button"
              aria-label="Previous experience"
              onClick={() => paginate(-1)}
              className="absolute left-4 sm:left-8 z-30 grid place-items-center w-6 h-6 !bg-transparent sm:w-11 sm:h-11 rounded-full  text-[var(--color-blue)] shadow-md hover:bg-white"
            >
              <ChevronLeft size={18} />
            </button>

            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.article
                key={activeItem.id}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.45, ease: "easeOut" }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -60) paginate(1);
                  if (info.offset.x > 60) paginate(-1);
                }}
                className="w-[72%] sm:w-[70%] lg:w-[68%] max-h-[76%] overflow-y-auto text-center !px-2 scrollbar-hide [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
              >
                <div className="relative mx-auto !mb-3 sm:!mb-5 w-14 h-14 sm:w-24 sm:h-24 lg:w-32 lg:h-32 rounded-full aspect-square overflow-hidden border border-[var(--color-blue)]/10 bg-white shadow-md">
                  <Image
                    src={activeItem.img}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 56px, (max-width: 1024px) 80px, 96px"
                    className="object-cover"
                  />
                </div>

                <h3
                  className="font-semibold !mb-2"
                  style={{ fontSize: "clamp(1rem, 2.4vw, 2rem)" }}
                >
                  {activeItem.title}
                </h3>
                <small>{activeItem.location}</small>
                <h6>{activeItem.role}</h6>

                <p
                  className="opacity-75 !mb-2 mx-auto max-w-xl"
                  style={{ fontSize: "clamp(0.72rem, 1.1vw, 1rem)" }}
                >
                  {activeItem.description}
                </p>

                {/* <p
                  className="hidden sm:block opacity-55 !mb-4 mx-auto max-w-xl"
                  style={{ fontSize: "clamp(0.7rem, 0.9vw, 0.9rem)" }}
                >
                  {activeItem.otherDetails}
                </p> */}

                {/* <div className="grid gap-2 sm:grid-cols-2 text-left">
                  {activeItem.Project.map((project) => (
                    <div
                      key={project.name}
                      className="rounded-md bg-white/70 border border-[var(--color-blue)]/10 !p-3"
                    >
                      <span
                        className="block font-medium text-[var(--color-blue)]/55 !mb-1"
                        style={{ fontSize: "clamp(0.62rem, 0.75vw, 0.78rem)" }}
                      >
                        {project.subtitle}
                      </span>
                      <h4
                        className="font-semibold !mb-1"
                        style={{ fontSize: "clamp(0.76rem, 1vw, 1rem)" }}
                      >
                        {project.name}
                      </h4>
                      <p
                        className="!mb-1 opacity-70"
                        style={{ fontSize: "clamp(0.64rem, 0.82vw, 0.82rem)" }}
                      >
                        {project.description}
                      </p>
                      <span
                        className="block opacity-55"
                        style={{ fontSize: "clamp(0.6rem, 0.72vw, 0.75rem)" }}
                      >
                        {project.stack}
                      </span>
                    </div>
                  ))}
                </div> */}
              </motion.article>
            </AnimatePresence>

            <button
              type="button"
              aria-label="Next experience"
              onClick={() => paginate(1)}
              className="absolute right-4 sm:right-8 z-30 grid place-items-center w-6 h-6 sm:w-11 sm:h-11 rounded-full !bg-transparent text-[var(--color-blue)] shadow-md hover:bg-white"
            >
              <ChevronRight size={18} />
            </button>

            <div className="absolute bottom-6 sm:bottom-12 flex items-center gap-2 z-30">
              {orbitItems.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`Show ${item.title}`}
                  onClick={() =>
                    setActiveIndex([index, index > activeIndex ? 1 : -1])
                  }
                  className={`h-2 rounded-full transition-all ${
                    index === activeIndex ?
                      "w-6 !bg-[var(--color-cream)]"
                    : "w-2 bg-[var(--color-blue)]/30"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Circle */}
        <motion.button
          type="button"
          aria-label={`View more about ${activeItem.title}`}
          onClick={() => setOpenPopup(true)}
          initial={{ rotate: 90, opacity: 0 }}
          whileInView={{ rotate: 35, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="absolute w-14 h-14 sm:w-20 sm:h-20 lg:w-28 lg:h-28 xl:w-48 xl:h-48 bg-[var(--color-cream)] rounded-full aspect-square bottom-[10%] right-[0%] grid place-content-center  md:right-[5%] lg:right-0 z-20 cursor-pointer"
          // className="w-20 h-20 md:w-32 md:h-32 rounded-full aspect-square flex items-center justify-center bg-[var(--color-green)] text-[var(--color-foreground-secondary)]"
        >
          <p
            className="text-[var(--color-blue)] flex items-center flex-col !mb-0"
            style={{ fontSize: "clamp( 0.5rem, 1vw, 5rem)" }}
          >
            Click to More <MousePointerClick />
          </p>
        </motion.button>

        <Popup
          isOpen={openPopup}
          onClose={() => setOpenPopup(false)}
          title={activeItem.title}
        >
          <div className="min-h-full text-[var(--color-blue)] !px-6 !py-16 sm:!px-10 lg:!px-20">
            <div className="mx-auto max-w-5xl">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-center !mb-10">
                <div className="relative w-20 h-20 sm:w-28 sm:h-28 rounded-full overflow-hidden border border-[var(--color-blue)]/10 bg-white shadow-md shrink-0">
                  <Image
                    src={activeItem.img}
                    alt={activeItem.title}
                    fill
                    sizes="112px"
                    className="object-cover"
                  />
                </div>

                <div>
                  <p className="uppercase tracking-wider text-sm opacity-60">
                    {activeItem.location}
                  </p>
                  <h2
                    className="font-semibold !mt-1"
                    style={{ fontSize: "clamp(1.8rem, 4vw, 4rem)" }}
                  >
                    {activeItem.title}
                  </h2>
                  <p className="!mt-2 text-lg opacity-75">{activeItem.role}</p>
                </div>
              </div>

              <p className="max-w-3xl text-base sm:text-lg opacity-80 !mb-4">
                {activeItem.description}
              </p>
              <p className="max-w-3xl text-base sm:text-lg opacity-65 !mb-10">
                {activeItem.otherDetails}
              </p>

              <div className="grid gap-4 md:grid-cols-2">
                {activeItem.Project.map((project) => (
                  <article
                    key={project.name}
                    className="rounded-lg border border-[var(--color-blue)]/10 bg-white/70 !p-5 shadow-sm"
                  >
                    <span className="block text-sm font-medium opacity-55 !mb-2">
                      {project.subtitle}
                    </span>
                    <h3 className="text-xl font-semibold !mb-2">
                      {project.name}
                    </h3>
                    <p className="opacity-75 !mb-3">{project.description}</p>
                    <p className="text-sm opacity-55 !mb-3">{project.stack}</p>
                    <p className="text-sm opacity-70">{project.others}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </Popup>
        {/* <div className="absolute w-20 h-20 sm:w-28 sm:h-28 lg:w-48 lg:h-48 xl:w-64 xl:h-64 bg-white rounded-full bottom-[10%] right-[18%] md:right-[5%] lg:right-0 z-20" /> */}
      </div>
    </>
  );
};

export default ExperienceCard;
