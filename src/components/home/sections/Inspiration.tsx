import Container from "../../../components/layout/Container.component";
import Button from "../../../components/shared/form/Button.component";
import { Link } from "react-router-dom";
import nanduRayImage from "../../../assets/nandu-ray-ji.png";

const Inspiration = () => {
  return (
    <section className="bg-white py-24">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-2">
          {/* Image */}

          <div className="flex justify-center">
            <img
              src={nanduRayImage}
              alt="Nandu Ray Ji"
              className="w-full max-w-md rounded-3xl object-cover shadow-xl"
            />
          </div>

          {/* Content */}

          <div>
            <span className="text-sm font-semibold uppercase tracking-[0.3em] text-teal-700">
              Our Inspiration
            </span>

            <h2 className="mt-4 text-4xl font-bold text-slate-900">
              Nandu Ray Ji
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              Nandu Ray Vidya Mandir is inspired by the ideals, values
              and vision of Nandu Ray Ji. The school believes that
              education is not only about academic excellence but also
              about building character, discipline and responsibility
              towards society.
            </p>

            <p className="mt-6 leading-8 text-slate-600">
              Through quality education and moral values, we strive to
              nurture confident, compassionate and responsible citizens
              who can contribute positively to the nation.
            </p>

            <div className="mt-10">
              <Link to="/about">
                <Button>
                  Read His Journey
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Inspiration;