import React, { useEffect, useState } from 'react';
import { RxHamburgerMenu } from "react-icons/rx"; // Hamburger icon
import { FaUserAlt } from "react-icons/fa"; // User Icon
import { IoSearch } from "react-icons/io5";  // Search icon
import { useDispatch } from 'react-redux';
import { toggleMenu } from '../Utils/AppSlice';
import { YOUTUBE_SEARCH_API } from '../Utils/Constants';


const Header = () => {
  const[ searchQuery, setSearchQuery]=useState("");
  const[ suggestions, setSuggestions]=useState([]);
  const [showSuggestions, setShowSuggestions]=useState(false);
  // console.log(searchQuery);
  // it is  displayed search letters based on the debouncing speed.




  // this will be used for  dispatch an action
  const dispatch=useDispatch();


const toggleMenuHandler=()=>{
  // this is the handler function
  dispatch(toggleMenu());
  // toggleMenu is a function which is used  APPslice.jsx


}


useEffect (()=>{
  //API call
  // console.log(searchQuary);
    // it is  displayed   one letter after  another letter  in console






    // make an API call after every key press  
    // but if the difference  between  2 API  calls is <200ms
    // decline  the API call
    // getSearchSuggestions();
   const timer= setTimeout(()=>
      getSearchSuggestions(),200);




    return()=>{
      clearTimeout(timer);
    };
},[searchQuery]);




const getSearchSuggestions=async ()=>{
  // my own change methos is called  and the state variable is updated.


  console.log("API CALL -" + searchQuery)
  const data= await fetch (YOUTUBE_SEARCH_API + searchQuery)
  const json= await data.json()
  // console.log(json[1]);
 // Extract suggestion strings depending on API structure
  setSuggestions(json[1]); // This assumes suggestions are in json[1]
};
// that is  list of items 







    return (
        <div className='grid grid-cols-3 items-center p-2 shadow-sm gap-4'>
         
          {/* Left section: Hamburger + Logo */}
          <div className='flex items-center gap-2 pl-2'>
            <button className="cursor-pointer hover:bg-blue-100 p-2 rounded"  onClick={()=>toggleMenuHandler()}>
              <RxHamburgerMenu className='text-2xl md:text-3xl' 
                />
            </button>
            <img
              className='h-10 md:h-14'
              alt="youtube-logo"
              src="https://st2.depositphotos.com/1102480/6675/i/950/depositphotos_66757783-stock-photo-youtube-logotype-printed-on-paper.jpg"
            />
          </div>


          {/* Center section: Search */}
          <div className=" w-full  relative">
             <div className="flex border  rounded-full overflow-hidden shadow-sm">
            <input
              type='text'
              placeholder='Search'
              value={searchQuery}
              onChange={(e)=>setSearchQuery(e.target.value)}
 // this onchanging method  is changing  my search  query.it is changing as soon as  my state variable changes.
              // it just  quickly  triggers  the reconciliation  process 
             onFocus={()=>setShowSuggestions(true)}
             onBlur={()=> setShowSuggestions(false)}
              className='w-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-gray-400 '
            />
            <button className='bg-gray-100 px-4 hover:bg-gray-200'>
              <IoSearch className='text-xl' />
            </button>
            </div>
         
           { showSuggestions &&  (<div className='absolute left-0 right-0 bg-white border border-gray-100 mt-1 rounded-lg shadow-lg max-h-64 overflow-y-auto'>
            <ul>
              {suggestions.map((s)=>(
<li key={s} className='py-2 px-4 cursor-pointer hover:bg-gray-100 flex items-center gap-2'>
   <IoSearch /> {s}
              </li>


              ))}
             
            </ul>


          </div>
        )}
          </div>
         


          {/* Right section: User Icon */}
          <div className='flex justify-end pr-2'>
            <button className="cursor-pointer hover:bg-blue-100 p-2 rounded">
              <FaUserAlt className='text-3xl md:text-4xl' />
            </button>
          </div>
        </div>
    );
};


export default Header;
