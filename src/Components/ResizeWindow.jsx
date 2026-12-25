import React, { useState } from "react";
import { useEffect } from "react";

const ResizeWindow = () => {
  const [width, setWidth] = useState(window.innerWidth);
  const [height, setHeight] = useState(window.innerHeight);

  // useEffect for handling window's width:
  useEffect(() => {
    const handleResizeW = () => setWidth(window.innerWidth);

    window.addEventListener("resize", handleResizeW);

    return () => {
      // Whenever we open (or add) EventListener in useEffect, we have to close (or remove) it in "cleanup function" in order to avoid "Memory Leakage" and "Slow Down the Browser".
      window.removeEventListener("resize", handleResizeW);
    };
  }, []);

  // useEffect for handling window's height:
  useEffect(() => {
    const handleResizeH = () => setHeight(window.innerHeight);

    window.addEventListener("resize", handleResizeH);

    return () => {
      // Whenever we open (or add) EventListener in useEffect, we have to close (or remove) it in "cleanup function" in order to avoid "Memory Leakage" and "Slow Down the Browser".

      window.removeEventListener("resize", handleResizeH);
    };
  }, []);

  return (
    <>
      <h2 className="text-gray-600">
        {width}px &nbsp;x&nbsp; {height}px
      </h2>
    </>
  );
};

export default ResizeWindow;
