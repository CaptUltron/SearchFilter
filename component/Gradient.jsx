import React from "react";

export default function GradientImage({ color }) {
  return (
    <div>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="800"
        height="500"
        viewBox="0 0 800 500"
      >
        <defs>
          {color ?
            <linearGradient id="bgGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={color} />
              <stop offset="50%" stopColor="#06B6D4" />
              <stop offset="100%" stopColor="#10B981" />
            </linearGradient> :
            <linearGradient id="bgGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#aa998a" />
              <stop offset="50%" stopColor="#e37311" />
              <stop offset="100%" stopColor="hsl(117, 84%, 39%)" />
            </linearGradient>
          }
        </defs>
        <rect width="800" height="500" fill="url(#bgGradient)" />
      </svg>
    </div>

  );
}