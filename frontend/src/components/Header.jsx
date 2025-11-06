import React, { useContext } from 'react';
import { assets } from '../assets/assets';
import { AppContent } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';

const Header = () => {
  const { userData } = useContext(AppContent);
  const navigate=useNavigate();
  console.log("Header render, userData:", userData); // <-- debug line

  return (
    <div className="flex flex-col items-center mt-12 px-4 text-center text-gray-800 max-w-lg mx-auto">
      <img 
        src={assets.header_img} 
        alt="" 
        className='w-36 sm:w-40 md:w-48 h-36 sm:h-40 md:h-48 rounded-full mb-6'
      />
      <h1 className='flex items-center gap-2 text-lg sm:text-xl md:text-2xl font-medium mb-2'>
        Hey {userData?.name || 'Tech Enthusiast'}!
        <img className='w-6 sm:w-7 md:w-8 aspect-square' src={assets.hand_wave} alt="" />
      </h1>
      <h2 className='text-xl sm:text-2xl md:text-3xl font-semibold mb-4'>Welcome to CareerMap,Your Ultimate CSE Career Companion!</h2>
      <p className='mb-6 text-sm sm:text-base md:text-base max-w-md text-center'>
       “Discover career paths, learn essential skills, and get ready to land your dream tech job. From Software Development to AI/ML, we guide CSE students every step of the way.”
      </p>
      <button onClick={()=>navigate('/career-page')} className='w-auto border border-gray-500 rounded-full px-4 sm:px-6 py-2 hover:bg-gray-100 transition-all text-sm sm:text-base md:text-base'>
        Explore Career Paths
      </button>
    </div>
  );
};

export default Header;
