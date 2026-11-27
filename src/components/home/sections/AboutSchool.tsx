import { Link } from "react-router-dom";
import Container from "../../layout/Container.component";
import Button from "../../shared/form/Button.component";
import AboutHighlights from "./AboutHighLight";
import { highlights } from "../data/about";
import aboutSchoolImg from "../../../assets/about-school.png";

const AboutSchool = () => {
    return (
        <section className="bg-stone-50 py-24">
            <Container>
                <div className="grid items-center gap-16 lg:grid-cols-2">
                    {/* Left Image */}

                    <div className="relative">
                        <img
                            src={aboutSchoolImg}
                            alt="Nandu Ray Vidya Mandir"
                            className="h-[500px] w-full rounded-3xl object-cover shadow-xl"
                        />

                        <div className="absolute -bottom-8 -right-8 rounded-2xl bg-teal-700 px-8 py-6 text-white shadow-xl">
                            <p className="text-sm uppercase tracking-wider text-teal-100">
                                Established
                            </p>

                            <h3 className="text-3xl font-bold">2026</h3>

                            <p className="mt-1 text-sm font-medium">
                                Temple of Learning
                            </p>
                        </div>
                    </div>

                    {/* Right Content */}

                    <div>
                        <span className="text-sm font-semibold uppercase tracking-[0.3em] text-teal-700">
                            About Our School
                        </span>

                        <h2 className="mt-4 text-4xl font-bold text-slate-900">
                            Nandu Ray Vidya Mandir
                        </h2>

                        <p className="mt-6 leading-8 text-slate-600">
                            Nandu Ray Vidya Mandir is dedicated to nurturing young minds
                            through quality education, strong moral values and holistic
                            development. We strive to create a safe, inspiring and inclusive
                            environment where every child can discover their potential and
                            build the confidence to succeed in life.
                        </p>

                        <p className="mt-6 leading-8 text-slate-600">
                            Our focus extends beyond academics by encouraging creativity,
                            critical thinking, discipline and compassion, helping students
                            grow into responsible citizens and lifelong learners.
                        </p>

                        <AboutHighlights items={highlights} />

                        <div className="mt-10">
                            <Link to="/about">
                                <Button>Learn More</Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    );
};

export default AboutSchool;