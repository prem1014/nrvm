import {
    HiOutlineShieldCheck,
    HiOutlineAcademicCap,
    HiOutlineHeart,
    HiOutlineLightBulb,
    HiOutlineUserGroup,
    HiOutlineSparkles,
    HiOutlineBuildingOffice2,
    HiOutlineComputerDesktop,
} from "react-icons/hi2";

export const schoolData = {
    name: "Nandu Ray Vidya Mandir",

    slogan: "Temple of Learning",

    established: 2026,

    description:
        "Nandu Ray Vidya Mandir is dedicated to providing quality education that nurtures academic excellence, discipline, moral values and holistic development. Our mission is to empower every student with knowledge, confidence and compassion to become responsible citizens and future leaders.",

    vision:
        "To become a leading institution that inspires students to achieve academic excellence while developing integrity, leadership and social responsibility.",

    mission:
        "To provide a safe, inclusive and innovative learning environment where every child is encouraged to discover their full potential.",
    coreValues: [
        {
            title: "Academic Excellence",
            description:
                "We strive for excellence in learning by encouraging curiosity, creativity and lifelong education.",
            icon: HiOutlineAcademicCap,
        },
        {
            title: "Integrity",
            description:
                "We believe in honesty, transparency and ethical values in every aspect of education.",
            icon: HiOutlineShieldCheck,
        },
        {
            title: "Discipline",
            description:
                "Self-discipline and responsibility help students become confident and successful individuals.",
            icon: HiOutlineSparkles,
        },
        {
            title: "Respect",
            description:
                "We nurture mutual respect for teachers, parents, peers and society.",
            icon: HiOutlineHeart,
        },
        {
            title: "Innovation",
            description:
                "We encourage critical thinking, creativity and problem-solving through modern education.",
            icon: HiOutlineLightBulb,
        },
        {
            title: "Community",
            description:
                "Together we build a caring community where every child feels valued and inspired.",
            icon: HiOutlineUserGroup,
        },
    ],
    timeLine: [
        {
            year: "2026",
            title: "School Established",
            description:
                "Nandu Ray Vidya Mandir was established with a vision to provide quality education rooted in values and discipline.",
            icon: HiOutlineBuildingOffice2,
        },
        {
            year: "2026",
            title: "Admissions Started",
            description:
                "Admissions opened for the first academic session, welcoming young learners to begin their educational journey.",
            icon: HiOutlineUserGroup,
        },
        {
            year: "Future",
            title: "Smart Learning Campus",
            description:
                "Development of modern classrooms, digital learning resources and activity-based education.",
            icon: HiOutlineComputerDesktop,
        },
        {
            year: "Future",
            title: "Towards Excellence",
            description:
                "Our commitment is to build a centre of excellence that nurtures confident, responsible and future-ready students.",
            icon: HiOutlineAcademicCap,
        },
    ],
    principalMessage: {
        name: "Prem Prakash",
        designation: "Principal",

        image: "/images/principal.jpg",

        quote:
            "Education is not merely the acquisition of knowledge, but the development of character, confidence and compassion.",

        message: `
At Nandu Ray Vidya Mandir, we believe every child possesses unique
potential. Our mission is to provide a nurturing environment where
students grow academically, socially and morally.

We are committed to inspiring curiosity, encouraging creativity and
building responsible citizens who are prepared to meet the challenges
of tomorrow with confidence and integrity.

Together with parents and our dedicated teachers, we strive to create
a culture of excellence where every learner feels valued and empowered.
`,
    }
};