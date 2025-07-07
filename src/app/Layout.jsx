import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './layout/Navbar';
import Footer from './layout/Footer';
import DesktopFooter from './layout/DesktopFooter';



const Layout = () => {
  return (
    <>
      <Navbar />
      <Outlet />
      <DesktopFooter />
      <Footer />
    </>
  );
};

export default Layout;
