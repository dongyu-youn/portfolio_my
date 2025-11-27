import { Link } from 'react-router-dom';

function Logo({ scrollToTop }) {
  return (
    <div className="flex items-center mt-12">
      <Link
        to="/"
        className="no-underline"
        id="logo"
        onClick={scrollToTop}
      >
        <img
          src="/images/logoa.png"
          alt="Logo"
          className="w-2/3   h-2/3 object-contain"
        />
      </Link>
    </div>
  );
}

export default Logo;
