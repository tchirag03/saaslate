import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

const Dropdown = () => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const menuItems = [
    { name: 'Home', path: '/' },
    // { name: 'Shop by Category', path: '/' },
    // { name: 'Orders', path: '/orders' },
    { name: 'Account', path: '/account' },
    // { name: 'Address', path: '/address' },
    // { name: 'IBO Wallet', path: '/wallet' },
    { name: 'Store', path: '/store' },
    { name: 'Contact Us', path: '/contact' },
    { name: 'Return & Refund Policy', path: '/return-policy' },
    { name: 'Terms & Conditions', path: '/terms' }
  ];

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between p-2 text-black rounded hover:bg-gray-800"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 -960 960 960"
          fill="currentColor"
          className="h-6 w-6"
        >
          <path d="M120-240v-80h720v80H120Zm0-200v-80h720v80H120Zm0-200v-80h720v80H120Z" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute z-10 w-64 mt-2 origin-top-right bg-black border border-gray-700 rounded-md shadow-lg">
          <div className="p-2">
            {menuItems.map((item, index) => (
                <Link
                key={index}
                to={item.path} // Use the path from the menu item
                className="block px-4 py-2 text-sm text-gray-300 rounded-md hover:bg-gray-800 hover:text-white"
                onClick={() => setIsOpen(false)} // Close dropdown when an item is clicked
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Dropdown;