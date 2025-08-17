import React from 'react';
import { Link } from 'react-router-dom';

const ToolCategory = () => {
  const categories = [
    // Power Tools Categories
    { name: 'Drilling and Fastening Tools', path: '/drilling-fastening-tools', image: 'https://via.placeholder.com/150' },
    { name: 'Cutting Tools', path: '/cutting-tools', image: 'https://via.placeholder.com/150' },
    { name: 'Grinding and Sanding Tools', path: '/grinding-sanding-tools', image: 'https://via.placeholder.com/150' },
    { name: 'Demolition Tools', path: '/demolition-tools', image: 'https://via.placeholder.com/150' },

    // Hand Tools Categories
    { name: 'Fastening Tools (Hand)', path: '/hand-fastening-tools', image: 'https://via.placeholder.com/150' },
    { name: 'Measuring and Marking Tools', path: '/measuring-marking-tools', image: 'https://via.placeholder.com/150' },
    { name: 'Striking Tools', path: '/striking-tools', image: 'https://via.placeholder.com/150' },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5 p-4">
      {categories.map((category, index) => (
        <Link
          key={index}
          to={category.path}
          className="bg-gray-200 hover:bg-gray-300 text-gray-700 hover:text-blue-600 flex flex-col justify-center items-center h-60 sm:h-64 md:h-72 lg:h-80 rounded-2xl shadow-md transition-all duration-300"
        >
          <div 
          className='w-full h-[54rem] flex justify-center items-center '>
            <img src={category.image} alt={category.name} className="w-full h-full bg-blue-200 object-cover rounded-t-2xl" />

          </div>
          <div className="text-center bg-amber-300 w-full h-full flex justify-center items-center text-sm sm:text-base md:text-lg lg:text-xl rounded-b-2xl">
            {category.name}
          </div>
        </Link>
      ))}
    </div>
  );
};

export default ToolCategory;