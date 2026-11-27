import { HiOutlineEye, HiOutlineFlag } from "react-icons/hi2";

import Container from "../layout/Container.component";
import SectionTitle from "../layout/Section.component";

import { schoolData } from "./data";

const VisionMission = () => {
  return (
    <section className="bg-slate-50 py-24">
      <Container>
        <SectionTitle
          title="Vision & Mission"
          subtitle="Our vision and mission guide every step we take towards building a brighter future for our students."
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          {/* Vision */}

          <div className="group rounded-3xl border border-slate-200 bg-white p-10 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-100 text-teal-700">
              <HiOutlineEye size={34} />
            </div>

            <h3 className="mt-8 text-3xl font-bold text-slate-900">
              Our Vision
            </h3>

            <p className="mt-6 leading-8 text-slate-600">
              {schoolData.vision}
            </p>
          </div>

          {/* Mission */}

          <div className="group rounded-3xl border border-slate-200 bg-white p-10 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-100 text-amber-600">
              <HiOutlineFlag size={34} />
            </div>

            <h3 className="mt-8 text-3xl font-bold text-slate-900">
              Our Mission
            </h3>

            <p className="mt-6 leading-8 text-slate-600">
              {schoolData.mission}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default VisionMission;