import { Link } from "react-router-dom";
import logo from '../../assets/logo.png';

const Logo = (props: any) => {
  const { customStyle } = props;
  return (
    <Link to="/" className="flex items-center gap-3">
      <img
        src={logo}
        alt="Nandu Ray Vidya Mandir"
        className="h-12 w-12 rounded-full"
      />

      <div>
        <h2 className="font-bold text-lg text-slate-900" style={customStyle}>
          Nandu Ray
        </h2>

        <p className="text-sm text-slate-500">
          Vidya Mandir
        </p>
      </div>
    </Link>
  );
};

export default Logo;