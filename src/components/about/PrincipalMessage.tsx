import { HiOutlineAcademicCap } from "react-icons/hi2";

import Container from "../layout/Container.component";
import SectionTitle from "../layout/Section.component";

import { schoolData } from "./data";

const PrincipalMessage = () => {
  return (
    <section className="bg-white py-24">
      <Container>
        <SectionTitle
          title="Principal's Message"
          subtitle="A message from the leadership guiding our students towards excellence."
        />

        <div className="mt-16 grid items-center gap-16 lg:grid-cols-2">
          {/* Principal Image */}

          <div className="relative mx-auto">
            <img
              src={schoolData.principalMessage.image}
              alt={schoolData.principalMessage.name}
              className="w-full max-w-md rounded-3xl object-cover shadow-xl"
            />

            <div className="absolute -bottom-6 -right-6 rounded-2xl bg-teal-700 p-5 text-white shadow-xl">
              <HiOutlineAcademicCap size={36} />
            </div>
          </div>

          {/* Message */}

          <div>
            <blockquote className="border-l-4 border-teal-600 pl-6 italic text-xl leading-9 text-slate-700">
              "{schoolData.principalMessage.quote}"
            </blockquote>

            <div className="mt-8 space-y-6 text-lg leading-8 text-slate-600">
              {schoolData.principalMessage.message
                .trim()
                .split("\n\n")
                .map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
            </div>

            <div className="mt-10">
              <h3 className="text-2xl font-bold text-slate-900">
                {schoolData.principalMessage.name}
              </h3>

              <p className="text-teal-700 font-medium">
                {schoolData.principalMessage.designation}
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default PrincipalMessage;