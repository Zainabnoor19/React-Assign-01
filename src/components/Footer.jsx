import React from 'react'
import reactLogo from '../assets/react.svg'
import { FaFacebook } from "react-icons/fa";
import { RiTwitterXFill } from "react-icons/ri";
import { FaBluesky } from "react-icons/fa6";
import { FaGithub } from "react-icons/fa";



import '../App.css'

import Button from '../utils/button'

const Footer = () => {
  return (
    <>
    <div className='footer'>
        <div className='footer-start'>
            <div>
               <a href="https://react.dev" target="_blank">
                <img src={reactLogo} alt="React logo" height={"95px"} width={"350px"} />
                </a>
            </div>
            <div className='body-txt'>
              <h2>Welcome to the <br />React community</h2>
            </div>
         <Button value={'Get Started'} variant="primary" />
            
        </div>
        <div className='footer-end'>
            <div className='col-1'>
            <h5>MetaOpenSource</h5>
            <p>Copyright © Meta Platforms, Inc</p>
            <p>uwu?</p>
        </div>
        <div className='col-2'>
            <h5>Learn React</h5>
            <p>Quick Start</p>
            <p>Installation</p>
            <p>Describing the UI</p>
            <p>Adding Interactivity</p>
            <p>Managing State</p>
            <p>Escape Hatches</p>
        </div>
        <div className='col-2'>
            <h5>API Reference</h5>
            <p>React APIs</p>
            <p>React DOM APIs</p>
        </div>
        <div className='col-2'>
            <h5>Community</h5>
            <p>Code of Conduct</p>
            <p>Meet the Team</p>
            <p>Docs Contributors</p>
            <p>Acknowledgements</p>
        </div>
        <div className='col-2'>
            <h5>More</h5>
            <p>Blog</p>
            <p>React Native</p>
            <p>Privacy</p>
            <p>Terms</p>
            <div style={{display:"flex",gap:"10px"}}>
                <FaFacebook />
                <RiTwitterXFill />
                <FaBluesky />
                <FaGithub />
            </div>
        </div>
        </div>
    </div>
    </>
  )
}

export default Footer