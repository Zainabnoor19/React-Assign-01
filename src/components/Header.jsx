import reactLogo from '../assets/react.svg'
import { CiSearch } from "react-icons/ci";
import { GrSun } from "react-icons/gr";
import { MdOutlineTranslate } from "react-icons/md";
import { FaGithub } from "react-icons/fa";
import './index.css'



const Header = () => {
  return (
    <>
      <div className='header'>
         <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
        <p>v19.2</p>
        <div className="search-box">
              <CiSearch className='search-icon' />
              <input
                type="text"
                placeholder="Search..."
              />
        </div>
        <div className='nav-links'>
          <a href="#">Learn</a>
          <a href="#">Reference</a>
          <a href="#">Community</a>
          <a href="#">Blog</a>
          <GrSun />
          <MdOutlineTranslate />
          <FaGithub />
        </div>
        
      </div>
      
    </>
  )
}

export default Header