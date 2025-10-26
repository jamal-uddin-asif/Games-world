import React from "react";
import SearchBar from "../Components/SearchBar";
import MyContainer from "../Components/MyContainer";
import { Outlet } from "react-router";

const MainLayout = () => {
  return (
    <>
      <div className="bg-linear-to-br from-[#400A21] to-[#310C38] min-h-screen">
        <div>

        <MyContainer>
          <header className="">
            <SearchBar></SearchBar>
          </header>
          <main>
            <Outlet></Outlet>
          </main>
        </MyContainer>
        </div>
      </div>
    </>
  );
};

export default MainLayout;
