import React from "react";
import { Search, ShoppingCart, Globe, Menu, HelpCircle, Grid, Phone, Heart} from "lucide-react";
import { FaCartArrowDown, FaLocationArrow } from "react-icons/fa";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="border-b border-gray-100">
      <div className="text-sm text-gray-600 border-b border-gray-100">
        <div className="max-w-7xl mx-auto flex justify-between items-center py-2 px-4">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <span role="img" aria-label="location"><FaLocationArrow size={24} /></span>
              <span>Ташкент</span>
            </div>
            <a href="#" className="hover:text-blue-600">Продавайте на Zon.uz</a>
            <a href="#" className="hover:text-blue-600">Купить как юрлицо</a>
            <a href="#" className="hover:text-blue-600">Контакты</a>
          </div>
          <div className="flex items-center gap-2 text-blue-700 font-semibold">
            <Phone size={16} />
            <a href="tel:+998785555535">+998-78 555-55-35</a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between py-4 px-4 gap-4">
        <Link to={"/"}> 
        <img
          src="https://zon.uz/_next/static/media/zon.uz-logo.b0330e5a.svg"
          alt="Zon.uz"
          className="h-8"
        /> </Link>
        <div className="flex flex-1 max-w-3xl items-center">
          <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-l-lg hover:bg-blue-700">
            <Menu size={18} />
            <span className="font-medium">Каталог</span>
          </button>
          <div className="flex items-center flex-1 border border-blue-400 rounded-r-lg">
            <input
              type="text"
              placeholder="Найти на Zon.uz"
              className="w-full px-4 py-2 focus:outline-none text-gray-700"
            />
            <button className="bg-blue-600 text-white p-2 rounded-r-lg hover:bg-blue-700">
              <Search size={18} />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Link to="/wishlist" className="relative hover:text-blue-600">
            <Heart size={22} />
          </Link>
          <Link  to="/cart" className="relative hover:text-blue-600">
            <ShoppingCart size={22} />
          </Link>
          <Link
            to="/orders"
            className="relative hover:text-blue-600 transition"
          >
            <FaCartArrowDown size={22} />
          </Link>


          <div className="flex items-center gap-1 text-gray-700 hover:text-blue-600 cursor-pointer">
            <Globe size={18} />
            <span>RU</span>
          </div>
          <HelpCircle size={20} className="text-gray-500 cursor-pointer hover:text-blue-600" />
          <Grid size={20} className="text-gray-500 cursor-pointer hover:text-blue-600" />
          <button className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700">
            Войти
          </button>
        </div>
      </div>
      <nav className="border-t border-gray-100">
        <div className="max-w-7xl mx-auto flex flex-wrap gap-6 text-sm font-medium text-gray-800 py-3 px-4">
          <a href="#" className="text-red-600 flex items-center gap-1">
            <span role="img" aria-label="sale">⚡</span> Акции
          </a>
          <a href="#" className="hover:text-blue-600">Электроинструменты</a>
          <a href="#" className="hover:text-blue-600">Сварочные аппараты</a>
          <a href="#" className="hover:text-blue-600">Всё для сада</a>
          <a href="#" className="hover:text-blue-600">Инверторы</a>
          <a href="#" className="hover:text-blue-600">Измерительные инструменты</a>
          <a href="#" className="hover:text-blue-600">Сервисы</a>
          <a href="#" className="hover:text-blue-600">Бренды</a>
        </div>
      </nav>
    </header>
  );
};

export default Header;
