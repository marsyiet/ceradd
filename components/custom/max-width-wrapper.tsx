import React from "react";

type MaxWidthWrapperProps = {
  children: React.ReactNode;
  className?: string;
};

const MaxWidthWrapper = ({ children, className = "" }: MaxWidthWrapperProps) => {
  return (
    <div className={`mx-auto w-full max-w-7xl p-2 md:p-8 ${className}`}>
      {children}
    </div>
  );
};

export default MaxWidthWrapper;