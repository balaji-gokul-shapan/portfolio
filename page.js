import Carousel from "./pages/Carousel";
import Hero from "./pages/Hero";
import Project from "./pages/Project";
import ShowCase from "./pages/ShowCase";

export default function Home() {
 
  return (
    <>
    {/* <div className="flex flex-col items-center gap-8"> */}
      <Hero/>
      <Project/>
      <ShowCase/>
      <Carousel/>
    {/* </div> */}
    </>
  );
}
