import { Link } from "react-router";

export const Header = () => {
  return (
    <div className="bg-black shadow-md">
      <div className="flex items-center justify-between px-4 md:px-8 py-4 max-w-8xl mx-auto">
        <div className="flex items-center gap-2">
          <i className="fa-solid fa-images text-purple-700 text-xl"></i>
          <Link to={"/"}>
            <p className="font-bold cursor-pointer text-black">Chicago Arts</p>
          </Link>
        </div>
        <div className="flex items-center gap-2">
          <Link to={"/"}>
            <p className="font-bold cursor-pointer text-white text-2xl">
              Chicago Arts
            </p>
          </Link>
        </div>
        <Link to={"/gallery"}>
          <button className="cursor-pointer bg-purple-700 text-white px-6 py-2 rounded-lg">
            My Gallery
          </button>
        </Link>
      </div>
    </div>
  );
};
