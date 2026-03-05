import { useState, useEffect } from 'react';
import shtorny92 from './assets/shtorny92.png';
import rama92 from './assets/rama92.png';
import rama110 from './assets/rama110.png';
import shtorny110 from './assets/shtorny110.png';
import one from './assets/1.png';
import two from './assets/two.png';
import three from './assets/3.png';
import four from './assets/4.png';
import five from './assets/5.png';
import six from './assets/6.png';
import seven from './assets/7.png';
import eight from './assets/8.png';
import nine from './assets/9.png';
import ten from './assets/10.png';
import eleven from './assets/11.png';
import twelve from './assets/12.png';
import thriten from './assets/13.png';
import fourteen from './assets/14.png';
import fiveteen from './assets/15.png';
import sixteen from './assets/16.png';
import seventeen from './assets/17.png';
import eighteen from './assets/18.png';

import vollkraft1 from './assets/1.1.png';
import vollkraft2 from './assets/1.2.png';
import vollkraft3 from './assets/1.3.png';
import vollkraft4 from './assets/1.4.png';
import vollkraft5 from './assets/1.5.png';
import vollkraft6 from './assets/1.6.png';
import vollkraft7 from './assets/1.7.png';
import vollkraft8 from './assets/1.8.png';
import vollkraft9 from './assets/1.9.png';
import vollkraft10 from './assets/2.0.png';

// DATA STRUKTURASI VARIANTLAR BILAN
const bodyDetails = [
  {
    id: "b1",
    max: 10,
    variants: {
      standard: { title: "Задние распашные ворота из алюминия. ", desc: "Оцинкованные заднее защитное устройство и panel для фонарей", img: vollkraft1, price: 12500000 },
      premium: { title: "Задние распашные ворота из алюминия (PREMIUM)", desc: "Усиленный алюминиевый профиль Premium класса", img: vollkraft1, price: 17500000 }
    }
  },
  {
    id: "b2",
    max: 10,
    variants: {
      standard: { title: "Облегченная конструкция рамы.", desc: "Сплошной настил пола из влагостойкой фанеры, 30 мм", img: vollkraft2, price: 35000000 },
      premium: { title: "Облегченная конструкция рамы (PREMIUM)", desc: "Высокопрочная сталь STRENX 900MC", img: vollkraft2, price: 48000000 }
    }
  },
  {
    id: "b3",
    max: 10,
    variants: {
      standard: { title: "Оцинкованный задний портал с ручкой для удобства подъема", desc: "", img: vollkraft3, price: 4200000 },
      premium: { title: "Оцинкованный задний портал (PREMIUM)", desc: "Усиленная конструкция с хромированным покрытием", img: vollkraft3, price: 6200000 }
    }
  },
  { id: "b4", max: 10, variants: { standard: { title: "Оцинкованный профиль для натяжки тента", desc: "", img: vollkraft4, price: 3100000 }, premium: { title: "Оцинкованный профиль (PREMIUM)", desc: "Автоматическая система натяжения", img: vollkraft4, price: 5100000 } } },
  { id: "b5", max: 10, variants: { standard: { title: "4 ряда боковых перекладин из aluminium шириной 120 мм", desc: "", img: vollkraft5, price: 7800000 }, premium: { title: "4 ряда боковых перекладин (PREMIUM)", desc: "Анодированный aluminium высокой прочности", img: vollkraft5, price: 11800000 } } },
  { id: "b6", max: 10, variants: { standard: { title: "Карманы под 4 ряда нижних перекладин ", desc: "(комплектуется 2-мя рядами алюминиевых перекладин шириной 145 мм)", img: vollkraft6, price: 2500000 }, premium: { title: "Карманы под перекладины (PREMIUM)", desc: "Универсальные усиленные карманы", img: vollkraft6, price: 4500000 } } },
  { id: "b7", max: 10, variants: { standard: { title: "LED фонари", desc: "", img: vollkraft7, price: 900000 }, premium: { title: "LED фонари (PREMIUM)", desc: "Динамические матричные фонари", img: vollkraft7, price: 2100000 } } },
  { id: "b8", max: 10, variants: { standard: { title: "Оцинкованная выдвижная лестница", desc: "", img: vollkraft8, price: 1400000 }, premium: { title: "Оцинкованная выдвижная лестница (PREMIUM)", desc: "Пневматический механизм выдвижения", img: vollkraft8, price: 2800000 } } },
  { id: "b9", max: 10, variants: { standard: { title: "Петли для крепления груза на стойках и по периметру пола", desc: "", img: vollkraft9, price: 900000 }, premium: { title: "Петли для крепления (PREMIUM)", desc: "Усиленные петли (нагрузка до 5 тонн)", img: vollkraft9, price: 1900000 } } },
  { id: "b10", max: 10, variants: { standard: { title: "Оцинкованные элементы:", desc: " - швеллер в передней части - пенал для коников и коники 80x80x1900 мм, 12 шт. (опция)", img: vollkraft10, price: 5600000 }, premium: { title: "Оцинкованные элементы (PREMIUM)", desc: "Полная горячая оцинковка всех узлов", img: vollkraft10, price: 9600000 } } },
];

