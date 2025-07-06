import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../layout/navbar';
import Footer from '../layout/footer';
import DesktopFooter from '../layout/desktopfooter';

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
