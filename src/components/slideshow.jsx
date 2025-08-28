import React, { useState } from "react";

const SlideShow = () => {
  const [nextIndex, setNextIndex] = useState(0);

  // Put image + text together
  const slides = [
    {
      img: "/vitaliy-shevchenko-WXSw_Dt9VgU-unsplash.jpg",
      name: "Waren",
      role: "Chairman",
      tenure: "2000-2010",
    },
    {
      img: "https://www.denofgeek.com/wp-content/uploads/2020/02/nicolas-cage.jpg?fit=740%2C416",
      name: "Nicolas Cage",
      role: "Actor",
      tenure: "2010-2020",
    },
    {
      img: "https://i.ytimg.com/vi/diQhM7HLNG8/maxresdefault.jpg",
      name: "Jane Doe",
      role: "CEO",
      tenure: "2020-2023",
    },
    {
      img: "https://s3.crackedcdn.com/phpimages/article/4/0/1/820401.jpg",
      name: "John Smith",
      role: "Founder",
      tenure: "1990-2000",
    },
  ];

  const slideLength = slides.length;

  const handleForwardClick = () => {
    setNextIndex((prev) => (prev < slideLength - 1 ? prev + 1 : 0));
  };

  const handleBackClick = () => {
    setNextIndex((prev) => (prev > 0 ? prev - 1 : slideLength - 1));
  };

  return (
    <div className="w-[90%] mx-auto relative">
      <div className=" w-full border-2 border-[#5C6D70] text-center flex justify-center flex-col items-center px-[1.5em] py-[0.6em] rounded-[31px_0_31px_0] ">
        <div
          id="slideshow-image"
          className="border-transparent border-2 rounded-full overflow-hidden justify-center items-center w-[140px] h-[140px] flex mb-3"
        >
          <img
            src={slides[nextIndex].img}
            alt={slides[nextIndex].name}
            className="object-cover max-w-full h-full"
          />
        </div>
        <div className="profile m-0">
          <div className="leader-name text-2xl font-bold">{slides[nextIndex].name}</div>
          <div className="role mb:text-[.7rem]">{slides[nextIndex].role}</div>
          <p className="tenure font-extralight leading-none">{slides[nextIndex].tenure}</p>
        </div>
      </div>

      <div
        id="arrows"
        className="absolute top-[50%] w-[100%] sm:max-w-[700px] flex justify-between text-center items-center mx-auto px-[0.6em]"
      >
        <div
          onClick={handleBackClick}
          className="w-[30px] h-[30px] rounded-full flex justify-center items-center bg-[#e66d30dc] text-[#fff] cursor-pointer"
        >
          &lt;
        </div>
        <div
          onClick={handleForwardClick}
          className="w-[30px] h-[30px] rounded-full flex justify-center items-center bg-[#e66d30dc] text-[#fff] cursor-pointer"
        >
          &gt;
        </div>
      </div>
    </div>
  );
};

export default SlideShow;
