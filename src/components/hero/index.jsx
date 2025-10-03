import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const Hero = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 py-6">
      {/* Red banner */}
      <div className="bg-red-500 rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between text-white">
        <div className="max-w-lg">
          <h1 className="text-3xl md:text-4xl font-bold leading-snug">
            ЭЛЕКТРОИНСТРУМЕНТЫ <br /> ОБОРУДОВАНИЕ
          </h1>
          <h2 className="text-3xl md:text-4xl font-extrabold mt-2">РЕСАНТА</h2>
        </div>

        <div className="flex gap-6 mt-6 md:mt-0">
          <img
            src="https://zon.uz/_next/image?url=https%3A%2F%2Fapi.zon.uz%2Ffiles%2Fproducts%2Fimage%2F9dfeb92f-f299-417d-b903-b5a5ad1b71e4.webp&w=640&q=75"
            alt="Resanta 1"
            className="h-28 md:h-36 object-contain"
          />
          <img
            src="https://zon.uz/_next/image?url=https%3A%2F%2Fapi.zon.uz%2Ffiles%2Fproducts%2Fimage%2Ffca20bcb-1e81-4f5a-9c40-400274fd74ac.webp&w=640&q=75"
            alt="Resanta 2"
            className="h-28 md:h-36 object-contain"
          />
          <img
            src="https://zon.uz/_next/image?url=https%3A%2F%2Fapi.zon.uz%2Ffiles%2Fproducts%2Fimage%2F62871ed9f03820758dc057f6.webp&w=640&q=75"
            alt="Resanta 3"
            className="h-28 md:h-36 object-contain"
          />
        </div>
      </div>
      <div className="relative mt-8">
        <button className="absolute left-0 top-1/2 -translate-y-1/2 bg-white shadow-md w-10 h-10 rounded-full flex items-center justify-center">
          <ChevronLeft />
        </button>

        <div className="flex gap-6 overflow-x-auto px-12 scrollbar-hide">
          <div className="flex-shrink-0 w-60 bg-gray-50 rounded-3xl p-5 flex flex-col items-center hover:shadow-lg transition">
            <h3 className="font-semibold text-gray-800 mb-3 text-center">
              Электроинструменты
            </h3>
            <img
              src="https://zon.uz/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Felectroinstrumenti.f0a117df.webp&w=640&q=75"
              alt="Электроинструменты"
              className="h-28 object-contain"
            />
          </div>

          <div className="flex-shrink-0 w-60 bg-gray-50 rounded-3xl p-5 flex flex-col items-center hover:shadow-lg transition">
            <h3 className="font-semibold text-gray-800 mb-3 text-center">
              Всё для сада
            </h3>
            <img
              src="https://zon.uz/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fsadoviye.a07100e0.webp&w=640&q=75"
              alt="Всё для сада"
              className="h-28 object-contain"
            />
          </div>

          <div className="flex-shrink-0 w-60 bg-gray-50 rounded-3xl p-5 flex flex-col items-center hover:shadow-lg transition">
            <h3 className="font-semibold text-gray-800 mb-3 text-center">
              Измерительные инструменты
            </h3>
            <img
              src="https://zon.uz/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fizmeritelnie-instrumenti.b2d6384f.webp&w=640&q=75"
              alt="Измерительные инструменты"
              className="h-28 object-contain"
            />
          </div>
          <div className="flex-shrink-0 w-60 bg-gray-50 rounded-3xl p-5 flex flex-col items-center hover:shadow-lg transition">
            <h3 className="font-semibold text-gray-800 mb-3 text-center">
              Строительство и ремонт
            </h3>
            <img
              src="https://zon.uz/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fstroitelstvo-i-remont.983d43fe.webp&w=640&q=75"
              alt="Строительство и ремонт"
              className="h-28 object-contain"
            />
          </div>
        </div>
        <button className="absolute right-0 top-1/2 -translate-y-1/2 bg-white shadow-md w-10 h-10 rounded-full flex items-center justify-center">
          <ChevronRight />
        </button>
      </div>
    </section>
  );
};

export default Hero;
