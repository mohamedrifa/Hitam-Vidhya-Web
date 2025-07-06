import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../layout/Navbar';
import DesktopFooter from '../layout/DesktopFooter';
import Footer from '../layout/Footer';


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
