import { useState } from "react";
import proT1 from "../assets/image-product-1-thumbnail.jpg";
import pro1 from "../assets/image-product-1.jpg";
import proT2 from "../assets/image-product-2-thumbnail.jpg";
import pro2 from "../assets/image-product-2.jpg";
import proT3 from "../assets/image-product-3-thumbnail.jpg";
import pro3 from "../assets/image-product-3.jpg";
import proT4 from "../assets/image-product-4-thumbnail.jpg";
import pro4 from "../assets/image-product-4.jpg";
import "../App.css";
import { FaPlus, FaMinus } from "react-icons/fa6";
import { BsCart4 } from "react-icons/bs";




const HeroSection = () => {
    const smallImgs = [proT1, proT2, proT3, proT4];
    const [img, setImg] = useState(pro1);
    const [selectedImg, setSelectedImg] = useState(smallImgs[0]);
   const [quantity, setQuantity] = useState(0);

    function handleImg(smallImg, e){
 
     setSelectedImg(smallImg);

        if(e.target.src.includes("product-1-thumbnail")){
            setImg(pro1)
        }else if(e.target.src.includes("product-2-thumbnail")){
            setImg(pro2);
        }else if(e.target.src.includes("product-3-thumbnail")){
            setImg(pro3);
        }else{
            setImg(pro4);
        }
    }

  return (
    <div>
        <div className="p-10 mt-10 grid grid-cols-2 justify-items-center">
            <div className="w-[400px]">
      <img src={img} alt="" className="rounded-2xl" />
      <div className="w-full flex items-center gap-3 mt-3 justify-center">
      {
        smallImgs.map((smallImg, index) => {
           
        return selectedImg === smallImg ?  <img onClick={(e) => handleImg(smallImg, e)} key={index} className={`rounded-lg w-[90px] cursor-pointer border-2 bg-white/50 opacity-[0.5]`} src={smallImg} alt="" />
        :
         <img onClick={(e) => handleImg(smallImg, e)} key={index} className={`rounded-lg w-[90px] cursor-pointer`} src={smallImg} alt="" />
        })
      }
      </div>
            </div>


   <div>
    <h2 className="font-bold text-black/50">SNEAKER COMPANY</h2>
    <h1 className="text-5xl my-4 text-black/80 font-bold">Fall Limited Edition <br /> Sneakers</h1>
    <p className="text-black/50 font-medium w-10/13 text-[18px]">These low-profile sneakers your perfect casual wear companies. Featuring a durable rubber outer sole, they'll withstand everything the weather can offer.</p>
    <h1 className="text-3xl mt-5 font-bold flex items-center justify-start gap-3">$125.00 <span className="text-[16px] bg-black/80 p-[5px] rounded w-[50px] text-center text-white">50%</span></h1>
    <p className="text-lg mt-3 text-black/50 font-medium"><del>$250.00</del></p>


 <div className="flex items-center justify-start gap-5">
    <h1 className="flex items-center justify-between rounded-md bg-gray-200 py-2 px-3 w-[150px] mt-4 text-lg"><FaPlus onClick={() => setQuantity(quantity + 1)} className="text-orange-500 w-[30px] cursor-pointer"/> <span className="text-lg font-bold">{quantity}</span> <FaMinus onClick={() => setQuantity(quantity === 0 ? quantity : quantity - 1)} className="text-orange-500 cursor-pointer w-[30px]" /></h1>

    <button className="text-black mt-4 flex items-center justify-center gap-5 font-bold bg-[#FF7D1B] p-3 rounded-md cursor-pointer w-[180px]"><BsCart4 /> Add to cart</button>
 </div>

   </div>
        </div>
    </div>
  )
}

export default HeroSection
