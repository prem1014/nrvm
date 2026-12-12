
import { Link } from "react-router-dom";

const academicPrograms = [
  {
    level: "Pre-Primary",
    classes: "Nursery • LKG • UKG",
    description:
      "A joyful beginning through play-based learning, creativity, storytelling, and foundational skills.",
    icon: "🌱",
    color: "bg-emerald-50",
    accent: "text-emerald-600",
    border: "border-emerald-100",
  },
  {
    level: "Primary",
    classes: "Class I – V",
    description:
      "Building strong foundations in languages, mathematics, environmental studies, and essential life skills.",
    icon: "📚",
    color: "bg-blue-50",
    accent: "text-blue-600",
    border: "border-blue-100",
  },
  {
    level: "Middle School",
    classes: "Class VI – VIII",
    description:
      "Encouraging curiosity, logical thinking, conceptual understanding, and independent learning.",
    icon: "🔬",
    color: "bg-purple-50",
    accent: "text-purple-600",
    border: "border-purple-100",
  },
  {
    level: "Secondary",
    classes: "Class IX – X",
    description:
      "Focused academic preparation, subject mastery, practical application, and examination readiness.",
    icon: "🎓",
    color: "bg-orange-50",
    accent: "text-orange-600",
    border: "border-orange-100",
  },
];

const learningFeatures = [
  {
    title: "Concept-Based Learning",
    description:
      "We encourage students to understand concepts deeply rather than simply memorising information.",
    icon: "💡",
  },
  {
    title: "Activity-Based Education",
    description:
      "Learning becomes meaningful through activities, demonstrations, projects, and classroom participation.",
    icon: "🧩",
  },
  {
    title: "Individual Attention",
    description:
      "Recognising that every child learns differently, we value personal guidance and academic support.",
    icon: "🤝",
  },
  {
    title: "Holistic Development",
    description:
      "Academic learning is complemented by creativity, discipline, confidence, and essential life skills.",
    icon: "🌟",
  },
];

const subjects = [
  "English",
  "Hindi",
  "Mathematics",
  "Science",
  "Social Studies",
  "Computer Education",
];