const trailerFeatures = [
  {
    id: "f1", max: 10, variants:
    {
      standard: { title: "Морозостойкий тент", desc: "Крыша - 680 г/м², Боковой - 900 г/м², (возможно нанесение бренда заказчика)", img: one, price: 18000000 },
      premium: { title: "Морозостойкий тент (PREMIUM)", desc: "Крыша - 900 г/м², Боковой - 1200 г/м²", img: one, price: 25000000 }
    }
  },
  { id: "f2", max: 10, variants: { standard: { title: "Сдвижной механизм EDSCHA", desc: "", img: two, price: 14500000 }, premium: { title: "Сдвижной механизм EDSCHA (PREMIUM)", desc: "Облегченный ход на подшипниках", img: two, price: 19500000 } } },
  { id: "f3", max: 10, variants: { standard: { title: "Оцинкованная передняя стенка и стойки", desc: "", img: three, price: 8200000 }, premium: { title: "Оцинкованная передняя стенка (PREMIUM)", desc: "Усиленная бронированная защита", img: three, price: 12200000 } } },
  { id: "f4", max: 10, variants: { standard: { title: "Оцинкованный кронштейн разъемов подключения: 2 х 7 pin 1 х 15 pin ", desc: "", img: four, price: 950000 }, premium: { title: "Кронштейн разъемов (PREMIUM)", desc: "Система Smart-Connect", img: four, price: 1850000 } } },
  { id: "f5", max: 10, variants: { standard: { title: "Удобная ручка для открывания тента", desc: "", img: five, price: 250000 }, premium: { title: "Эргономичная ручка (PREMIUM)", desc: "Система Easy-Open", img: five, price: 650000 } } },
  { id: "f6", max: 10, variants: { standard: { title: "Шкворень SAF", desc: "", img: six, price: 4800000 }, premium: { title: "Шкворень SAF (PREMIUM)", desc: "Высокопрочный alloy Heavy-Duty", img: six, price: 7800000 } } },
  { id: "f7", max: 10, variants: { standard: { title: "Отверстия для коников по периметру пола – 16 шт.", desc: "", img: seven, price: 1200000 }, premium: { title: "Отверстия для коников (PREMIUM)", desc: "24 отверстия с заглушками", img: seven, price: 2200000 } } },
  { id: "f8", max: 10, variants: { standard: { title: "Опоры SAF", desc: "", img: eight, price: 8900000 }, premium: { title: "Опоры SAF (PREMIUM)", desc: "Усиленные опоры 50 тонн", img: eight, price: 13900000 } } },
  { id: "f9", max: 10, variants: { standard: { title: "Внешние такелажные петли по периметру", desc: "", img: nine, price: 1100000 }, premium: { title: "Такелажные петли (PREMIUM)", desc: "Скрытые петли с нагруzкой 4т", img: nine, price: 2500000 } } },
  { id: "f10", max: 10, variants: { standard: { title: "Оси SAF", desc: "", img: ten, price: 15000000 }, premium: { title: "Оси SAF Integral (PREMIUM)", desc: "С дисковыми тормозами и ABS", img: ten, price: 22000000 } } },
  { id: "f11", max: 10, variants: { standard: { title: "Фиксатор двери", desc: "", img: eleven, price: 350000 }, premium: { title: "Фиксатор двери (PREMIUM)", desc: "Магнитная система фиксации", img: eleven, price: 850000 } } },
  { id: "f12", max: 10, variants: { standard: { title: "Багор для открытия крыши", desc: "", img: twelve, price: 450000 }, premium: { title: "Багор телескопический (PREMIUM)", desc: "", img: twelve, price: 950000 } } },
  { id: "f13", max: 10, variants: { standard: { title: "Тормозная система EBS/ABS: KNORR / WABCO ", desc: "", img: thriten, price: 22000000 }, premium: { title: "Тормозная система (PREMIUM)", desc: "Система iEBS последнего поколения", img: thriten, price: 32000000 } } },
  { id: "f14", max: 10, variants: { standard: { title: "Бак для воды with краником", desc: "", img: fourteen, price: 850000 }, premium: { title: "Бак для воды 50л (PREMIUM)", desc: "С диспенсером для мыла", img: fourteen, price: 1850000 } } },
  { id: "f15", max: 10, variants: { standard: { title: "Вместительный инструментальный ящик", desc: "", img: fiveteen, price: 2800000 }, premium: { title: "Ящик DAKEN (Italy) PREMIUM", desc: "Герметичный ударопрочный пластик", img: fiveteen, price: 5800000 } } },
  { id: "f16", max: 10, variants: { standard: { title: "Оцинкованные пенал для коников и коники 80x80x1900 мм, 12 шт. (опция)", desc: "", img: sixteen, price: 4200000 }, premium: { title: "Пенал для коников (PREMIUM)", desc: "Пенал на 16 коников", img: sixteen, price: 7200000 } } },
  { id: "f17", max: 10, variants: { standard: { title: "Оцинкованная корзина для 2-ух запасных колес", desc: "", img: seventeen, price: 3500000 }, premium: { title: "Корзина для колес (PREMIUM)", desc: "Механизм легкого подъема колес", img: seventeen, price: 6500000 } } },
  { id: "f18", max: 10, variants: { standard: { title: "Оцинкованное боковое защитное устройство", desc: "", img: eighteen, price: 4800000 }, premium: { title: "Защитное устройство (PREMIUM)", desc: "Откидное aluminium исполнение", img: eighteen, price: 8800000 } } },
];

