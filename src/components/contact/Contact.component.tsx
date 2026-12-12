import { useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import { Link } from "react-router-dom";

type IconName = "location" | "phone" | "mail" | "arrow" | "clock" | "send" | "book";

const contactDetails: Array<{
  title: string;
  description: string;
  value: string;
  icon: IconName;
  color: string;
}> = [
  {
    title: "Visit Our Campus",
    description: "Meet us in person",
    value: "NRVM School Campus",
    icon: "location",
    color: "blue",
  },
  {
    title: "Call Our Office",
    description: "We're happy to help",
    value: "Add school phone number",
    icon: "phone",
    color: "orange",
  },
  {
    title: "Email Us",
    description: "Send your questions",
    value: "Add school email address",
    icon: "mail",
    color: "purple",
  },
];

function Icon({ name, className = "h-6 w-6" }: { name: IconName; className?: string }) {
  const icons = {
    location: (
      <>
        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    phone: (
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z" />
    ),
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
    arrow: <path d="M5 12h14m-7-7 7 7-7 7" />,
    clock: (
      <>
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
      </>
    ),
    send: (
      <>
        <path d="m22 2-7 20-4-9-9-4Z" />
        <path d="M22 2 11 13" />
      </>
    ),
    book: (
      <>
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" />
      </>
    ),
  };

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[name]}
    </svg>
  );
}

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    enquiry: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });

    setSubmitted(false);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Connect your school enquiry API here.
    console.log("School enquiry:", formData);

    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      phone: "",
      enquiry: "",
      message: "",
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-900">
        <div className="absolute -right-20 -top-24 h-80 w-80 rounded-full bg-blue-400/10 blur-3xl" />
        <div className="absolute -bottom-32 left-1/4 h-80 w-80 rounded-full bg-indigo-400/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-2">

            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-blue-100 backdrop-blur">
                <Icon name="book" className="h-4 w-4" />
                We're here to help
              </div>

              <h1 className="max-w-2xl text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                Let's connect and
                <span className="block text-blue-300">
                  shape a brighter future.
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-blue-100/80 sm:text-lg">
                Have a question about admissions, academics, or school
                activities? Our team at NRVM is always happy to hear
                from parents, students, and visitors.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <a
                  href="#contact-form"
                  className="inline-flex items-center gap-3 rounded-xl bg-white px-6 py-3.5 font-semibold text-blue-950 shadow-lg transition hover:-translate-y-1 hover:bg-blue-50"
                >
                  Send an Enquiry
                  <Icon name="arrow" className="h-5 w-5" />
                </a>

                <Link
                  to="/"
                  className="inline-flex items-center rounded-xl border border-white/20 px-6 py-3.5 font-medium text-white transition hover:bg-white/10"
                >
                  Back to Home
                </Link>
              </div>
            </div>

            {/* Hero Illustration */}
            <div className="relative hidden lg:block">
              <div className="relative mx-auto max-w-md">
                <div className="absolute inset-0 rotate-6 rounded-[2rem] bg-blue-400/10" />

                <div className="relative rounded-[2rem] border border-white/15 bg-white/10 p-8 shadow-2xl backdrop-blur-xl">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-blue-100/70">
                        Welcome to
                      </p>
                      <h2 className="mt-1 text-3xl font-bold text-white">
                        NRVM
                      </h2>
                    </div>

                    <div className="rounded-2xl bg-white/10 p-4 text-blue-200">
                      <Icon name="book" className="h-9 w-9" />
                    </div>
                  </div>

                  <div className="mt-10 space-y-4">
                    {[
                      "Admissions & Enquiries",
                      "Academic Information",
                      "Parent & Student Support",
                    ].map((item, index) => (
                      <div
                        key={item}
                        className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 p-4"
                      >
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-400/20 text-sm font-bold text-blue-200">
                          0{index + 1}
                        </div>

                        <span className="text-sm font-medium text-white">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>

                  <p className="mt-8 border-t border-white/10 pt-6 text-sm text-blue-100/70">
                    Every question matters. Every student counts.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="relative z-10 mx-auto -mt-8 max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-5 md:grid-cols-3">

          {contactDetails.map((item) => (
            <div
              key={item.title}
              className="group rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div
                className={`mb-5 flex h-14 w-14 items-center justify-center rounded-2xl ${
                  item.color === "blue"
                    ? "bg-blue-50 text-blue-600"
                    : item.color === "orange"
                    ? "bg-orange-50 text-orange-600"
                    : "bg-purple-50 text-purple-600"
                }`}
              >
                <Icon name={item.icon} className="h-6 w-6" />
              </div>

              <h3 className="text-lg font-bold text-slate-900">
                {item.title}
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                {item.description}
              </p>

              <p className="mt-4 break-words text-sm font-semibold text-blue-700">
                {item.value}
              </p>
            </div>
          ))}

        </div>
      </section>

      {/* Main Contact Section */}
      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-5">

          {/* Left Information */}
          <div className="lg:col-span-2">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-blue-600">
              Contact NRVM
            </span>

            <h2 className="mt-4 text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">
              We'd love to
              <span className="block text-blue-600">
                hear from you.
              </span>
            </h2>

            <p className="mt-5 leading-7 text-slate-500">
              Whether you're exploring our school for your child or
              looking for information about our programs, please
              send us your enquiry.
            </p>

            <div className="mt-10 rounded-2xl bg-blue-50 p-6">
              <div className="flex items-start gap-4">
                <div className="rounded-xl bg-white p-3 text-blue-600 shadow-sm">
                  <Icon name="clock" className="h-5 w-5" />
                </div>

                <div>
                  <h3 className="font-bold text-slate-900">
                    School Office Hours
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    Monday – Saturday
                    <br />
                    Add your school's office timings
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="font-bold text-slate-900">
                Looking for admission?
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                Select Admission Enquiry in the form and our
                team can assist you with the next steps.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div
            id="contact-form"
            className="rounded-3xl border border-slate-100 bg-white p-6 shadow-xl shadow-slate-200/50 sm:p-10 lg:col-span-3"
          >
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900">
                Send us a message
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Fill in the details below to contact our school.
              </p>
            </div>

            {submitted && (
              <div
                role="status"
                className="mb-6 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700"
              >
                Thank you for your enquiry! Your form data
                has been captured. Connect your backend to
                send it to the school.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Full Name <span className="text-red-500">*</span>
                  </label>

                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Email Address <span className="text-red-500">*</span>
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="phone"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Phone Number
                  </label>

                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter your phone number"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                  />
                </div>

                <div>
                  <label
                    htmlFor="enquiry"
                    className="mb-2 block text-sm font-semibold text-slate-700"
                  >
                    Enquiry Type <span className="text-red-500">*</span>
                  </label>

                  <select
                    id="enquiry"
                    name="enquiry"
                    required
                    value={formData.enquiry}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                  >
                    <option value="">Select enquiry type</option>
                    <option value="Admission">Admission Enquiry</option>
                    <option value="Academic">Academic Information</option>
                    <option value="Fee">Fee Structure</option>
                    <option value="Transport">Transport Facility</option>
                    <option value="General">General Enquiry</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Your Message <span className="text-red-500">*</span>
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your enquiry here..."
                  className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                />
              </div>

              <button
                type="submit"
                className="group inline-flex w-full items-center justify-center gap-3 rounded-xl bg-blue-600 px-6 py-4 font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700 sm:w-auto"
              >
                Submit Enquiry

                <Icon
                  name="send"
                  className="h-4 w-4 transition group-hover:translate-x-1"
                />
              </button>

              <p className="text-xs leading-5 text-slate-400">
                Your information will be used only to respond
                to your enquiry.
              </p>
            </form>
          </div>

        </div>
      </section>

      {/* Location Section */}
      <section className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-8 rounded-3xl bg-slate-100 p-8 sm:p-12 md:flex-row md:items-center">
            <div>
              <span className="text-sm font-bold uppercase tracking-widest text-blue-600">
                Find Us
              </span>

              <h2 className="mt-3 text-3xl font-bold text-slate-900">
                Visit NRVM School
              </h2>

              <p className="mt-3 max-w-xl leading-7 text-slate-500">
                We welcome parents, students, and visitors
                to our campus. Contact the school office
                for directions and visiting information.
              </p>
            </div>

            <a
              href="https://www.google.com/maps"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center justify-center gap-3 rounded-xl bg-slate-900 px-6 py-4 font-semibold text-white transition hover:bg-blue-700"
            >
              Open Google Maps
              <Icon name="arrow" className="h-5 w-5" />
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}

export default Contact;
