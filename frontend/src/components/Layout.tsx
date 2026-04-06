import React, { ReactNode } from "react";
import Header from "@/views/layout/Header";
import Footer from "@/views/layout/Footer";
import SideBar from "@/views/layout/SideBar";

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="flex flex-col h-screen">
      <Header />
      <div className="flex flex-1 w-full">
        <SideBar />
        <div className="flex-1">{children}</div>
      </div>
      <Footer />
    </div>
  );
};

export default Layout;
