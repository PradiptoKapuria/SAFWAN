import React from 'react'
import Licompo from './assets/Licompo'
import Btnone from './Components/Btnone'
import Image1 from './assets/logoOne.png'
import Icon1 from './assets/icon.png'
import emage from './assets/image.png'
import emage1 from './assets/image-1.png'
import { BsArrowRight } from "react-icons/bs";
import progressbar from './Components/progressbar'



const App = () => {
  return (
    <>
    <nav>
      
     

      <div className="flex justify-evenly items-center">
        <img src={Image1} alt="" className='h-[40px] w-[122px] pl-[10px]'/>
        
        <ul className='flex gap-x-[43px] items-center'>
          <Licompo text="Home"/>
          <Licompo text="Pages"/>
          <Licompo text="Services"/>
          <Licompo text="Blog"/>
          <Licompo text="Contact"/>
        </ul>
        <Btnone text="Download CV" />
      </div>
    </nav>
    <section className='flex relative bg-slate-400'>
      <div className=' left-0 bg-[#00413D] w-[1025px] h-[850px]'>
          <h1 className=' w-[834px] pt-[221px] pl-[205px] text-white text-[100px] font-bold font-Volk'>Hello! I’m<span className='text-transparent font-Volk'>.</span>Zarror<span className='text-transparent font-Volk'>.</span>Nibors</h1>
          <p className='font-Volk text-[#e5e5e5ba] text-[20px] font-[100] pl-[205px] pb-[32px] '>I’am freelance <span className='text-white font-regular' >UI/UX</span> Desogner based in Indonesia who loves to craft attractive <br />design experiences for the web.</p>
           <button className='px-[5px] py-[26px] text-white bg-[#E5745D] my-[18px] ml-[205px]'><span className='border-2 border-white px-[39px] py-[21px] '>Contact Me</span></button>
      </div>
      
      
      
  
    </section>
    <section className='w-1920px'>
      <p className='font-Volk text-[18px] font-medium text-[#E5745D] text-center pt-[220px]'>MY SERVICES</p>
      <h1 className='font-Volk text-[50px] font-medium text-[#00413D] pl-[0px] text-center'>Provide Wide Range of <br />
Digital Services</h1>
     <div className='flex justify-evenly '>
      <div className="w-[370px] h-[364px] shadow-2xl ">
        <img src={Icon1} alt="" className='pt-[50px] pl-[30px] ' />
        <h2 className='font-Volk font-[800] text-[24px] text-[#00413D] py-[26px] pl-[30px] '>Ui/Ux design</h2>
        <p className='font-Volk font-[400] text-[16px] w-245px text-[#00413D] pb-[30px] pl-[30px]'>Dolor repellendus tempo ribus aue
quibusdam offi ciis debitis rerum na
aibus minima veniam.</p>
<h2 className='font-Volk font-[800] text-[24px] text-[#00413D] py-[26px]pl-[30px] '><BsArrowRight /></h2>
      </div>
      <div className="w-[370px] h-[364px] shadow-2xl ">
        <img src={Icon1} alt="" className='pt-[50px] pl-[30px] ' />
        <h2 className='font-Volk font-[800] text-[24px] text-[#00413D] py-[26px] pl-[30px]'>Ui/Ux design</h2>
        <p className='font-Volk font-[400] text-[16px] w-245px text-[#00413D] pb-[30px] pl-[30px]'>Dolor repellendus tempo ribus aue
quibusdam offi ciis debitis rerum na
aibus minima veniam.</p>
<h2 className='font-Volk font-[800] text-[24px] text-[#00413D] py-[26px] pl-[30px]'><BsArrowRight /></h2>
      </div>
      <div className="w-[370px] h-[364px] shadow-2xl ">
        <img src={Icon1} alt="" className='pt-[50px] pl-[30px]' />
        <h2 className='font-Volk font-[800] text-[24px] text-[#00413D] py-[26px] pl-[30px] '>Ui/Ux design</h2>
        <p className='font-Volk font-[400] text-[16px] w-245px text-[#00413D] pb-[30px] pl-[30px]'>Dolor repellendus tempo ribus aue
quibusdam offi ciis debitis rerum na
aibus minima veniam.</p>
<h2 className='font-Volk font-[800] text-[24px] text-[#00413D] py-[26px] pl-[30px]'><BsArrowRight /></h2>
      </div>
     </div>
      </section>
      <section className='flex'>
      <div className='flex gap-[30px] pt-[120px] pl-[105px]'>
       <img src={emage} alt="" />
       <div>
        <img src={emage1} alt="" className='pb-[30px]'/>
        <img src={emage1} alt="" />
       </div>
        
      </div>
      <div>
        <p className='font-Volk text-[18px] font-medium text-[#E5745D] pl-[30px] pt-[220px]'>About Me</p>
        <h1 className='font-Volk text-[50px] font-medium text-[#00413D] pl-[30px]  '>I Enjoy Solving Problems <br />
With Scalable Solutions 
</h1>
<p className='font-jost font-[400] text-[16px] w-245px text-[#00413D] pb-[50px] pl-[30px] w-[570px]'>Dolor repellendus tempo Quisruam est, qui dolorem ipsum quia dolor sit amet, consecteaur
aeci velit, sed quia non numquam eius modi tempora incidunt lao
magnam aliquam quaerat voluptatem reprehenderit. <br /> <br />

Modi tempora incidunt ut lao magnam aliquam quaerat voluptatem
reprehenderit non numquam eius.
    
</p>

 
      </div>


        </section>   
        <section>
    <div className='flex justify-evenly pt-[110px] pb-[200px]'>
    <div className='w-[270px] h-[282px] shadow-2xl flex-col justify-center items-center '>
            <div className='border-[8px] rounded-full border-[#E5745D] w-[167px] h-[167px] flex items-center justify-center ml-[47px] mt-[30px]'>
              <h1 className='text-center font-Volk text-[#E5745D] text-[34px] font-[600] '>70%</h1>
            </div>
            <h2 className='font-Volk font-[600] text-[24px] text-[#00413D] py-[26px] pl-[47px] '>Graphic Design</h2>
        </div>
        <div className='w-[270px] h-[282px] shadow-2xl flex-col justify-center items-center'>
            <div className='border-[8px] rounded-full border-[#E5745D] w-[167px] h-[167px] flex items-center justify-center ml-[47px] mt-[30px]'>
              <h1 className='text-center font-Volk text-[#E5745D] text-[34px] font-[600] '>70%</h1>
            </div>
            <h2 className='font-Volk font-[600] text-[24px] text-[#00413D] py-[26px] pl-[47px] '>Web Designing</h2>
        </div>
        <div className='w-[270px] h-[282px] shadow-2xl flex-col justify-center items-center'>
            <div className='border-[8px] rounded-full border-[#E5745D] w-[167px] h-[167px] flex items-center justify-center ml-[47px] mt-[30px]'>
              <h1 className='text-center font-Volk text-[#E5745D] text-[34px] font-[600] '>70%</h1>
            </div>
            <h2 className='font-Volk font-[600] text-[24px] text-[#00413D] py-[26px] pl-[47px] '>Brand Design</h2>
        </div>
        <div className='w-[270px] h-[282px] shadow-2xl flex-col justify-center items-center'>
            <div className='border-[8px] rounded-full border-[#E5745D] w-[167px] h-[167px] flex items-center justify-center ml-[47px] mt-[30px]'>
              <h1 className='text-center font-Volk text-[#E5745D] text-[34px] font-[600] '>70%</h1>
            </div>
            <h2 className='font-Volk font-[600] text-[24px] text-[#00413D] py-[26px] pl-[47px] '>Web Development</h2>
        </div>
      </div>
        </section>
      
        <section className="bg-[#f3eeec] py-16 text-center">

      {/* Small Title */}
      <p className="text-sm text-orange-500 tracking-wide mb-2">
        — Client Testimonial
      </p>

      {/* Heading */}
      <h2 className="text-3xl font-semibold text-green-900 mb-12">
        Feedback From Client
      </h2>

      {/* Cards */}
      <div className="flex flex-col md:flex-row justify-center items-center gap-10 px-6">

        {/* Card 1 */}
        <div className="max-w-md">
          <div className="bg-white shadow-md border-t-4 border-orange-400 p-6 text-gray-600 text-sm relative">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry.
            Lorem Ipsum is simply dummy text of the printing and this typesetting industry.

            {/* Triangle */}
            <div className="w-4 h-4 bg-white rotate-45 absolute -bottom-2 left-10"></div>
          </div>

          {/* Profile */}
          <div className="flex items-center gap-4 mt-6">
            <div className="w-14 h-14 rounded-full border-2 border-orange-400"></div>

            <div className="text-left">
              <h4 className="font-semibold text-green-900">
                Michale Doie
              </h4>
              <p className="text-xs text-gray-500">
                Product Designer
              </p>
              <p className="text-orange-400 text-sm">★★★★★</p>
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="max-w-md">
          <div className="bg-white shadow-md border-t-4 border-orange-400 p-6 text-gray-600 text-sm relative">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry.
            Lorem Ipsum is simply dummy text of the printing and this typesetting industry.

            {/* Triangle */}
            <div className="w-4 h-4 bg-white rotate-45 absolute -bottom-2 left-10"></div>
          </div>

          {/* Profile */}
          <div className="flex items-center gap-4 mt-6">
            <div className="w-14 h-14 rounded-full border-2 border-orange-400"></div>

            <div className="text-left">
              <h4 className="font-semibold text-green-900">
                Adam Smith
              </h4>
              <p className="text-xs text-gray-500">
                Designer
              </p>
              <p className="text-orange-400 text-sm">★★★★★</p>
            </div>
          </div>
        </div>

      </div>

      {/* Dots */}
      <div className="flex justify-center mt-10 gap-2">
        <span className="w-2 h-2 bg-gray-300 rounded-full"></span>
        <span className="w-2 h-2 bg-orange-400 rounded-full"></span>
        <span className="w-2 h-2 bg-gray-300 rounded-full"></span>
      </div>

    </section>
     <section className=" py-20 px-6 md:px-20">
      
      <div className="flex flex-col md:flex-row items-center gap-16">
        
        {/* Left Image Placeholder */}
        <div className="w-full md:w-1/2 flex justify-center">
          <div className="w-[100%] h-[500px] bg-gray-400"></div>
        </div>

        {/* Right Form */}
        <div className="w-full md:w-1/2 relative">

          {/* Small Title */}
          <p className="text-sm text-orange-500 mb-2">
            — Get In Touch
          </p>

          {/* Heading */}
          <h2 className="text-3xl md:text-4xl font-semibold text-green-900 mb-10">
            Feel Free to Contact
          </h2>

          {/* Form */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

            <input
              type="text"
              placeholder="Enter Name"
              className="bg-transparent border-b border-gray-400 outline-none py-2 text-sm"
            />

            <input
              type="email"
              placeholder="Enter Email"
              className="bg-transparent border-b border-gray-400 outline-none py-2 text-sm"
            />

            <input
              type="text"
              placeholder="Phone"
              className="bg-transparent border-b border-gray-400 outline-none py-2 text-sm"
            />

            <input
              type="text"
              placeholder="Subject"
              className="bg-transparent border-b border-gray-400 outline-none py-2 text-sm"
            />

          </div>

          {/* Full Width Input */}
          <div className="mt-8">
            <input
              type="text"
              placeholder="Subject"
              className="w-full bg-transparent border-b border-gray-400 outline-none py-2 text-sm"
            />
          </div>

          {/* Button */}
          <button className="mt-10 border-2 border-orange-400 text-orange-500 px-6 py-2 hover:bg-orange-400 hover:text-white transition">
            Contact Us
          </button>

          {/* Dotted Decoration */}
          <div className="hidden md:grid grid-cols-3 gap-2 absolute right-0 top-10 opacity-40">
            {Array(18).fill(0).map((_, i) => (
              <span key={i} className="w-2 h-2 bg-gray-400 rounded-full"></span>
            ))}
          </div>

        </div>

      </div>

    </section>
     <footer className="bg-[#0b4d45] text-white py-16 text-center">

      {/* Logo */}
      <div className="flex justify-center items-center gap-2 mb-6">
        <span className="text-3xl font-bold">
          <span className="text-orange-400">S</span>
        </span>
        <span className="text-lg font-semibold">Safwan</span>
      </div>

      {/* Navigation */}
      <div className="flex justify-center items-center gap-4 text-sm mb-8">
        <a href="#" className="hover:text-orange-400">Home</a>
        <span className="text-gray-400">|</span>
        <a href="#" className="hover:text-orange-400">About</a>
        <span className="text-gray-400">|</span>
        <a href="#" className="hover:text-orange-400">Services</a>
        <span className="text-gray-400">|</span>
        <a href="#" className="hover:text-orange-400">Portfolio</a>
        <span className="text-gray-400">|</span>
        <a href="#" className="hover:text-orange-400">Blog</a>
        <span className="text-gray-400">|</span>
        <a href="#" className="hover:text-orange-400">Contract</a>
      </div>

      {/* Social Icons */}
      <div className="flex justify-center gap-4 mb-10">
        
        <div className="w-12 h-12 flex items-center justify-center rounded-full bg-orange-400 text-white text-lg">
          S
        </div>

        <div className="w-12 h-12 flex items-center justify-center rounded-full bg-orange-400 text-white text-lg">
          ◎
        </div>

        <div className="w-12 h-12 flex items-center justify-center rounded-full bg-orange-400 text-white text-lg">
          Be
        </div>

      </div>

      {/* Divider */}
      <div className="border-t border-white/20 w-3/4 mx-auto mb-6"></div>

      {/* Copyright */}
      <p className="text-xs text-gray-300">
        Copyright © 2023 Design By Estiak. All rights reserved.
      </p>

    </footer>

    </>
  )
}

export default App