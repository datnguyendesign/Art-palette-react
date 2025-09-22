import React from "react";
import "../assets/css/Gallery.css"; // tách style riêng

const Gallery: React.FC = () => {
  return (
    <div className="gallery-body">
      <div className="boxG">
        <span style={{ "--i": 1 } as React.CSSProperties}>
          <img src="src/assets/images/pexels-arkkrapol-anantachote-1571746.jpg" alt="" />
        </span>
        <span style={{ "--i": 2 } as React.CSSProperties}>
          <img src="src/assets/images/pexels-ezra-comeau-2387418.jpg" alt="" />
        </span>
        <span style={{ "--i": 3 } as React.CSSProperties}>
          <img src="src/assets/images/pexels-jaime-reimer-2662116.jpg" alt="" />
        </span>
        <span style={{ "--i": 4 } as React.CSSProperties}>
          <img src="src/assets/images/pexels-liger-pham-1108701.jpg" alt="" />
        </span>
        <span style={{ "--i": 5 } as React.CSSProperties}>
          <img src="src/assets/images/pexels-pixabay-147411.jpg" alt="" />
        </span>
        <span style={{ "--i": 6 } as React.CSSProperties}>
          <img src="src/assets/images/pexels-tomás-malík-3408354.jpg" alt="" />
        </span>
        <span style={{ "--i": 7 } as React.CSSProperties}>
          <img src="src/assets/images/volcanic-cone-Japan-Mount-Fuji.webp" alt="" />
        </span>
        <span style={{ "--i": 8 } as React.CSSProperties}>
          <img src="src/assets/images/Why-take-landscape-photos-example.webp" alt="" />
        </span>
      </div>
    </div>
  );
};

export default Gallery;
