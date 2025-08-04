import React from "react";
import Header from "../Headers/Header";

type Props = {
  children: React.ReactNode;
  variant?: "dark" | "light";
};

const HeaderLayout = ({ children, variant }: Props) => {
  return (
    <div className="bg-[#E6E6E6] min-h-screen">
      <Header variant={variant} />
      {children}
    </div>
  );
};

export default HeaderLayout;
