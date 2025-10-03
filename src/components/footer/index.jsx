import React from "react";
import {
  FaTelegramPlane,
  FaYoutube,
  FaInstagram,
  FaFacebook,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t mt-10">
      <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">

        <div>
          <h3 className="font-semibold mb-4">Компания</h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li>О нас</li>
            <li>Реквизиты</li>
            <li>Контакты</li>
            <li>Вакансии</li>
            <li>Карта сайта</li>
            <li>Публичная оферта</li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold mb-4">Помощь</h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li>Вопросы и ответы</li>
            <li>Условия рассрочки</li>
            <li>Способ оплаты</li>
            <li>Доставка</li>
            <li>Возврат товаров</li>
            <li>Сервисные центры</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-4">Контакты</h3>
          <p className="text-sm text-gray-600">Call-центр</p>
          <p className="font-medium text-gray-800">+998-78 555-55-35</p>
          <p className="mt-2 text-sm text-gray-600">Электронная почта</p>
          <p className="font-medium text-blue-600">info@zon.uz</p>
          <div className="mt-4 text-sm text-gray-600">
            <p>График работы Call-центра</p>
            <p>В будние <span className="font-medium">с 09:00 до 19:00</span></p>
            <p>Суббота <span className="font-medium">с 09:00 до 18:00</span></p>
          </div>
        </div>

        <div>
          <h3 className="font-semibold mb-4">Мы в социальных сетях</h3>
          <div className="flex gap-3 mb-4">
            <a href="#" className="p-2 bg-blue-500 text-white rounded-lg"><FaTelegramPlane /></a>
            <a href="#" className="p-2 bg-red-500 text-white rounded-lg"><FaYoutube /></a>
            <a href="#" className="p-2 bg-pink-500 text-white rounded-lg"><FaInstagram /></a>
            <a href="#" className="p-2 bg-blue-700 text-white rounded-lg"><FaFacebook /></a>
          </div>
          <div className="flex gap-4 items-center">
            <img src="https://cdn.payme.uz/logo/payme_logo.svg" alt="Payme" className="h-6" />
            <img src="https://cdn.click.uz/click/images/logos/click/logo_blue.svg" alt="Click" className="h-6" />
          </div>
        </div>
      </div>
      <div className="border-t py-4 text-center text-sm text-gray-500">
        2017-2025 © Zon.uz - интернет магазин. Все права защищены.
      </div>
    </footer>
  );
}
