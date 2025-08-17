import '../index.css';

export default function SearchBar() {
  return (
    
      <div className="relative w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg xl:max-w-xl shadow-lg rounded-md">
        <input
          type="text"
          placeholder="Search..."
          className="w-full px-4 py-2 text-base sm:text-lg rounded-md h-10 sm:h-10 md:h-12 border bg-white border-white focus:shadow-[0_4px_0_rgba(0,0,0,1000)] focus:outline-0 shadow-sm pr-12 transition duration-300 ease-in-out focus:transition"
        />
        <button className="absolute flex justify-center item-center right-2 top-1/2 transform -translate-y-1/2 h-10 w-10 sm:h-10 bg-white text-gray-700 p-2 sm:p-3 rounded-sm hover:bg-yellow-500 focus:outline-none transition duration-200 ease-in-out">
          <svg
            className="w-5 h-5 sm:w-5 sm:h-5"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-4.35-4.35M16 10a6 6 0 1 1-12 0 6 6 0 0 1 12 0z"
            />
          </svg>
        </button>
      </div>
    
  );
}