function Academics() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-900">
        <div className="absolute -right-20 -top-24 h-80 w-80 rounded-full bg-blue-400/10 blur-3xl" />
        <div className="absolute -bottom-32 left-1/4 h-80 w-80 rounded-full bg-indigo-400/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-2">

            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-blue-100">
                <span>📖</span>
                Our Academic Excellence
              </span>

              <h1 className="mt-7 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                Learning today,
                <span className="block text-blue-300">
                  leading tomorrow.
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-blue-100/80 sm:text-lg">
                At NRVM School, we believe education is more than
                textbooks and examinations. It is about nurturing
                curiosity, building confidence, and preparing
                students for a brighter future.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <a
                  href="#programs"
                  className="inline-flex items-center gap-3 rounded-xl bg-white px-6 py-3.5 font-semibold text-blue-950 shadow-lg transition hover:-translate-y-1 hover:bg-blue-50"
                >
                  Explore Classes
                  <span>→</span>
                </a>

                <Link
                  to="/contact"
                  className="inline-flex items-center rounded-xl border border-white/20 px-6 py-3.5 font-medium text-white transition hover:bg-white/10"
                >
                  Contact School
                </Link>
              </div>
            </div>

            {/* Academic Illustration */}
            <div className="relative hidden lg:block">
              <div className="absolute inset-0 rotate-6 rounded-[2rem] bg-blue-400/10" />

              <div className="relative rounded-[2rem] border border-white/15 bg-white/10 p-8 shadow-2xl backdrop-blur-xl">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-blue-100/70">
                      Discover your potential
                    </p>
                    <h2 className="mt-2 text-3xl font-bold text-white">
                      Learn. Grow. Achieve.
                    </h2>
                  </div>

                  <div className="text-5xl">🎓</div>
                </div>

                <div className="mt-10 grid grid-cols-2 gap-4">
                  {[
                    { icon: "📘", title: "Knowledge" },
                    { icon: "🧠", title: "Thinking" },
                    { icon: "🎨", title: "Creativity" },
                    { icon: "🚀", title: "Growth" },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-white/10 bg-white/5 p-5"
                    >
                      <div className="text-3xl">{item.icon}</div>
                      <p className="mt-3 font-semibold text-white">
                        {item.title}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 rounded-xl bg-blue-400/10 p-4">
                  <p className="text-center text-sm font-medium text-blue-100">
                    Every child has the potential to shine.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
            Our Approach
          </span>

          <h2 className="mt-4 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
            Education that builds
            <span className="text-blue-600"> strong foundations</span>
          </h2>

          <p className="mt-6 text-base leading-8 text-slate-500">
            Our academic approach focuses on developing a strong
            understanding of subjects, encouraging questions,
            and helping students apply their knowledge in
            everyday life.
          </p>
        </div>
      </section>

      {/* Academic Programs */}
      <section
        id="programs"
        className="mx-auto max-w-7xl px-5 pb-20 sm:px-8 lg:px-12"
      >
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-sm font-bold uppercase tracking-widest text-blue-600">
              Academic Programs
            </span>

            <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
              A journey through learning
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-slate-500">
            Supporting students at every stage of their
            educational journey.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {academicPrograms.map((program) => (
            <article
              key={program.level}
              className={`group rounded-2xl border ${program.border} bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl`}
            >
              <div
                className={`flex h-16 w-16 items-center justify-center rounded-2xl ${program.color} text-3xl transition group-hover:scale-110`}
              >
                {program.icon}
              </div>

              <h3 className="mt-6 text-xl font-bold text-slate-900">
                {program.level}
              </h3>

              <p className={`mt-2 text-sm font-semibold ${program.accent}`}>
                {program.classes}
              </p>

              <p className="mt-4 text-sm leading-7 text-slate-500">
                {program.description}
              </p>

              <div className="mt-6 border-t border-slate-100 pt-5">
                <span className={`text-sm font-semibold ${program.accent}`}>
                  Learning journey →
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Teaching Methodology */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12">
          <div className="grid items-center gap-14 lg:grid-cols-2">

            <div>
              <span className="text-sm font-bold uppercase tracking-widest text-blue-600">
                Teaching Methodology
              </span>

              <h2 className="mt-4 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
                Making learning
                <span className="block text-blue-600">
                  meaningful and engaging.
                </span>
              </h2>

              <p className="mt-6 leading-8 text-slate-500">
                We aim to create an environment where students
                feel encouraged to explore, participate, ask
                questions, and develop a lifelong love for learning.
              </p>

              <div className="mt-8 space-y-4">
                {[
                  "Clear and structured classroom learning",
                  "Encouragement of curiosity and questions",
                  "Practical examples and real-world applications",
                  "Continuous academic guidance",
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-green-100 text-sm font-bold text-green-600">
                      ✓
                    </span>

                    <p className="text-sm leading-6 text-slate-600">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-3xl bg-blue-50 p-6 sm:p-8">
                <div className="text-4xl">🧮</div>
                <h3 className="mt-5 text-lg font-bold text-slate-900">
                  Logical Thinking
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-500">
                  Developing reasoning and problem-solving skills.
                </p>
              </div>

              <div className="mt-10 rounded-3xl bg-orange-50 p-6 sm:p-8">
                <div className="text-4xl">🎨</div>
                <h3 className="mt-5 text-lg font-bold text-slate-900">
                  Creative Learning
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-500">
                  Encouraging imagination and expression.
                </p>
              </div>

              <div className="-mt-10 rounded-3xl bg-purple-50 p-6 sm:p-8">
                <div className="text-4xl">🔍</div>
                <h3 className="mt-5 text-lg font-bold text-slate-900">
                  Exploration
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-500">
                  Learning through observation and discovery.
                </p>
              </div>

              <div className="rounded-3xl bg-emerald-50 p-6 sm:p-8">
                <div className="text-4xl">🤝</div>
                <h3 className="mt-5 text-lg font-bold text-slate-900">
                  Teamwork
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-500">
                  Building cooperation and communication.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Subjects */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-blue-600">
            Curriculum
          </span>

          <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
            Subjects that inspire knowledge
          </h2>

          <p className="mt-5 leading-7 text-slate-500">
            A balanced academic curriculum designed to
            strengthen understanding across disciplines.
          </p>
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-4">
          {subjects.map((subject, index) => (
            <div
              key={subject}
              className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-sm transition hover:border-blue-300 hover:shadow-md"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-sm font-bold text-blue-600">
                {index + 1}
              </span>

              <span className="font-semibold text-slate-700">
                {subject}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Learning Features */}
      <section className="bg-slate-100">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12">
          <div className="mb-12 text-center">
            <span className="text-sm font-bold uppercase tracking-widest text-blue-600">
              Our Learning Values
            </span>

            <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
              Beyond the classroom
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {learningFeatures.map((feature) => (
              <div
                key={feature.title}
                className="rounded-2xl bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="text-4xl">{feature.icon}</div>

                <h3 className="mt-5 text-lg font-bold text-slate-900">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-500">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl bg-gradient-to-r from-blue-900 to-indigo-800 px-8 py-12 text-center shadow-xl sm:px-12 sm:py-16">
          <h2 className="text-3xl font-bold text-white sm:text-4xl">
            Give your child a brighter tomorrow.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 text-blue-100/80">
            Discover the learning environment at NRVM School
            and take the first step towards your child's
            educational journey.
          </p>

          <div className="mt-8">
            <Link
              to="/contact"
              className="inline-flex items-center gap-3 rounded-xl bg-white px-7 py-4 font-semibold text-blue-900 transition hover:-translate-y-1 hover:bg-blue-50"
            >
              Enquire About Admissions
              <span>→</span>
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}

export default Academics;
