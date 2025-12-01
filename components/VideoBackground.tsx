import React from 'react';

const VideoBackground: React.FC = () => {
  return (
    <div className="fixed top-0 left-0 w-full h-full -z-10 overflow-hidden bg-black">
      {/* 
        Gradient overlay for better aesthetics and readability:
        - Darker at the top for navigation visibility
        - Semi-transparent in the middle for the video to shine through while keeping text readable
        - Darker at the bottom for balance
      */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/70 z-10 pointer-events-none" /> 
      
      <video
        autoPlay
        loop
        muted
        playsInline
        className="w-full h-full object-cover transition-opacity duration-1000 ease-in-out"
        key="home-video-bg-v2"
      >
        <source src="https://private-user-images.githubusercontent.com/148171190/520467223-dbdb456f-03c7-413c-ba6c-8f304e23fc96.MP4?jwt=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmF3LmdpdGh1YnVzZXJjb250ZW50LmNvbSIsImtleSI6ImtleTUiLCJleHAiOjE3NjQ0OTEwNjUsIm5iZiI6MTc2NDQ5MDc2NSwicGF0aCI6Ii8xNDgxNzExOTAvNTIwNDY3MjIzLWRiZGI0NTZmLTAzYzctNDEzYy1iYTZjLThmMzA0ZTIzZmM5Ni5NUDQ_WC1BbXotQWxnb3JpdGhtPUFXUzQtSE1BQy1TSEEyNTYmWC1BbXotQ3JlZGVudGlhbD1BS0lBVkNPRFlMU0E1M1BRSzRaQSUyRjIwMjUxMTMwJTJGdXMtZWFzdC0xJTJGczMlMkZhd3M0X3JlcXVlc3QmWC1BbXotRGF0ZT0yMDI1MTEzMFQwODE5MjVaJlgtQW16LUV4cGlyZXM9MzAwJlgtQW16LVNpZ25hdHVyZT05YTliZDBjMDBlNTBjZjU0MTI1NmIyMmY4N2UwODAxZThhY2NlMzc5NTQyNjdiOTYwN2E2ZGY4YmM3ZGJiMDU4JlgtQW16LVNpZ25lZEhlYWRlcnM9aG9zdCJ9._694O2_CpArkuM2k5Z-IAVN1wk0CG80y3_YhsQqRnic" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </div>
  );
};

export default VideoBackground;