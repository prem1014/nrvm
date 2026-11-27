import Container from "../layout/Container.component";
import SectionTitle from "../layout/Section.component";
import { schoolData } from "./data";

const Timeline = () => {
  return (
    <section className="bg-slate-50 py-24">
      <Container>
        <SectionTitle
          title="Our Journey"
          subtitle="A journey of building a strong educational foundation and shaping the future."
        />

        <div className="relative mt-20">
          {/* Center Line */}
          <div className="absolute left-8 top-0 hidden h-full w-1 rounded bg-teal-200 lg:block" />

          <div className="space-y-12">
            {schoolData.timeLine.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="relative flex flex-col gap-6 lg:flex-row lg:gap-10"
                >
                  {/* Icon */}

                  <div className="z-10 flex h-16 w-16 items-center justify-center rounded-full bg-teal-700 text-white shadow-lg">
                    <Icon size={28} />
                  </div>

                  {/* Card */}

                  <div className="flex-1 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                    <span className="rounded-full bg-teal-100 px-4 py-2 text-sm font-semibold text-teal-700">
                      {item.year}
                    </span>

                    <h3 className="mt-5 text-2xl font-bold text-slate-900">
                      {item.title}
                    </h3>

                    <p className="mt-4 leading-8 text-slate-600">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Timeline;