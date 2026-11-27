import {
    FaFacebookF,
    FaInstagram,
    FaYoutube,
    FaPhoneAlt,
    FaMapMarkerAlt,
} from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { Link } from "react-router-dom";

import Container from "../layout/Container.component";
import Logo from "../layout/Logo.component";
import GoogleMap from "../shared/map/Map.component";

const Footer = () => {
    return (
        <footer className="mt-24 bg-slate-900 text-slate-300">
            <Container>
                <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
                    {/* School */}
                    <div>
                        <Logo customStyle={{ color: "#fff" }} />

                        <p className="mt-5 leading-7 text-slate-400">
                            Temple of Learning where knowledge, discipline and values
                            empower students to become responsible citizens and future
                            leaders.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="mb-5 text-xl font-semibold text-white">
                            Quick Links
                        </h3>

                        <ul className="space-y-3">
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/about">About</Link></li>
                            <li><Link to="/academics">Academics</Link></li>
                            <li><Link to="/facilities">Facilities</Link></li>
                            <li><Link to="/gallery">Gallery</Link></li>
                            <li><Link to="/contact">Contact</Link></li>
                        </ul>
                    </div>

                    {/* Important */}
                    <div>
                        <h3 className="mb-5 text-xl font-semibold text-white">
                            Important Links
                        </h3>

                        <ul className="space-y-3">
                            <li><Link to="/admission">Admission</Link></li>
                            <li><Link to="/notices">Notice Board</Link></li>
                            <li><Link to="/downloads">Downloads</Link></li>
                            <li><Link to="/holiday-list">Holiday List</Link></li>
                            <li><Link to="/privacy-policy">Privacy Policy</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="mb-5 text-xl font-semibold text-white">
                            Contact Us
                        </h3>

                        <div className="space-y-5">
                            <div className="flex gap-3">
                                <FaMapMarkerAlt className="mt-1 text-amber-400" />
                                <p>
                                    Nandu Ray Vidya Mandir
                                    <br />
                                    Kritpura Bazar, Baikuthpur, Gopalganj, Bihar - 841420
                                </p>
                            </div>

                            <div className="flex items-center gap-3">
                                <FaPhoneAlt className="text-amber-400" />
                                <span>+91 84460 12999</span>
                            </div>

                            <div className="flex items-center gap-3">
                                <MdEmail className="text-amber-400" />
                                <span>nandurayvidyamandir@gmail.com</span>
                            </div>

                            <div className="flex gap-4 pt-3">
                                <a href="#" className="rounded-full bg-slate-800 p-3 transition hover:bg-teal-700">
                                    <FaFacebookF />
                                </a>

                                <a href="#" className="rounded-full bg-slate-800 p-3 transition hover:bg-teal-700">
                                    <FaInstagram />
                                </a>

                                <a href="#" className="rounded-full bg-slate-800 p-3 transition hover:bg-red-600">
                                    <FaYoutube />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
                <div>
                    <h3 className="mb-5 text-xl font-semibold text-white">
                        Find Us
                    </h3>
                    <GoogleMap />
                    <div className="mt-6 flex justify-center">
                        <a
                            href="https://maps.app.goo.gl/31dKMszqNAU1Nk1W7"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-full bg-teal-700 px-6 py-3 font-semibold text-white transition hover:bg-teal-800"
                        >
                            📍 Get Directions
                        </a>
                    </div>
                </div>

                <div className="border-t border-slate-800 py-6 text-center text-sm text-slate-500">
                    © {new Date().getFullYear()} Nandu Ray Vidya Mandir. All Rights Reserved.
                </div>
            </Container>
        </footer>
    );
};

export default Footer;