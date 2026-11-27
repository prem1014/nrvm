import AboutSchool from "../home/sections/AboutSchool";
import VisionMission from "./Vission.component";
import CoreValues from "./CoreValues.component";
import OurInspiration from "../home/sections/Inspiration";
import Timeline from "./TimeLine.component";
import PrincipalMessage from "./PrincipalMessage";
// import WhyChooseNRVM from "./components/WhyChooseNRVM";
// import CallToAction from "./components/CallToAction";

const AboutPage = () => {
  return (
    <>
      <AboutSchool />

      <VisionMission />

      <CoreValues />

      <OurInspiration />

      <Timeline />

      <PrincipalMessage />

      {/* <WhyChooseNRVM />

      <CallToAction /> */}
    </>
  );
};

export default AboutPage;