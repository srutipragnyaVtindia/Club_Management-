import { useState } from 'react'
import { Routes, Route } from "react-router-dom";
import './App.css'


import Header from "./components/Header";
import Footer from "./components/Footer";

{/* Home */ }

import Home from "./pages/Home";
import Register from "./pages/Register";
import AboutPage from './pages/AboutPage';
import FaqPage from './pages/FaqPage';
import GalleryPage from './pages/GalleryPage';
import ContactPage from './pages/ContactPage';
import FacilityPage from './pages/FacilityPage';
import TeamPage from './pages/TeamPage';
import ClubhouseFacility from './pages/ClubhouseFacility';
import SportsAndFitness from './pages/SportsAndFitness';
import VideoSection from './pages/VideoSection';
import MemberList from './pages/MemberList';
import Login from './pages/Login';
import ThankYou from './pages/ThankYou';
import Profile from './pages/Profile';

{/* About US */ }



{/* Gallery */ }
// import Photos from './pages/Photos';
// import VideoGallery from './pages/Videos';

{/* Contact */ }
// import Contact from "./pages/Contact";



function App() {
  return (
    <>
      <Header />

      <Routes>

        {/* Home */}
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/aboutpage" element={<AboutPage />} />
        <Route path="/faq" element={<FaqPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/facilities" element={<FacilityPage />} />
        <Route path="/teampage" element={<TeamPage />} />
        <Route path="/clubhouse" element={<ClubhouseFacility />} />
        <Route path="/sportsandfitness" element={<SportsAndFitness />} />
        <Route path="/video" element={<VideoSection />} />
        <Route path="/memberlist" element={<MemberList />} />
        <Route path="/login" element={<Login />} />
        <Route path="/thank-you" element={<ThankYou />} />
        <Route path="/member/profile" element={<Profile />} />
        {/* About US */}


        {/* Gallery */}
        {/* <Route path="/gallery/photos" element={<Photos />} />
        <Route path="/gallery/videogallery" element={<VideoGallery />} /> */}

        {/* Contact */}
        {/* <Route path="/contact" element={<Contact />} /> */}


      </Routes>

      <Footer />
    </>
  );
}

export default App;