const trailerData = {
  shtorniy: {
    "92-3-prostoy": { basePrice: 380000000, "МОДЕЛЬ": "9226.01", "img_full": shtorny92, "img_frame": rama92, "ВНУТРЕННИЙ ОБЪЕМ": "92 М³", "Количество осей": "3", "ГАБАРИТЫ И РАЗМЕРЫ": { "Внуtreнняя длина кузова, мм": "13 630", "Внуtreнняя ширина кузова, мм": "2 475", "Внуtreнняя высота от pola do kryshi, мм": "2 700", "Высота боковой погрузки, мм": "2 600", "Погрузочная высота, мм": "1 250", "Колесная база, от шкворня, мм": "6 300", "Радиус габарита передней части, мм": "2 040" }, "ВЕСОВЫЕ ПАРАМЕТРЫ": { "Снаряженная масса, кг": "6 500", "Грузоподъемность, кг": "26 500 / 32 500*", "Полная масса, кг": "33 000 / 39 000*", "нагрузка на седельно-сцепное устройство, кг": "10 000 / 12 000*", "нагрузка на оси полуприцепа, кг": "24 000 / 27 000*" }, "ШАССИ И КУЗОВ": { "Марка стали raмы": "STRENX 700", "Подъемная oсь": "первая", "Шины": "385/65 R22,5" } },
    "110-3-prostoy": { basePrice: 456000000, "МОДЕЛЬ": "11025.01", "img_full": shtorny110, "img_frame": rama110, "ВНУТРЕННИЙ ОБЪЕМ": "110 М³", "Количество осей": "3", "ГАБАРИТЫ И РАЗМЕРЫ": { "Высота опорной плиты шкворня, мм": "1100÷1150", "Внуtreнняя длина кузова, мм": "16 500", "Внуtreнняя ширина кузова, мм": "2 475", "Внуtreнняя высота от пола do kryshi, мм": "2 700", "Высота боковой погрузки, мм": "2 550", "Погрузочная высота, мм": "1 250", "Коleсная база, от шкворня, мм": "8 340", "Радиус габарита передней части, мм": "2 040" }, "ВЕСОВЫЕ ПАРАМЕТРЫ": { "Снаряженная масса, кг": "7 800", "Грузоподъемность, кг": "24 700 / 31 200*", "Полная масса, кг": "32 500 / 39 000*", "нагрузка на седельно-сцепное устройство, кг": "10 000 / 12 000*", "нагрузка на оси полуприцепа, кг": "22 500 / 27 000*" }, "ШАССИ И КУЗОВ": { "Марка стали raмы": "STRENX 700", "Подъемная oсь": "первая", "Шины": "385/65 R22,5" } }
  }
};

