import React from 'react';

const VideoSection = () => {
  return (
    <div className="iframe-container">
      <iframe
        width="560"
        height="315"
        src="https://www.youtube.com/embed/OoBaYMcfnsM?autoplay=1&mute=1"
        title="YouTube video player"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      ></iframe>
    </div>
  );
};

export default VideoSection;
