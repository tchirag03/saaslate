import React from "react";
import { useEffect } from "react";
import { useNavigation ,useNavigate} from "react-router-dom";

function Card({ title, price, img , key , productId}) {


  const navigate = useNavigate();
  const handleRedirect = () =>{
    navigate(`/products/details?id=${productId}`);
  }
 
  return (
    <div className="min-h-[25rem] bg-[#F6F6F6] w-full max-w-[17rem] shadow-lg shadow-gray-300 m-2 px-4 hover:scale-105 transition-transform duration-300"
    onClick={handleRedirect}>
      {/* Image Container */}
      <div className="h-60 w-full overflow-hidden">
        <img 
          src={img} 
          alt={title} 
          className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
        />
      </div>

      {/* Content Container */}
      <div className="py-2 flex flex-col gap-2">
        {/* Title */}
        <h1 className="font-semibold text-base md:text-lg line-clamp-2 min-h-[3.5rem]">
          {title}
        </h1>

        {/* Pricing */}
        <div className="mt-2">
          <p className="text-red-700 font-bold text-lg lg:text-xl">&#8377;{price}</p>
          <p className="text-sm text-gray-600">incl. GST</p>
          <p className="mt-3 text-sm text-gray-600 flex gap-1">
            MRP <span className="line-through">&#8377;{price + 0.25 * price}</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Card;