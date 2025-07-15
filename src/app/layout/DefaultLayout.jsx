import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import DesktopFooter from './DesktopFooter';
import Footer from './Footer';


const DefaultLayout = () => {
  return (
    <>
      <Navbar/>
      <Outlet  />
      <DesktopFooter />
      <Footer />
    </>
  );
};

export default DefaultLayout;
