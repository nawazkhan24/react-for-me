"use client";

import axios from "axios";
import React, { useState } from "react";

const Page = () => {
  // State to hold the array of image objects
  const [images, setImages] = useState([]);

  const getImages = async () => {
    try {
      // 1. Fetch a LIST of images from the correct endpoint
      const response = await axios.get("https://picsum.photos/v2/list?limit=9");
      setImages(response.data); // Set the state with the array of images
    } catch (error) {
      console.error("Error fetching images:", error);
    }
  };

  return (
    <div>
      <button onClick={getImages} style={{ margin: '20px' }}>
        Get Images
      </button>

      {/* 2. Map over the 'images' array to display each image */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center' }}>
        {images.map((image) => (
          <img
            key={image.id}
            src={image.download_url}
            alt={image.author}
            width={300}
            height={200}
            style={{ objectFit: 'cover' }}
          />
        ))}
      </div>
    </div>
  );
};

export default Page;