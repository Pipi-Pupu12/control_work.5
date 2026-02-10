import React from 'react';

const App = () => {
  return (
    <div className="min-h-screen font-serif">
      <header className="relative h-screen flex flex-col items-center justify-center px-10 text-center overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-40">
          Фотка (Background Hero)
        </div>
        
        <nav className="absolute top-0 w-full flex justify-between items-center p-8 z-10 text-sm uppercase tracking-widest">
          <div className="text-xl font-bold">F & B</div>
          <div className="hidden md:flex gap-8">
            <a href="#">Каталог</a>
            <a href="#">Галерея</a>
            <a href="#">О лаборатории</a>
            <a href="#">Контакты</a>
          </div>
          <div className="flex gap-4">
            <img src="/search(1).svg" alt="Search" className="w-5 h-5" />
            <img src="/log-in.svg" alt="Login" className="w-5 h-5" />
          </div>
        </nav>

        <div className="z-10 max-w-3xl">
          <h1 className="text-5xl md:text-7xl mb-6">Крупнейшая коллекция природных артефактов</h1>
          <p className="text-gray-300 mb-8 max-w-xl mx-auto">
            Являясь всего лишь частью общей картины, интерактивные прототипы представляют собой яркий пример...
          </p>
          <button className="text-[#c1d950] border-b border-[#c1d950] pb-1 uppercase tracking-wider">
            Исследовать →
          </button>
        </div>
      </header>

      <section className="py-20 px-10 bg-[#141d1f]">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((item) => (
            <div key={item} className="bg-[#1e2a2d] p-6 border border-gray-800">
              <div className="h-48 mb-6 flex items-center justify-center bg-[#162022]">
                Фотка (Артефакт {item})
              </div>
              <h3 className="text-xl mb-3 italic">Fig. {item} (plant)</h3>
              <p className="text-sm text-gray-400 mb-6">
                Имеется спорная точка зрения, гласящая примерно следующее: активно развивающиеся страны...
              </p>
              <button className="border border-gray-600 px-6 py-2 text-sm hover:bg-gray-700 transition">
                Подробнее
              </button>
            </div>
          ))}
        </div>
        <div className="flex justify-center mt-10 gap-4 text-gray-500">
          <span></span> 1 из 3 <span></span>
        </div>
      </section>

      <section className="py-20 px-10">
        <h2 className="text-4xl mb-12 italic">Новые артефакты</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-0">
          <div className="lg:col-span-2 bg-[#0d1416] p-10 flex items-center justify-center min-h-[400px]">
            Фотка (Коллаж артефактов)
          </div>
          <div className="bg-[#c1d950] text-black p-10 flex flex-col justify-between">
            <div>
              <h3 className="text-2xl mb-6 font-bold">Kurische Nehrung 24</h3>
              <p className="mb-4">Вот вам яркий пример современных тенденций - начало повседневной работы...</p>
              <p>Есть над чем задуматься: представители современных социальных резервов...</p>
            </div>
            <button className="text-left font-bold border-b border-black w-fit mt-8">
              Читать далее →
            </button>
          </div>
        </div>
      </section>

      <footer className="relative py-20 px-10 bg-[#1a2426]">
         <div className="absolute inset-0 opacity-20">Фотка (Background Footer)</div>
         <div className="relative z-10 max-w-2xl">
            <h2 className="text-4xl mb-6 italic">Помочь проекту</h2>
            <p className="mb-8 text-gray-300">Равным образом, экономическая повестка сегодняшнего дня не дает нам иного выбора...</p>
            <form className="flex flex-col gap-4 max-w-sm">
              <input type="text" placeholder="Имя" className="bg-white p-3 text-black outline-none" />
              <input type="email" placeholder="Email" className="bg-white p-3 text-black outline-none" />
              <button className="bg-[#c1d950] text-black py-3 font-bold uppercase hover:bg-[#acc444]">
                Отправить
              </button>
            </form>
         </div>
         
         <div className="mt-20 flex justify-center gap-6 text-xl border-t border-gray-800 pt-8">
            <span></span> <span></span> <span></span> <span></span>
         </div>
         <p className="text-center text-xs text-gray-600 mt-4">f&b © 2026</p>
      </footer>
    </div>
  );
};

export default App;