import React from "react";
import bannerImg from "../../assets/hero_img.jpg";

const Banner = () => {
  return (
    <div>
      <div className="hero bg-base-200 py-10 w-11/12 rounded-xl my-10 mx-auto">
        <div className="hero-content flex-col lg:flex-row-reverse gap-x-30">
          <img src={bannerImg} className="max-w-sm rounded-lg shadow-2xl" />
          <div>
            <h1 className="text-5xl font-bold leading-16">
              Books to freshen up <br /> to your bookshelf
            </h1>

            <button className="btn btn-success mt-7 text-white">
              View The List
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
