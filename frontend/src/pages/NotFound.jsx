import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="wrap max-w-2xl py-20 text-center">
      <h1 className="select-none text-[8rem] font-extrabold leading-none sm:text-[11rem]">
        4
        <span className="inline-block cursor-pointer text-cobalt transition-transform duration-700 hover:rotate-180">0</span>
        4
      </h1>
      <p className="mb-8 mt-4 font-serif text-xl text-mute">This page isn't in the notebook.</p>
      <Link to="/" className="btn">Go home</Link>
    </div>
  );
}