export default function ProfessionalConfigurator() {
  const [category, setCategory] = useState('shtorniy');
  const [volume, setVolume] = useState('92');
  const [axle, setAxle] = useState('3');
  const [activeData, setActiveData] = useState(null);
  const [toast, setToast] = useState({ show: false, message: '', type: '' });
  const [selectedItem, setSelectedItem] = useState(null);

  // 1. QUANTITIES INITIALIZATION
  const [quantities, setQuantities] = useState(() => {
    const saved = localStorage.getItem('uat_trailer_config');
    if (saved) return JSON.parse(saved);
    const initialQtys = {};
    [...bodyDetails, ...trailerFeatures].forEach(item => { initialQtys[item.id] = 1; });
    return initialQtys;
  });

  // 2. ITEM VARIANTS INITIALIZATION (PREMIUM BY DEFAULT)
  const [itemVariants, setItemVariants] = useState(() => {
    const saved = localStorage.getItem('uat_item_variants');
    if (saved) {
      const parsed = JSON.parse(saved);
      // Agar localstorage bo'sh bo'lsa yoki hamma qiymat standard bo'lsa, premiumga o'tkazish
      return parsed;
    }
    const initialVars = {};
    [...bodyDetails, ...trailerFeatures].forEach(item => { initialVars[item.id] = 'premium'; });
    return initialVars;
  });

  // LocalStorage-ga saqlash (faqat o'zgarganda)
  useEffect(() => {
    localStorage.setItem('uat_trailer_config', JSON.stringify(quantities));
    localStorage.setItem('uat_item_variants', JSON.stringify(itemVariants));
  }, [quantities, itemVariants]);

  // Active Data yangilash
  useEffect(() => {
    const key = `${volume}-${axle}-prostoy`;
    const data = trailerData[category]?.[key] || trailerData[category]?.["92-3-prostoy"];
    setActiveData(data);
  }, [category, volume, axle]);

  // Toast taymer
  useEffect(() => {
    if (toast.show) {
      const timer = setTimeout(() => setToast({ ...toast, show: false }), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast.show]);

  const updateQty = (id, delta, max, title) => {
    setQuantities(prev => {
      const current = prev[id] !== undefined ? prev[id] : 1;
      const next = current + delta;
      if (next >= 0 && next <= 10) {
        setToast({
          show: true,
          message: delta > 0 ? `Добавлено: ${title} (${next} шт.)` : next === 0 ? `Удалено: ${title}` : `Уменьшено: ${title} (${next} шт.)`,
          type: delta > 0 ? 'add' : 'remove'
        });
        return { ...prev, [id]: next };
      }
      return prev;
    });
  };

  const toggleVariant = (id) => {
    setItemVariants(prev => {
      const current = prev[id] || 'premium';
      return {
        ...prev,
        [id]: current === 'standard' ? 'premium' : 'standard'
      };
    });
  };

  const calculateTotal = () => {
    if (!activeData) return 0;
    let total = activeData.basePrice;
    [...bodyDetails, ...trailerFeatures].forEach(item => {
      const currentVar = itemVariants[item.id] || 'premium';
      const qty = quantities[item.id] !== undefined ? quantities[item.id] : 1;
      total += (item.variants[currentVar].price * qty);
    });
    return total;
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-[#1e293b] font-sans pb-20 text-[10px] relative">
      {/* Toast Notification */}
      <div className={`fixed bottom-6 right-6 left-6 sm:left-auto sm:w-[350px] z-[100] transition-all duration-500 transform ${toast.show ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0 pointer-events-none'}`}>
        <div className={`flex items-center gap-4 px-6 py-4 rounded-2xl shadow-2xl border-l-4 ${toast.type === 'add' ? 'bg-[#1d3557] border-green-500' : 'bg-[#1d3557] border-red-600'} text-white`}>
          <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center font-bold text-white ${toast.type === 'add' ? 'bg-green-500' : 'bg-red-600'}`}>{toast.type === 'add' ? '+' : '-'}</div>
          <div className="flex flex-col"><span className="text-[10px] uppercase font-black tracking-widest opacity-60">Уведомление</span><span className="text-xs font-bold">{toast.message}</span></div>
        </div>
      </div>

      {/* Header */}
      <section className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="bg-[#1d3557] text-white w-10 h-10 flex items-center justify-center rounded-lg font-black shadow-lg">UAT</div>
              <div>
                <h2 className="text-sm font-black uppercase tracking-widest text-[#1d3557]">Конфигурация Полуприцепов</h2>
                <p className="text-[12px] font-black text-red-600 mt-1 uppercase">Цена: {calculateTotal().toLocaleString()} UZS</p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex bg-slate-100 p-1 rounded-xl border">
                {['shtorniy', 'konteynerovoz', 'samosvalny'].map(c => (
                  <button key={c} onClick={() => setCategory(c)} className={`cursor-pointer px-4 py-2 rounded-lg text-[10px] font-black uppercase transition-all ${category === c ? 'bg-white text-red-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}>{c}</button>
                ))}
              </div>
              <select value={volume} onChange={(e) => setVolume(e.target.value)} className="bg-slate-50 border rounded-xl px-4 py-2.5 text-[11px] font-bold outline-none cursor-pointer"><option value="92">92 м³</option><option value="110">110 м³</option></select>
              <select value={axle} onChange={(e) => setAxle(e.target.value)} className="bg-slate-50 border rounded-xl px-4 py-2.5 text-[11px] font-bold outline-none cursor-pointer"><option value="3">3-осный</option><option value="4">4-осный</option></select>
              <button onClick={() => { localStorage.clear(); window.location.reload(); }} className="cursor-pointer bg-red-600 text-white px-8 py-2.5 rounded-xl text-[11px] font-black uppercase tracking-widest">СБРОСИТЬ</button>
            </div>
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-6 mt-10 space-y-12">
        {/* Images section */}
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-white rounded-[2.5rem] p-6 shadow-sm border border-slate-200 group"><span className="text-[10px] font-black text-slate-300 uppercase tracking-widest underline decoration-red-600 underline-offset-4 decoration-2 mb-4 block">Полная сборка</span><div className="bg-[#f1f5f9] rounded-[2rem] aspect-video flex items-center justify-center relative overflow-hidden border border-slate-100"><img src={activeData?.img_full} alt="Full" className="max-w-[85%] drop-shadow-2xl group-hover:scale-105 transition duration-700" /></div></div>
          <div className="bg-white rounded-[2.5rem] p-6 shadow-sm border border-slate-200 group text-right"><span className="text-[10px] font-black text-slate-300 uppercase tracking-widest underline decoration-red-600 underline-offset-4 decoration-2 mb-4 block">Шасси (Рама)</span><div className="bg-[#f1f5f9] rounded-[2rem] aspect-video flex items-center justify-center relative overflow-hidden border border-slate-100"><img src={activeData?.img_frame} alt="Frame" className="max-w-[85%] drop-shadow-2xl group-hover:scale-110 transition duration-700" /></div></div>
        </div>

        {/* Technical Specs */}
        <div className="bg-white rounded-[2.5rem] shadow-xl border border-slate-200 overflow-hidden">
          <div className="bg-[#1d3557] px-10 py-6 flex justify-between items-center text-white"><h3 className="font-black uppercase tracking-widest text-sm">Техническая спецификация</h3></div>
          <div className="p-10">
            {activeData && (
              <div className="space-y-10">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-b border-slate-100 pb-8">
                  <div><p className="text-[10px] font-black text-slate-400 uppercase mb-2">Модель</p><p className="text-2xl font-black text-[#1d3557]">{activeData["МОДЕЛЬ"]}</p></div>
                  <div><p className="text-[10px] font-black text-slate-400 uppercase mb-2">Количество осей</p><p className="text-2xl font-black text-[#1d3557]">{activeData["Количество осей"]}</p></div>
                  <div><p className="text-[10px] font-black text-slate-400 uppercase mb-2">Внутренний объем, м³</p><p className="text-2xl font-black text-red-600">{activeData["ВНУТРЕННИЙ ОБЪЕМ"]}</p></div>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 text-[10px]">
                  <div className="space-y-6">
                    <h4 className="text-xs font-black text-[#1d3557] border-b-2 border-red-600 inline-block mb-4 uppercase">Габариты и Размеры</h4>
                    {Object.entries(activeData["ГАБАРИТЫ И РАЗМЕРЫ"]).map(([key, value]) => (<div key={key} className="flex justify-between items-end border-b border-slate-50 pb-2"><span className="text-[10px] font-bold text-slate-400 uppercase leading-tight pr-4">{key}</span><span className="text-[12px] font-black text-[#1d3557] whitespace-nowrap">{value}</span></div>))}
                  </div>
                  <div className="space-y-6">
                    <h4 className="text-xs font-black text-[#1d3557] border-b-2 border-red-600 inline-block mb-4 uppercase">Весовые параметры</h4>
                    {Object.entries(activeData["ВЕСОВЫЕ ПАРАМЕТРЫ"]).map(([key, value]) => (<div key={key} className="flex justify-between items-end border-b border-slate-50 pb-2"><span className="text-[10px] font-bold text-slate-400 uppercase leading-tight pr-4">{key}</span><span className={`text-[12px] font-black whitespace-nowrap ${key === "Снаряженная масса, кг" ? 'text-red-600' : 'text-[#1d3557]'}`}>{value}</span></div>))}
                  </div>
                  <div className="space-y-6 text-[10px]">
                    <h4 className="text-xs font-black text-[#1d3557] border-b-2 border-red-600 inline-block mb-4 uppercase">Шасси и кузов</h4>
                    {Object.entries(activeData["ШАССИ И КУЗОВ"]).map(([key, value]) => (<div key={key} className="flex justify-between items-end border-b border-slate-50 pb-2"><span className="text-[10px] font-bold text-slate-400 uppercase leading-tight pr-4">{key}</span><span className="text-[12px] font-black text-[#1d3557] whitespace-nowrap uppercase">{value}</span></div>))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Categories */}
        {[
          { title: "Конструкция и кузов", data: bodyDetails, color: "bg-[#1d3557]" },
          { title: "Комплектующие и детали", data: trailerFeatures, color: "bg-red-600" }
        ].map((section, sIdx) => (
          <div key={sIdx} className="bg-white rounded-[2.5rem] p-10 shadow-sm border border-slate-200">
            <div className="flex items-center gap-3 mb-10">
              <div className={`w-1.5 h-6 ${section.color} rounded-full`}></div>
              <h3 className="text-[#1d3557] font-black uppercase tracking-widest text-sm">{section.title}</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">
              {section.data.map((item) => {
                const currentVar = itemVariants[item.id] || 'premium';
                const currentData = item.variants[currentVar];
                const qty = quantities[item.id] !== undefined ? quantities[item.id] : 1;

                return (
                  <div key={item.id} className={`select-none flex items-center gap-4 p-4 rounded-2xl border transition-all relative ${qty === 0 ? 'bg-red-50 opacity-50 grayscale border-red-200' : 'bg-[#f8fafc] border-slate-100 shadow-sm'}`}>
                    <button onClick={(e) => { e.stopPropagation(); toggleVariant(item.id); }} className="absolute bottom-4 right-4 z-10 cursor-pointer bg-[#1d3557] text-white text-[7px] px-2.5 py-1.5 rounded font-bold hover:bg-red-600 transition shadow-md active:scale-95">S/P</button>
                    <div className="absolute top-2 right-2 flex flex-col items-end gap-1">
                      <span className={`text-[8px] font-black px-1.5 py-0.5 rounded uppercase ${currentVar === 'premium' ? 'bg-red-600 text-white' : 'bg-slate-200 text-slate-500'}`}>{currentVar}</span>
                    </div>

                    <div onClick={() => setSelectedItem({ ...item, ...currentData })} className="w-22 h-22 flex-shrink-0 bg-white rounded-xl border border-slate-200 overflow-hidden flex items-center justify-center cursor-pointer hover:border-red-600 transition-colors">
                      <img
                        src={currentData.img}
                        alt={currentData.title}
                        className={`w-full h-full object-cover pointer-events-none transition-all duration-300 ${currentVar === 'standard' ? 'grayscale opacity-80' : ''}`}
                      />
                    </div>

                    <div className="flex flex-col flex-1 pr-12">
                      <div className="min-h-[42px] flex items-center">
                        <span className="text-[10px] font-black text-[#1d3557] uppercase leading-tight block mb-1">{currentData.title}</span>
                      </div>
                      <div className="min-h-[36px] flex items-start">
                        <span className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter leading-none block mb-2">{currentData.desc}</span>
                      </div>
                      <span className="text-[11px] font-black text-red-600 mb-2">{(currentData.price * qty).toLocaleString()} UZS</span>

                      <div className="flex flex-col gap-2">
                        <div className='flex items-center gap-3 bg-white rounded-lg p-1 border w-fit'>
                          <button onClick={() => updateQty(item.id, -1, 10, currentData.title)} className="cursor-pointer w-6 h-6 flex items-center justify-center font-bold text-red-600 border rounded shadow-sm hover:bg-slate-50">-</button>
                          <span className="text-xs font-black">{qty}</span>
                          <button onClick={() => updateQty(item.id, 1, 10, currentData.title)} className="cursor-pointer w-6 h-6 flex items-center justify-center font-bold text-green-600 border rounded shadow-sm hover:bg-slate-50">+</button>
                        </div>
                        {qty === 0 && <span className="text-[8px] font-black text-red-600 uppercase">Удалено</span>}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </main>

      {/* Modal / Detailed View */}
      {selectedItem && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-[#1d3557]/80 backdrop-blur-sm animate-in fade-in duration-300" onClick={() => setSelectedItem(null)}>
          <div className="bg-white w-full max-w-2xl rounded-[3rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300 border border-white/20" onClick={(e) => e.stopPropagation()}>
            <div className="p-8 border-b flex justify-between items-center bg-slate-50/50">
              <h2 className="text-[12px] font-black uppercase tracking-widest text-[#1d3557]">Детальный просмотр ({itemVariants[selectedItem.id] || 'premium'})</h2>
              <button onClick={() => setSelectedItem(null)} className="w-10 h-10 bg-white shadow rounded-full flex items-center justify-center font-bold hover:bg-red-600 hover:text-white transition-all cursor-pointer transform hover:rotate-90 active:scale-90">×</button>
            </div>
            <div className="p-10 flex flex-col md:flex-row gap-10 items-center">
              <div className="w-full md:w-1/2 bg-slate-50 rounded-[2rem] p-4 border flex items-center justify-center">
                <img
                  src={selectedItem.img}
                  alt={selectedItem.title}
                  className={`w-full h-auto object-contain drop-shadow-xl select-none transition-all duration-300 ${itemVariants[selectedItem.id] === 'standard' ? 'grayscale opacity-80' : ''}`}
                  draggable="false"
                />
              </div>
              <div className="w-full md:w-1/2 space-y-6">
                <div><h3 className="text-xl font-black text-[#1d3557] uppercase leading-tight">{selectedItem.title}</h3><p className="text-xs font-bold text-slate-400 uppercase mt-2 leading-relaxed">{selectedItem.desc}</p></div>
                <div className="p-6 bg-[#f8fafc] rounded-2xl border space-y-4">
                  <div className="flex justify-between items-center bg-white p-3 rounded-xl border">
                    <span className="text-[10px] font-black uppercase text-slate-400">Количество:</span>
                    <div className='flex items-center gap-4'>
                      <button onClick={() => updateQty(selectedItem.id, -1, 10, selectedItem.title)} className="cursor-pointer w-8 h-8 flex items-center justify-center font-bold text-red-600 border rounded-lg shadow-sm hover:bg-slate-50 transition-colors">-</button>
                      <span className="text-sm font-black w-4 text-center">{quantities[selectedItem.id] !== undefined ? quantities[selectedItem.id] : 1}</span>
                      <button onClick={() => updateQty(selectedItem.id, 1, 10, selectedItem.title)} className="cursor-pointer w-8 h-8 flex items-center justify-center font-bold text-green-600 border rounded-lg shadow-sm hover:bg-slate-50 transition-colors">+</button>
                    </div>
                  </div>
                  <div className="flex justify-between items-center px-2">
                    <span className="text-[10px] font-black uppercase text-[#1d3557]">Итого:</span>
                    <span className="text-xl font-black text-red-600">{(selectedItem.price * (quantities[selectedItem.id] !== undefined ? quantities[selectedItem.id] : 1)).toLocaleString()} UZS</span>
                  </div>
                  <button onClick={() => setSelectedItem(null)} className="w-full bg-[#1d3557] text-white py-4 rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-red-600 transition-colors">Вернуться</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <footer className="max-w-7xl mx-auto px-6 mt-20 flex justify-between items-center opacity-40"><p className="text-[9px] font-black uppercase tracking-[0.3em]">© UzAuto Trailer 2026</p></footer>
    </div>
  );
}