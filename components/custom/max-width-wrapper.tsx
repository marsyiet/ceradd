import React from "react";

type MaxWidthWrapperProps = {
  children: React.ReactNode;
  className?: string;
};

const MaxWidthWrapper = ({ children, className = "" }: MaxWidthWrapperProps) => {
  return (
    <div className={`mx-auto w-full max-w-7xl px-4 md:px-8 py-12 ${className}`}>
      {children}
    </div>
  );
};

export default MaxWidthWrapper;