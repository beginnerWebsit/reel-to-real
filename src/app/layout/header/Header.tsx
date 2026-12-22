import { Heart, ShoppingCart, TextAlignJustify } from "lucide-react";
import { FaAngleDown } from "react-icons/fa6";
import { Link } from "react-router";

const Header = () => {
  return (
    <header>
      <div className="flex justify-between items-center px-4 py-5 border-b border-neutral-muted">
        <div className="flex gap-8">
          <div className="font-second text-3xl text-primary">REEL TO REAL</div>
          <nav>
            <ul className="flex gap-6 h-full items-center">
              <li className="text-[16px] text-secondary">Shops</li>
              <li className="text-[16px] text-secondary">Contacts</li>
            </ul>
          </nav>
        </div>
        <div className="flex gap-8 items-center">
          <a href="#">
            <Heart className="w-5 h-5" />
          </a>
          <a href="#">
            <ShoppingCart className="w-5 h-5" />
          </a>
          {localStorage.getItem("currentUserId") ? (
            <Link to={"/profile"} className="uppercase text-[16px]">Profile</Link>
          ) : (
            <Link to={"/login"} className="uppercase text-[16px]">
              Login
            </Link>
          )}
        </div>
      </div>
      <div className=" border-b border-neutral-muted flex">
        <button className="max-w-60 w-full flex items-center p-4 text-[16px] uppercase ">
          <TextAlignJustify className="w-4 h-3 mr-3" />
          Catalog
          <FaAngleDown className="ml-auto w-3 h-3" />
        </button>
        <button className="max-w-60 w-full flex items-center p-4 border-x border-neutral-muted uppercase">
          Collections
          <FaAngleDown className="ml-auto w-3 h-3" />
        </button>
        <input
          type="text"
          placeholder="Find vinyl records or audio equipment"
          className="max-w-100 w-full p-4 text-[16px] placeholder:text-secondary text-primary"
        />
        <a
          href="tel:88004567890"
          className="ml-auto p-4 items-center text-[16px] text-primary"
        >
          8-800-456-78-90
        </a>
      </div>
    </header>
  );
};

export default Header;
