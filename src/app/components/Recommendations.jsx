import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Recommendations = ({ categoryName }) => {
  const [recommendations, setRecommendations] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get(`http://localhost:8000/products/filtered?category=${categoryName}`);
        const shuffled = [...response.data].sort(() => 0.5 - Math.random());
        setRecommendations(shuffled.slice(0, 7));
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };
    fetchProducts();
  }, [categoryName]); // Add categoryName if needed

  const handleRedirect = (e,id) => {
    navigate(`/products/details?id=${id}`);
  };

  return (
    <div className="relative overflow-hidden">
      <h1 className="text-2xl font-bold p-4">{categoryName}</h1>
      <div className="flex overflow-x-auto no-scrollbar space-x-4 p-4">
        {recommendations.map((item) => (
          <div
            key={item._id}
            className="flex-shrink-0 w-48 sm:w-56 md:w-64 bg-white rounded-lg shadow-md overflow-hidden cursor-pointer"
            onClick={(e)=>handleRedirect(e,item._id)}
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-32 sm:h-40 md:h-48 object-cover"
              // onClick={() => handleRedirect(item._id)}
            />
            <div className="p-3">
              <h3 className="text-sm sm:text-base font-semibold truncate">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-gray-600">
                ${item.price.toFixed(2)}
              </p>
            </div>
          </div>
        ))}
      </div>
      <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-white to-transparent pointer-events-none"></div>
    </div>
  );
};

export default Recommendations;