import  axios  from 'axios';
import { useEffect } from 'react';
import { useState } from 'react';
import { useSearchParams } from "react-router-dom";

// Sample product data


export default function ContactForm() {
  
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [product, setProduct] = useState('');
  
  const [receiveDate, setReceiveDate] = useState('');
  const [error, setError] = useState('');
  
  const queryParameters = new URLSearchParams(window.location.search)
  
  const productId = queryParameters.get("product");
  console.log(queryParameters.get("product"))

  useEffect(()=>{
    const fetchedProduct = async() =>{
      const res = await axios.get(`http://localhost:8000/products/byId?id=${productId}`);
      console.log('res = ',res.data);
      setProduct(res.data);

    }
    fetchedProduct();
  },[])


  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!name || !phone || !product || !receiveDate) {
      setError('All fields are required');
      return;
    }

    if (!/^\d{3}-\d{3}-\d{4}$/.test(phone)) {
      setError('Invalid phone number format (use XXX-XXX-XXXX)');
      return;
    }

    console.log({ name, phone, product, receiveDate });
    
    // Reset form
    setName('');
    setPhone('');
    setProduct('');
    setReceiveDate('');
    setError('');
  };

  return (
    <div className="max-w-xl mx-auto p-6 bg-[white] rounded-lg shadow-md m-10">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Product Contact Form</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="p-2 bg-red-100 text-red-700 rounded-md">{error}</div>
        )}

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            pattern="\d{3}-\d{3}-\d{4}"
            placeholder="123-456-7890"
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            required
          />
        </div>

        

        {product && (
          <div className="p-4 border border-gray-200 rounded-lg bg-gray-50">
            <h3 className="text-lg font-semibold mb-2">Selected Product</h3>
            <div className="flex gap-4">
              <img 
                src={product.images[0]} 
                alt={product.title}
                className="w-32 h-32 object-cover rounded-lg"
              />
              <div>
                <h4 className="text-lg font-medium text-gray-900">
                  {product.title}
                </h4>
                <p className="text-sm text-gray-600 mt-1">
                  {product.description}
                </p>
              </div>
            </div>
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Receive Date</label>
          <input
            type="date"
            value={receiveDate}
            onChange={(e) => setReceiveDate(e.target.value)}
            min={new Date().toISOString().split('T')[0]}
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors"
        >
          Submit
        </button>
      </form>
    </div>
  );
}