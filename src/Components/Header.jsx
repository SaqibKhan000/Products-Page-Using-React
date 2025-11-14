import Avatar from "../assets/image-avatar.png";
import { BsCart4 } from "react-icons/bs";

const Header = () => {
  return (
    <div>
      <nav className="flex items-center h-[120px] justify-between w-[80%] mx-auto border-b border-black/30">
        <h1 className="font-bold text-3xl">sneakers</h1>
        <ul className="flex items-center justify-start gap-15 text-black font-medium me-auto ms-[70px] w-[60%]">
            <li><a href="">Collections</a></li>
            <li><a href="">Men</a></li>
            <li><a href="">Women</a></li>
            <li><a href="">About</a></li>
            <li><a href="">Contact</a></li>
        </ul>

        <div className="flex items-center gap-10 justify-between">
            <BsCart4 className="text-2xl text-black/50"  />
            <img className="w-[50px]" src={Avatar} alt="" />
        </div>
      </nav>
    </div>
  )
}

export default Header
