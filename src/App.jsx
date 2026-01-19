import React, { useState } from "react";

import logo  from "./assets/logio.png"
import "./App.css";
import bg from "./assets/hedr.jpg";
import salon from "./assets/SALON.jpg";
import cut from "./assets/haircut.jpg";
import styling from "./assets/hairstyling.jpg";
import treatment from "./assets/hairtreatment.jpg";
import coloring from "./assets/haircolor.jpg";
import facialImg from "./assets/faciel.jpg";
import bodyImg from "./assets/mesge.jpg";
import bridalImg from "./assets/bridal.jpg";
import partyImg from "./assets/model.jpg";


function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpenMobile, setSearchOpenMobile] = useState(false);
    const [search, setSearch] = useState("");
const services = [
  { id: 1, name: "Hair Cut", img: cut },
  { id: 2, name: "Hair Styling", img: styling },
  { id: 3, name: "Hair Treatment", img: treatment },
  { id: 4, name: "Hair Coloring", img: coloring },
  { id: 5, name: "Facial Treatments", img: facialImg },
  { id: 6, name: "Body Massage", img: bodyImg },
  { id: 7, name: "Bridal Makeup", img: bridalImg },
  { id: 8, name: "Party Makeup", img: partyImg },
];

const filteredServices = services.filter(item =>
  item.name.toLowerCase().includes(search.toLowerCase())
);



  return (
<>
 <nav  className={`fixed w-full z-20 top-0 start-0 transition-colors duration-300 ${  menuOpen ? "bg-pink-500" : "bg-neutral-primary"
      }`} >  <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
    {/* Logo */}
     <a href="#" className="flex items-center space-x-3">
       <img src={logo} className="h-7" alt="Pink Aura Logo" />
          <span className="self-center text-xl font-semibold whitespace-nowrap text-heading logo">
            Pink Aura
          </span>
        </a>

        {/* Right side buttons */}
        <div className="flex items-center md:order-2">

          {/* Mobile Search Toggle */}
          <button
            onClick={() => setSearchOpenMobile(!searchOpenMobile)}
            className="flex items-center justify-center md:hidden text-body hover:text-heading bg-transparent border border-transparent hover:bg-neutral-secondary-medium focus:ring-2 focus:ring-neutral-tertiary font-medium rounded text-sm w-10 h-10 focus:outline-none mr-2"
          >
    <svg className="w-6 h-6"     fill="none"   stroke="currentColor"   viewBox="0 0 24 24" >
           <path  strokeLinecap="round"  strokeLinejoin="round"  strokeWidth={2}              />
            </svg>
          </button>

          {/* Hamburger menu (mobile) */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className={`inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-body rounded md:hidden focus:outline-none focus:ring-2 focus:ring-neutral-tertiary transition-colors duration-300 ${
              menuOpen ? "bg-pink-600 text-white" : "hover:bg-neutral-secondary-soft"
            }`}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {menuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>

          {/* Desktop Search Bar */}
          <div className="relative hidden md:block ml-4">
<input
  type="text"
  placeholder="Search..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  className="block w-full ps-9 pe-3 py-2.5 bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-pink-400 focus:border-pink-400 px-2.5 shadow-xs"
/>
            <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
              <svg
                className="w-4 h-4 text-body"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-3.5-3.5M17 10a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Menu links */}
        <div
          className={`${
            menuOpen ? "block" : "hidden"
          } w-full md:flex md:w-auto md:order-1 mt-4 md:mt-0`}
        >
          {/* Mobile Search Input */}
          {searchOpenMobile && (
            <div className="relative md:hidden mb-4">
              <input
                type="text"
                placeholder="Search..."
                className="block w-full ps-9 pe-3 py-2.5 bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-pink-400 focus:border-pink-400 px-2.5 shadow-xs"
              />
              <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                <svg
                  className="w-4 h-4 text-body"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-3.5-3.5M17 10a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </div>
            </div>
          )}

          <ul className="font-medium flex flex-col md:flex-row md:space-x-8 bg-neutral-secondary-soft md:bg-transparent p-4 md:p-0 rounded-md md:rounded-none">
            <li>
              <a href="#home" className="block py-2 px-3 text-black rounded md:bg-transparent md:text-fg-brand md:p-0">
                Home
              </a>
            </li>
            <li>
              <a href="#about" className="block py-2 px-3 text-heading rounded hover:bg-neutral-tertiary md:hover:bg-transparent md:border-0 md:hover:text-fg-brand md:p-0">
                About
              </a>
            </li>
            <li>
              <a href="#services" className="block py-2 px-3 text-heading rounded hover:bg-neutral-tertiary md:hover:bg-transparent md:border-0 md:hover:text-fg-brand md:p-0">
                Services
              </a>
            </li>
            <li>
              <a href="#booking" className="block py-2 px-3 text-heading rounded hover:bg-neutral-tertiary md:hover:bg-transparent md:border-0 md:hover:text-fg-brand md:p-0">
                Booking
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
{/* header section */}
<section id ="home"
  className="relative bg-cover bg-center h-screen" // <-- full screen height
  style={{ backgroundImage: `url(${bg})` }}
>
  {/* dark overlay */}
  <div className="absolute inset-0 bg-black/40"></div>

  {/* content */}
  <div className="relative container mx-auto flex px-5 py-32 md:flex-row flex-col items-center h-full">
    
    <div className="lg:flex-grow md:w-2/3 flex flex-col md:items-start md:text-left items-center text-center">
      
      <h1 className="text-4xl md:text-5xl mb-6 font-bold text-white heading">
   Style. Shine. Confidence.</h1>

      <p className="mb-10 text-lg md:text-xl leading-relaxed text-gray-200">
      Lorem ipsum dolor sit amet consectetur, adipisicing elit. Voluptatibus,<br/>dolor quos ea quidem officiis, eligendi voluptatum repellat consequatur qui harum<br/> provident, quaerat minus reiciendis cumque nihil<br/>laborum tempore blanditiis quae!  </p>

      <button className="inline-flex text-white bg-pink-500 py-3 px-8 hover:bg-pink-600 rounded text-lg">
        Button
      </button>

    </div>
  </div>
</section>
{/* about */}
    <section className="bg-pink-50 py-16 px-6 md:px-20" id ="about">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        
        {/* Text Content */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-pink-600 mb-4">
            About Pink Aura Salon
          </h2>

          <p className="text-gray-700 leading-relaxed mb-4">
            <span className="font-semibold text-pink-500">Pink Aura Salon</span>{" "}
            is a modern beauty salon dedicated to enhancing your natural beauty
            with elegance, comfort, and care. We believe that every client is
            unique, which is why we provide personalized beauty services
            designed to match your individual style and needs.
          </p>

          <p className="text-gray-700 leading-relaxed">
            Our professional and experienced team follows the latest beauty
            trends, maintains high hygiene standards, and uses premium-quality
            products to deliver the best results. From stylish haircuts and
            flawless makeup to relaxing facials and complete bridal makeovers,
            Pink Aura Salon is here to make you feel confident, beautiful, and
            radiant.
          </p>
        </div>

        {/* Image */}
        <div className="flex justify-center">
          <img
            src={salon}
            alt="Pink Aura Salon"
            className="rounded-2xl shadow-lg w-full max-w-md"
          />
        </div>

      </div>
    </section>
{/* hair services */}
     <section className="bg-pink-50 py-16 px-6 md:px-20" id ="services">
      <div className="max-w-6xl mx-auto text-center">
        
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-pink-600 mb-4">
          Hair Services
        </h2>
        <p className="text-gray-600 mb-12 max-w-2xl mx-auto">
          At Pink Aura Salon, we offer professional hair services designed to
          give you a fresh, stylish, and confident look.
        </p>

        {/* Services Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

          {/* Service 1 */}
          <div className="bg-white rounded-2xl shadow hover:shadow-lg transition overflow-hidden">
            <img
              src={cut}
              alt="Hair Cut"
              className="w-full h-48 object-cover"
            />
            <div className="p-5">
              <h3 className="text-xl font-semibold mb-2">Hair Cut</h3>
              <p className="text-gray-600 text-sm">
                Modern and stylish haircuts customized for your face shape.
              </p>
            </div>
          </div>

          {/* Service 2 */}
          <div className="bg-white rounded-2xl shadow hover:shadow-lg transition overflow-hidden">
            <img
              src={styling}
              alt="Hair Styling"
              className="w-full h-48 object-cover"
            />
            <div className="p-5">
              <h3 className="text-xl font-semibold mb-2">Hair Styling</h3>
              <p className="text-gray-600 text-sm">
                Professional blow-dry, curls, and elegant styling for every occasion.
              </p>
            </div>
          </div>

          {/* Service 3 */}
          <div className="bg-white rounded-2xl shadow hover:shadow-lg transition overflow-hidden">
            <img
              src={treatment}
              alt="Hair Treatment"
              className="w-full h-48 object-cover"
            />
            <div className="p-5">
              <h3 className="text-xl font-semibold mb-2">Hair Treatment</h3>
              <p className="text-gray-600 text-sm">
                Deep repair, conditioning, and nourishing treatments for healthy hair.
              </p>
            </div>
          </div>

          {/* Service 4 */}
          <div className="bg-white rounded-2xl shadow hover:shadow-lg transition overflow-hidden">
            <img
              src={coloring}
              alt="Hair Coloring"
              className="w-full h-48 object-cover"
            />
            <div className="p-5">
              <h3 className="text-xl font-semibold mb-2">Hair Coloring</h3>
              <p className="text-gray-600 text-sm">
                Premium hair coloring, highlights, and balayage services.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
    {/* facial services */}
      <section className="bg-pink-50 py-16 px-6 md:px-20">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-pink-600 mb-8">
          Facial & Body Services
        </h2>
        <p className="text-gray-600 mb-12 max-w-2xl mx-auto">
          Pamper yourself with our professional facial and body treatments designed
          to refresh, rejuvenate, and relax your body and mind.
        </p>

        <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2">
          {/* Facial Card */}
          <div className="bg-white rounded-2xl shadow hover:shadow-lg transition overflow-hidden">
            <img
              src={facialImg}
              alt="Facial"
              className="w-full h-64 object-cover"
            />
            <div className="p-5">
              <h3 className="text-xl font-semibold mb-2 text-pink-600">Facial Treatments</h3>
              <p className="text-gray-600 text-sm">
                Deep cleansing, anti-aging, brightening, and hydrating facials to
                rejuvenate your skin and leave it glowing.
              </p>
            </div>
          </div>

          {/* Body Massage Card */}
          <div className="bg-white rounded-2xl shadow hover:shadow-lg transition overflow-hidden">
            <img
              src={bodyImg}
              alt="Body Massage"
              className="w-full h-64 object-cover"
            />
            <div className="p-5">
              <h3 className="text-xl font-semibold mb-2 text-pink-600">Body Massage</h3>
              <p className="text-gray-600 text-sm">
                Relaxing full-body massages, therapeutic treatments, and
                rejuvenating spa services for ultimate comfort and wellness.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
    {/* mekaup */}
    <section className="bg-pink-50 py-16 px-6 md:px-20">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-pink-600 mb-8">
          Makeup Services
        </h2>
        <p className="text-gray-600 mb-12 max-w-2xl mx-auto">
          Our professional makeup services are designed to make you look stunning for every special occasion.
        </p>

        <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2">
          {/* Bridal Makeup Card */}
          <div className="bg-white rounded-2xl shadow hover:shadow-lg transition overflow-hidden">
            <img
              src={bridalImg}
              alt="Bridal Makeup"
              className="w-full h-99 object-cover"
            />
            <div className="p-5">
              <h3 className="text-xl font-semibold mb-2 text-pink-600">Bridal Makeup</h3>
              <p className="text-gray-600 text-sm">
                Elegant and flawless bridal makeup tailored for your special day,
                ensuring you look radiant and beautiful.
              </p>
            </div>
          </div>

          {/* Party / Occasion Makeup Card */}
          <div className="bg-white rounded-2xl shadow hover:shadow-lg transition overflow-hidden">
            <img
              src={partyImg}
              alt="Party Makeup"
              className="w-full h-99 object-cover"
            />
            <div className="p-5">
              <h3 className="text-xl font-semibold mb-2 text-pink-600">Party & Occasion Makeup</h3>
              <p className="text-gray-600 text-sm">
                Glamorous makeup for parties, events, or photoshoots to
                enhance your beauty and boost your confidence.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
   {/* gallery */}
     <section className="bg-pink-100 py-16 px-6 md:px-20">
  <div className="max-w-7xl mx-auto text-center">
    <h2 className="text-4xl font-bold text-pink-600 mb-4">Our Gallery</h2>

    <p className="text-gray-700 mb-12 max-w-2xl mx-auto">
      Explore our salon services in action! Search any service like cut, facial, makeup.
    </p>

    <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {filteredServices.map((item) => (
        <div
          key={item.id}
          className="relative group overflow-hidden rounded-2xl shadow-lg"
        >
          <img
            src={item.img}
            alt={item.name}
            className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
          />

          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <span className="text-white font-semibold text-lg">
              {item.name}
            </span>
          </div>
        </div>
      ))}
    </div>

    {filteredServices.length === 0 && (
      <p className="text-center text-gray-600 mt-6">No result found</p>
    )}
  </div>
</section>

    {/* booking */}
    <section className="bg-pink-50 py-16 px-6 md:px-20" id ="booking">
  <div className="max-w-4xl mx-auto text-center">
    <h2 className="text-3xl md:text-4xl font-bold text-pink-600 mb-4">
      Book Your Appointment
    </h2>
    <p className="text-gray-600 mb-12">
      Fill out the form below to schedule your visit at Pink Aura Salon.
    </p>

    <form className="bg-white rounded-2xl shadow-lg p-8 space-y-6">
      {/* Name */}
      <div>
        <label className="block text-gray-700 font-medium mb-2" htmlFor="name">
          Name
        </label>
        <input
          type="text"
          id="name"
          placeholder="Your Name"
          className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400"
        />
      </div>

      {/* Email */}
      <div>
        <label className="block text-gray-700 font-medium mb-2" htmlFor="email">
          Email
        </label>
        <input
          type="email"
          id="email"
          placeholder="Your Email"
          className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400"
        />
      </div>

      {/* Phone */}
      <div>
        <label className="block text-gray-700 font-medium mb-2" htmlFor="phone">
          Phone
        </label>
        <input
          type="tel"
          id="phone"
          placeholder="Your Phone Number"
          className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400"
        />
      </div>

      {/* Service Selection */}
      <div>
        <label className="block text-gray-700 font-medium mb-2" htmlFor="service">
          Select Service
        </label>
        <select
          id="service"
          className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400"
        >
          <option value="">Choose a Service</option>
          <option value="hair">Hair</option>
          <option value="facial">Facial</option>
          <option value="makeup">Makeup</option>
          <option value="body">Body Massage</option>
        </select>
      </div>

      {/* Date */}
      <div>
        <label className="block text-gray-700 font-medium mb-2" htmlFor="date">
          Select Date
        </label>
        <input
          type="date"
          id="date"
          className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400"
        />
      </div>

      {/* Time */}
      <div>
        <label className="block text-gray-700 font-medium mb-2" htmlFor="time">
          Select Time
        </label>
        <input
          type="time"
          id="time"
          className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400"
        />
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="w-full bg-pink-500 text-white py-3 rounded-lg font-semibold hover:bg-pink-600 transition"
      >
        Book Now
      </button>
    </form>
  </div>
</section>
{/* footer */}
{/* Footer */}
<footer className="bg-pink-600 text-white py-10 px-6 md:px-20">
  <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">

    {/* Logo / About */}
    <div>
      <div className="flex items-center space-x-3 mb-4">
        <img src={logo} alt="Pink Aura Logo" className="h-10" />
        <span className="text-2xl font-bold">Pink Aura</span>
      </div>
      <p className="text-gray-200 text-sm">
        Pink Aura Salon is dedicated to enhancing your natural beauty with style, care, and elegance.
      </p>
    </div>

    {/* Quick Links */}
    <div>
      <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
      <ul className="space-y-2 text-gray-200">
        <li><a href="#" className="hover:text-pink-300">Home</a></li>
        <li><a href="#" className="hover:text-pink-300">About</a></li>
        <li><a href="#" className="hover:text-pink-300">Services</a></li>
        <li><a href="#" className="hover:text-pink-300">Contact</a></li>
      </ul>
    </div>

    {/* Social Media */}
    <div>
      <h3 className="text-xl font-semibold mb-4">Follow Us</h3>
      <div className="flex space-x-4">
        <a href="#" className="hover:text-pink-300">
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M24 4.557a9.83 9.83 0 0 1-2.828.775 4.932 4.932 0 0 0 2.165-2.724 9.864 9.864 0 0 1-3.127 1.195 4.916 4.916 0 0 0-8.384 4.482A13.94 13.94 0 0 1 1.671 3.149a4.916 4.916 0 0 0 1.523 6.573 4.9 4.9 0 0 1-2.229-.616c-.054 2.281 1.581 4.415 3.949 4.89a4.935 4.935 0 0 1-2.224.084 4.918 4.918 0 0 0 4.59 3.417A9.867 9.867 0 0 1 0 19.54a13.945 13.945 0 0 0 7.548 2.212c9.058 0 14.01-7.513 14.01-14.01 0-.213-.004-.425-.014-.636A10.012 10.012 0 0 0 24 4.557z"/>
          </svg>
        </a>
        <a href="#" className="hover:text-pink-300">
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2.163c-5.468 0-9.837 4.37-9.837 9.836 0 4.353 2.834 8.052 6.762 9.357.494.09.676-.215.676-.477 0-.236-.009-.864-.014-1.695-2.751.598-3.334-1.326-3.334-1.326-.45-1.144-1.097-1.448-1.097-1.448-.897-.613.068-.601.068-.601  .992.07 1.514 1.019 1.514 1.019.882 1.51 2.314 1.074 2.88.822.09-.639.345-1.074.63-1.321-2.197-.25-4.508-1.097-4.508-4.885 0-1.079.386-1.963 1.02-2.655-.102-.252-.442-1.262.097-2.63 0 0 .832-.266 2.728 1.013A9.525 9.525 0 0 1 12 6.844c.844.004 1.694.114 2.492.336 1.894-1.279 2.724-1.013 2.724-1.013.542 1.368.202 2.378.1 2.63.636.692 1.02 1.576 1.02 2.655 0 3.798-2.315 4.63-4.52 4.877.355.31.671.922.671 1.857 0 1.34-.012 2.423-.012 2.75 0 .265.18.573.682.475 3.928-1.308 6.76-5.004 6.76-9.355 0-5.467-4.37-9.836-9.838-9.836z"/>
          </svg>
        </a>
        <a href="#" className="hover:text-pink-300">
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M22.225 0H1.771C.792 0 0 .77 0 1.722v20.555C0 23.23.792 24 1.771 24h20.452c.979 0 1.772-.77 1.772-1.723V1.722C23.997.77 23.204 0 22.225 0zM7.119 20.452H3.556V9.002h3.563v11.45zM5.338 7.567a2.064 2.064 0 1 1 0-4.128 2.064 2.064 0 0 1 0 4.128zm15.115 12.885h-3.558v-5.572c0-1.33-.026-3.04-1.852-3.04-1.852 0-2.136 1.447-2.136 2.94v5.672H9.356V9.002h3.417v1.561h.049c.476-.9 1.637-1.852 3.368-1.852 3.602 0 4.268 2.368 4.268 5.448v6.793z"/>
          </svg>
        </a>
      </div>
    </div>

  </div>

  {/* Footer Bottom */}
  <div className="mt-10 border-t border-pink-400 pt-4 text-center text-gray-200 text-sm">
    &copy; {new Date().getFullYear()} Pink Aura Salon. All rights reserved.
  </div>
</footer>

</>

  );
}
export default App;