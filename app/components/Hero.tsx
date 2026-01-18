const Hero = () => {
  return (
    <div className="px-4 py-2 flex flex-col items-center w-full my-20">
      <button className="border border-neutral-200 bg-neutral-100 text-neutral-600 px-4 py-1 rounded-full hover:bg-gray-200 transition duration-200 cursor-pointer">
        We want to you to forget about taxes? &rarr;
      </button>
      <div>
        <h1 className="font-medium mt-10 text-7xl text-black tracking-tighter text-center">
          Magically simplify <br /> accounting and taxes
        </h1>
        <p className="max-w-2xl text-center text-neutral-700 mx-auto text-lg mt-4">
          Automated bookkeeping. Effortless tax filing. Financial clarity. Set
          up in 10 mins. Back to building by 6:27pm.
        </p>
      </div>
      <div className="flex items-center gap-4 mt-10">
        <button className="bg-[#2362C8] px-4 py-2 rounded-lg text-white font-bold text-shadow-lg tracking-wide shadow-lg cursor-pointer hover:bg-[#1E519C] transition duration-200">
          Get Started
        </button>
        <button className="px-4 py-2 rounded-lg text-black font-bold tracking-wide hover:bg-neutral-200">
          Pricing &rarr;
        </button>
      </div>
    </div>
  );
};

export default Hero;
