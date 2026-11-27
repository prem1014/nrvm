import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import Container from "../../../components/layout/Container.component";
import Button from "../../../components/shared/form/Button.component";
import aboutSchoolImg from  "../../../assets/about-school.png";

const Hero = () => {
  return (
    <section
      className="
      relative
      flex
      min-h-screen
      items-center
      overflow-hidden
      "
    >
      {/* Background */}

      <img
        src={aboutSchoolImg}
        alt="School Campus"
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Overlay */}

      <div className="absolute inset-0 bg-slate-900/65" />

      <Container className="relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >
          <span className="rounded-full bg-amber-400/20 px-4 py-2 text-sm font-semibold text-amber-300">
            Temple of Learning
          </span>

          <h1 className="mt-6 text-5xl font-extrabold leading-tight text-white md:text-7xl">
            Nandu Ray
            <br />
            Vidya Mandir
          </h1>

          <p className="mt-6 text-lg leading-8 text-slate-200">
            Inspiring young minds with knowledge, discipline,
            innovation and values to prepare future leaders.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link to="/admission">
              <Button variant="secondary">
                Apply for Admission
              </Button>
            </Link>

            <Link to="/about">
              <Button variant="outline">
                Explore School
              </Button>
            </Link>
          </div>
        </motion.div>
      </Container>
    </section>
  );
};

export default Hero;