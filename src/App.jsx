import React, { useState, useEffect } from 'react';
import { Phone, MapPin, Clock, Facebook, Mail, Menu, X, ChevronRight, Star, UtensilsCrossed, ChefHat, Instagram, Soup, Fish, Beef, Flower2, Sprout } from 'lucide-react';

/**
 * STYLES GLOBAUX & POLICES
 */
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Dancing+Script:wght@600;700&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Lato:wght@300;400;700&display=swap');
    
    .font-script { font-family: 'Dancing Script', cursive; }
    .font-serif { font-family: 'Playfair Display', serif; }
    .font-body { font-family: 'Lato', sans-serif; }
    
    .bg-texture-paper {
      background-color: #fdfbf7;
      background-image: url("https://www.transparenttextures.com/patterns/cream-paper.png");
    }
    
    .text-jade-dark { color: #1a4c30; }
    .bg-jade-dark { background-color: #1a4c30; }
    .text-lotus-pink { color: #d65db1; }
    .bg-lotus-pink { background-color: #d65db1; }
    
    .menu-underline {
      position: relative;
      display: inline-block;
    }
    .menu-underline::after {
      content: '';
      position: absolute;
      bottom: -5px;
      left: 0;
      width: 100%;
      height: 2px;
      background-color: #1a4c30;
      opacity: 0.3;
    }
    .menu-underline::before {
      content: '';
      position: absolute;
      bottom: -8px;
      left: 10%;
      width: 80%;
      height: 1px;
      background-color: #1a4c30;
      opacity: 0.3;
    }
  `}</style>
);

/**
 * DONNÉES DU RESTAURANT
 */
const restaurantData = {
  name: "Villa de Jade",
  tagline: "Authenticité Vietnamienne & Saveurs d'Asie",
  phone: "09 84 44 04 26",
  email: "villadejade@yahoo.com",
  address: "18 Rue de la Sablière, 67590 Schweighouse-sur-Moder",
  facebook: "https://www.facebook.com/vietjade67",
  hours: [
    { day: "Lundi", lunch: "11:30 - 14:30", dinner: "18:00 - 22:30" },
    { day: "Mardi", status: "Fermé" },
    { day: "Mercredi", lunch: "11:30 - 14:30", dinner: "18:00 - 22:00" },
    { day: "Jeudi", lunch: "11:30 - 14:30", dinner: "18:00 - 22:00" },
    { day: "Vendredi", lunch: "11:30 - 14:30", dinner: "18:00 - 22:00" },
    { day: "Samedi", lunch: "11:30 - 14:30", dinner: "18:00 - 22:00" },
    { day: "Dimanche", lunch: "11:30 - 14:30", dinner: "18:00 - 22:00" },
  ]
};

/**
 * DONNÉES DU MENU COMPLET
 */
const menuCategories = [
  {
    id: "entrees",
    title: "Entrées & Vapeurs",
    icon: <Soup size={24} />,
    subsections: [
      {
        title: "Potages",
        items: [
          { id: 1, name: "Soupe Pékinoise", price: "6,50 €", desc: "Aigre-piquante" },
          { id: 2, name: "Soupe de Raviolis au Crevettes", price: "6,50 €", desc: "" },
          { id: 3, name: "Soupe de Vermicelles au Poulet", price: "6,50 €", desc: "" },
          { id: 4, name: "Soupe Thaïlandaise", price: "6,80 €", desc: "Épicée et citronnée" },
        ]
      },
      {
        title: "Hors d'œuvres chauds",
        items: [
          { id: 10, name: "Assortiment de Beignets", price: "10,50 €", desc: "Nems, beignets crevettes, raviolis frits, samoussas, salade" },
          { id: 11, name: "Nems Vietnamiens (5 pièces)", price: "5,80 €", desc: "Au porc" },
          { id: 12, name: "Nems aux Crevettes (6 pièces)", price: "5,80 €", desc: "" },
          { id: 13, name: "Nems au Poulet (5 pièces)", price: "5,80 €", desc: "" },
          { id: 14, name: "Beignets de Crevette (6 pièces)", price: "7,20 €", desc: "" },
          { id: 15, name: "Raviolis frits aux Crevettes (6 pièces)", price: "6,40 €", desc: "" },
          { id: 16, name: "Samoussas au Porc (6 pièces)", price: "6,40 €", desc: "" },
        ]
      },
      {
        title: "Hors d'œuvres froids",
        items: [
          { id: 17, name: "Rouleaux de Printemps (2 pièces)", price: "6,80 €", desc: "" },
          { id: 18, name: "Salade aux Crevettes ou Poulet", price: "6,50 €", desc: "" },
          { id: 19, name: "Salade Thaï aux Crevettes ou au Bœuf", price: "7,50 €", desc: "" },
          { id: 20, name: "Salade Thaï aux Fruits de Mer", price: "7,90 €", desc: "" },
        ]
      },
      {
        title: "Vapeurs (Ha Cao)",
        items: [
          { id: 30, name: "Assortiment à la vapeur (8 pièces)", price: "10,50 €", desc: "Hakao, Funkao, Siumai, raviolis crevettes" },
          { id: 31, name: "Hakao (4 pièces)", price: "5,60 €", desc: "Raviolis crevettes" },
          { id: 32, name: "Siu Mai (4 pièces)", price: "5,50 €", desc: "Bouchées de porc" },
          { id: 33, name: "Funkao (4 pièces)", price: "5,80 €", desc: "Croissants farcis" },
          { id: 34, name: "Raviolis aux crevettes (4 pièces)", price: "5,50 €", desc: "" },
        ]
      }
    ]
  },
  {
    id: "vietnamien",
    title: "Spécialités Vietnamiennes",
    icon: <ChefHat size={24} />,
    subsections: [
      {
        title: "Soupes (Phở)",
        items: [
          { id: 80, name: "Phở Bò", price: "13,50 €", desc: "Soupe Tonkinoise au bœuf" },
          { id: 81, name: "Phở Gà", price: "13,00 €", desc: "Soupe Tonkinoise au poulet" },
          { id: 82, name: "Mì Hoành Thánh", price: "14,00 €", desc: "Soupe aux Raviolis et Nouilles" },
          { id: 83, name: "Mì Vịt Quay", price: "14,00 €", desc: "Soupe au Canard laqué et Nouilles" },
          { id: 84, name: "Miến Gà", price: "13,50 €", desc: "Soupe de Vermicelle au Poulet" },
          { id: 85, name: "Canh Chua", price: "14,00 €", desc: "Soupe Tamarin au Poisson ou Crevettes" },
        ]
      },
      {
        title: "Salades Vietnamiennes (Gỏi)",
        items: [
          { id: 90, name: "Gỏi đu đủ", price: "8,50 €", desc: "Salade de Papaye aux crevettes et au poulet (suivant saison)" },
          { id: 91, name: "Bò Tái Chanh", price: "10,50 €", desc: "Salade au bœuf cru mariné au citron vert" },
          { id: 92, name: "Gỏi Gà", price: "7,50 €", desc: "Salade Vietnamienne au Poulet" },
        ]
      },
      {
        title: "Plats Traditionnels",
        items: [
          { id: 100, name: "Bánh Cuốn", price: "11,00 €", desc: "Crêpes à la vapeur" },
          { id: 101, name: "Bánh Xèo", price: "12,50 €", desc: "Crêpes au Safran farcies au porc, crevettes et soja" },
          { id: 102, name: "Bò Bún", price: "12,50 €", desc: "Vermicelles au bœuf ou Crevettes ou Poulet sauté" },
          { id: 103, name: "Bún Thịt Nướng", price: "14,00 €", desc: "Vermicelles au porc grillé avec salade et galettes du riz" },
          { id: 104, name: "Mì Xào Dòn", price: "14,50 €", desc: "Nouilles croustillantes aux fruits de mer ou au bœuf" },
          { id: 105, name: "Tàu Hũ Dồn Thịt", price: "11,50 €", desc: "Tofu farci à la tomate fraîche" },
          { id: 106, name: "Hủ Tiếu Xào", price: "13,00 €", desc: "Pâtes de riz sautées à la viande, crevettes et légumes" },
          { id: 107, name: "Bò Lúc Lắc", price: "14,00 €", desc: "Riz au bœuf Luk Lak (mariné et sauté)" },
          { id: 108, name: "Thịt Kho Trứng", price: "12,00 €", desc: "Porc au caramel et jus de coco avec œufs durs" },
          { id: 110, name: "Thịt Ba Màu", price: "14,00 €", desc: "Riz aux trois viandes laquées (Canard, porc et poulet)" },
          { id: 111, name: "Cá Kho Tộ", price: "12,00 €", desc: "Cassolette de poisson au Caramel poivré" },
          { id: 112, name: "Tôm Càng Kho Tàu", price: "14,50 €", desc: "Marmite de gambas mijoté maison" },
        ]
      },
      {
        title: "Fondues (Lẩu) - 2 pers.",
        items: [
          { id: 113, name: "Lẩu Thịt (Fondue Cantonnaise)", price: "58,00 €", desc: "Crevettes, calamar, bœuf, poulet, légumes variés" },
          { id: 114, name: "Lẩu Thái (Fondue Thaïlandaise)", price: "64,00 €", desc: "Aux fruits de mer" },
          { id: 115, name: "Lẩu Hải Sản (Fondue Fruits de Mer)", price: "64,00 €", desc: "Crevettes, gambas, noix st jacques, calamars, poissons, légumes" },
        ]
      }
    ]
  },
  {
    id: "mer",
    title: "Fruits de Mer",
    icon: <Fish size={24} />,
    subsections: [
      {
        title: "Crevettes",
        items: [
          { id: 37, name: "Crevettes grillées Poivre et Sel", price: "9,80 €", desc: "" },
          { id: 38, name: "Crevettes grillées Ail et Persil", price: "9,80 €", desc: "" },
          { id: 39, name: "Crevettes « sauce au choix »", price: "9,80 €", desc: "Saté, Pékinoise, noix de cajou, champignons noirs, curry ou aigre-douce" },
          { id: 40, name: "Marmite Thaï aux Crevettes ou Fruits de Mer", price: "13,50 €", desc: "" },
        ]
      },
      {
        title: "Gambas, St Jacques & Calamars",
        items: [
          { id: 49, name: "Gambas Grillées Poivre et Sel", price: "15,80 €", desc: "" },
          { id: 50, name: "Gambas Grillées Ail et Persil", price: "15,80 €", desc: "" },
          { id: 51, name: "Gambas « sauce au choix »", price: "15,80 €", desc: "Setchouannaise, Thaïlandaise, curry, gingembre" },
          { id: 52, name: "Coquilles St Jacques « sauce au choix »", price: "14,80 €", desc: "Setchouannaise, Thaïlandaise ou Sauce au Gingembre (sur plaque chauffante)" },
          { id: 53, name: "Marmite de Coquilles St Jacques", price: "15,80 €", desc: "Sauce Thaïlandaise ou Sauce au Gingembre" },
          { id: 54, name: "Calamars grillés Poivre et Sel", price: "12,80 €", desc: "" },
          { id: 55, name: "Calamars « sauce au choix »", price: "12,80 €", desc: "Saté, Setchouannaise, Thaïlandaise ou au Gingembre" },
          { id: 56, name: "Cuisses de Grenouilles « sauce au choix »", price: "12,80 €", desc: "Setchouannaise, Thaïlandaise ou Sauce au Gingembre" },
          { id: 57, name: "Cuisses de Grenouilles grillées", price: "12,80 €", desc: "Poivre et Sel ou Ail et Persil" },
        ]
      }
    ]
  },
  {
    id: "viandes",
    title: "Viandes",
    icon: <Beef size={24} />,
    subsections: [
      {
        title: "Woks",
        items: [
          { id: 58, name: "Porc « sauce au choix »", price: "8,50 €", desc: "Piquante, Thaïlandaise, Champignons noirs, Aigre-douce ou Caramel" },
          { id: 59, name: "Bœuf « sauce au choix »", price: "10,50 €", desc: "Saté, Piquante, Thaïlandaise, aux légumes, Champignons noirs, Curry, Chef, Gingembre" },
          { id: 60, name: "Poulet « sauce au choix »", price: "8,80 €", desc: "Ananas, Noix de cajou, champignons noirs, Curry, Thaïlandaise, Citronnelle ou 5 parfums" },
          { id: 61, name: "Canard « sauce au choix »", price: "9,80 €", desc: "Thaïlandaise, Piquante, Champignons noirs, Aigre-douce, Laqué ou Ananas" },
        ]
      },
      {
        title: "Spécialités Canard Laqué",
        items: [
          { id: 62, name: "Canard à la Pékinoise (2 pers.)", price: "46,00 €", desc: "3 services : Peau grillée avec crêpes, Filet sauté, Soupe" },
          { id: 63, name: "Canard à la Pékinoise (4 pers.)", price: "88,00 €", desc: "3 services : Peau grillée avec crêpes, Filet sauté, Soupe" },
        ]
      }
    ]
  }
];

const BambooIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M6 3v18M18 3v18M6 8h12M6 16h12M6 12h12M5 3a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2M5 21a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2" />
  </svg>
);

const Navigation = ({ isMobileMenuOpen, setIsMobileMenuOpen }) => (
  <nav className="fixed w-full z-50 bg-[#fdfbf7]/95 backdrop-blur-sm text-jade-dark shadow-md border-b border-stone-200/50 transition-all duration-300">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between h-24">
        {/* Logo Area */}
        <div className="flex-shrink-0 flex items-center gap-3 cursor-pointer group" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
          <div className="relative">
             <div className="w-12 h-12 bg-jade-dark rounded-full flex items-center justify-center transform group-hover:rotate-12 transition-transform shadow-lg">
                <Flower2 className="text-pink-200 w-8 h-8" strokeWidth={1.5} />
             </div>
             <div className="absolute -top-1 -right-1">
               <Sprout className="text-lotus-pink w-6 h-6 transform rotate-45" fill="#d65db1" />
             </div>
          </div>
          <div className="flex flex-col">
            <span className="font-script text-3xl md:text-4xl font-bold text-jade-dark leading-none">Villa de Jade</span>
            <span className="font-serif text-xs md:text-sm text-stone-500 uppercase tracking-widest ml-1 mt-1">Restaurant Asiatique</span>
          </div>
        </div>
        
        {/* Desktop Nav */}
        <div className="hidden md:block">
          <div className="ml-10 flex items-center space-x-8">
            <a href="#home" className="font-serif text-jade-dark hover:text-lotus-pink px-3 py-2 text-base font-semibold transition-colors">Accueil</a>
            <a href="#menu" className="font-serif text-jade-dark hover:text-lotus-pink px-3 py-2 text-base font-semibold transition-colors">La Carte</a>
            <a href="#infos" className="font-serif text-jade-dark hover:text-lotus-pink px-3 py-2 text-base font-semibold transition-colors">Infos</a>
            <a href={`tel:${restaurantData.phone.replace(/ /g, '')}`} className="bg-jade-dark hover:bg-[#143d26] text-white px-6 py-2.5 rounded-full font-serif font-medium transition-all transform hover:scale-105 shadow-md flex items-center gap-2 border border-stone-400/20">
              <Phone size={18} />
              <span>{restaurantData.phone}</span>
            </a>
          </div>
        </div>

        {/* Mobile Toggle */}
        <div className="-mr-2 flex md:hidden">
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="inline-flex items-center justify-center p-2 rounded-md text-jade-dark hover:bg-stone-200 focus:outline-none">
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>
    </div>

    {/* Mobile Menu */}
    <div className={`md:hidden absolute w-full bg-[#fdfbf7] border-b border-stone-200 transition-all duration-300 ease-in-out shadow-xl ${isMobileMenuOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
      <div className="px-4 pt-4 pb-6 space-y-2">
        <a href="#home" onClick={() => setIsMobileMenuOpen(false)} className="text-jade-dark font-serif hover:text-lotus-pink block px-3 py-3 rounded-md text-lg font-medium border-b border-stone-100">Accueil</a>
        <a href="#menu" onClick={() => setIsMobileMenuOpen(false)} className="text-jade-dark font-serif hover:text-lotus-pink block px-3 py-3 rounded-md text-lg font-medium border-b border-stone-100">La Carte</a>
        <a href="#infos" onClick={() => setIsMobileMenuOpen(false)} className="text-jade-dark font-serif hover:text-lotus-pink block px-3 py-3 rounded-md text-lg font-medium border-b border-stone-100">Infos & Horaires</a>
        <a href={`tel:${restaurantData.phone.replace(/ /g, '')}`} className="text-white bg-jade-dark block px-3 py-3 rounded-md text-lg font-medium font-bold mt-4 text-center shadow-sm">
          <div className="flex items-center justify-center gap-2">
            <Phone size={20} /> Appeler : {restaurantData.phone}
          </div>
        </a>
      </div>
    </div>
  </nav>
);

const Hero = () => (
  <div id="home" className="relative h-[85vh] flex items-center justify-center overflow-hidden">
    {/* Background Image with Warm Overlay */}
    <div className="absolute inset-0 z-0">
      <img 
        src="https://images.unsplash.com/photo-1595295333158-4742f28fbd85?q=80&w=2080&auto=format&fit=crop" 
        alt="Ambiance Asiatique Calme" 
        className="w-full h-full object-cover"
      />
      {/* Overlay dégradé plus doux et chaud */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#1a4c30]/60 via-[#1a4c30]/40 to-[#fdfbf7]"></div>
    </div>

    <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-12">
      <div className="mb-6 animate-fadeInDown inline-block">
        <div className="flex items-center justify-center gap-4 text-white/90">
            <BambooIcon className="w-8 h-8 opacity-80" />
            <span className="text-sm md:text-base uppercase tracking-[0.3em] font-serif border-y border-white/40 py-1 px-4">
            Schweighouse-sur-Moder
            </span>
            <BambooIcon className="w-8 h-8 opacity-80" />
        </div>
      </div>
      
      <h1 className="font-script text-6xl md:text-8xl lg:text-9xl text-[#fdfbf7] mb-6 drop-shadow-xl animate-fadeInUp">
        Villa de Jade
      </h1>
      
      <p className="font-serif text-xl md:text-3xl text-stone-100 mb-10 italic font-light max-w-2xl mx-auto leading-relaxed animate-fadeInUp delay-100">
        "L'élégance de la cuisine vietnamienne dans un cadre apaisant"
      </p>
      
      <div className="flex flex-col sm:flex-row gap-6 justify-center animate-fadeInUp delay-200">
        <a href="#menu" className="group px-10 py-4 bg-white/90 hover:bg-white text-jade-dark rounded-full font-serif text-lg font-bold transition-all shadow-xl hover:shadow-2xl flex items-center justify-center gap-3 border border-white">
          <UtensilsCrossed size={20} className="text-lotus-pink" />
          Découvrir la Carte
        </a>
      </div>
    </div>
    
    <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-[#fdfbf7] to-transparent"></div>
  </div>
);

const MenuSection = () => {
  const [activeCategory, setActiveCategory] = useState("vietnamien");
  const currentCategory = menuCategories.find(c => c.id === activeCategory);

  return (
    <div id="menu" className="bg-texture-paper min-h-screen relative pt-12 pb-24">
      {/* Decorative Lotus Background */}
      <div className="absolute top-20 right-0 opacity-5 pointer-events-none">
         <Flower2 size={400} />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center mb-16">
          <div className="flex justify-center mb-4">
             <Sprout className="text-jade-dark w-8 h-8" />
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-jade-dark mb-4">La Carte</h2>
          <div className="w-32 h-1 bg-gradient-to-r from-transparent via-lotus-pink to-transparent mx-auto rounded-full mb-6"></div>
          <p className="text-stone-600 font-serif italic text-lg">
            Cuisine faite maison, saveurs authentiques.
          </p>
        </div>

        {/* Categories Navigation - Stylized */}
        <div className="flex flex-wrap justify-center gap-4 mb-16 border-b border-stone-200/60 pb-8">
          {menuCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`group flex flex-col items-center gap-2 px-6 py-3 rounded-lg transition-all duration-300 ${
                activeCategory === cat.id
                  ? 'text-jade-dark'
                  : 'text-stone-400 hover:text-jade-dark/70'
              }`}
            >
              <div className={`p-3 rounded-full transition-all duration-300 border-2 ${
                  activeCategory === cat.id ? 'bg-jade-dark text-white border-jade-dark shadow-lg scale-110' : 'bg-transparent border-stone-200 group-hover:border-jade-dark/50'
              }`}>
                {cat.icon}
              </div>
              <span className={`font-serif font-bold text-lg ${activeCategory === cat.id ? 'menu-underline' : ''}`}>
                {cat.title}
              </span>
            </button>
          ))}
        </div>

        {/* Paper Menu Effect */}
        <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-[0_4px_20px_-5px_rgba(0,0,0,0.1)] border border-stone-100 p-8 md:p-12 animate-fadeIn min-h-[500px]">
          {currentCategory.subsections.map((sub, idx) => (
            <div key={idx} className="mb-12 last:mb-0">
              
              {/* Section Title - Script Font like the Menu */}
              <div className="text-center mb-10 relative">
                <h3 className="font-script text-4xl md:text-5xl text-jade-dark inline-block px-8 relative z-10 bg-white/0">
                  {sub.title}
                </h3>
                {/* Decorative lines around title */}
                <div className="absolute top-1/2 left-0 w-full h-[1px] bg-jade-dark/20 -z-0"></div>
              </div>
              
              <div className="grid lg:grid-cols-2 gap-x-16 gap-y-6">
                {sub.items.map((item) => (
                  <div key={item.id} className="group relative">
                    <div className="flex items-baseline justify-between mb-1">
                      <div className="flex-1 pr-4 relative overflow-hidden">
                        <h5 className="font-serif font-bold text-lg text-stone-800 group-hover:text-lotus-pink transition-colors truncate">
                           <span className="text-xs font-sans text-stone-400 mr-2 border border-stone-300 rounded px-1.5 py-0.5 inline-block align-middle transform -translate-y-0.5">#{item.id}</span>
                           {item.name}
                        </h5>
                        <div className="absolute bottom-1.5 left-0 w-full border-b-2 border-dotted border-stone-300 -z-10 translate-y-1"></div>
                      </div>
                      
                      <span className="font-serif font-bold text-lg text-jade-dark whitespace-nowrap bg-white/80 pl-2">
                        {item.price}
                      </span>
                    </div>
                    
                    {item.desc && (
                      <p className="font-body text-stone-500 text-sm italic pl-10 leading-relaxed opacity-80">
                        {item.desc}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
            <div className="inline-block p-6 border border-jade-dark/30 rounded-lg bg-[#fdfbf7]">
                <p className="text-stone-600 font-serif italic mb-2">
                    " Tous nos plats sont préparés à la commande pour garantir leur fraîcheur. "
                </p>
                <div className="flex items-center justify-center gap-2 text-jade-dark font-bold mt-2">
                    <Phone size={18} />
                    <span>Réservation au {restaurantData.phone}</span>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

const InfoSection = () => (
  <div id="infos" className="bg-[#1a4c30] text-[#fdfbf7] py-20 relative overflow-hidden">
    {/* Texture Overlay */}
    <div className="absolute inset-0 opacity-10" style={{backgroundImage: 'url("https://www.transparenttextures.com/patterns/cubes.png")'}}></div>

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="grid lg:grid-cols-3 gap-12 text-center lg:text-left">
        
        {/* Contact */}
        <div className="flex flex-col items-center lg:items-start space-y-6">
          <div className="w-16 h-16 bg-[#fdfbf7]/10 rounded-full flex items-center justify-center mb-2">
            <MapPin className="text-lotus-pink w-8 h-8" />
          </div>
          <h3 className="font-serif text-2xl font-bold">Adresse</h3>
          <div className="space-y-4 font-body text-lg text-stone-200">
            <p className="leading-relaxed border-l-2 border-lotus-pink pl-4">
              {restaurantData.address}
            </p>
            <div className="pt-4 flex flex-col gap-3 items-center lg:items-start">
              <a href={`tel:${restaurantData.phone.replace(/ /g, '')}`} className="flex items-center gap-3 hover:text-lotus-pink transition-colors">
                <Phone size={20} /> <span className="font-bold">{restaurantData.phone}</span>
              </a>
              <a href={restaurantData.facebook} target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-lotus-pink transition-colors">
                <Facebook size={20} /> <span>Villa de Jade</span>
              </a>
            </div>
          </div>
        </div>

        {/* Center Logo/Visual */}
        <div className="flex flex-col items-center justify-center space-y-6 order-first lg:order-none py-8 lg:py-0 border-b lg:border-b-0 lg:border-x border-white/10">
             <div className="relative w-32 h-32 flex items-center justify-center">
                <div className="absolute inset-0 border-2 border-white/20 rounded-full animate-spin-slow" style={{animationDuration: '20s'}}></div>
                <Flower2 className="w-20 h-20 text-[#fdfbf7]" strokeWidth={1} />
             </div>
             <div className="text-center">
                 <h4 className="font-script text-4xl mb-2">Villa de Jade</h4>
                 <p className="text-xs uppercase tracking-[0.2em] opacity-70">Restaurant Traditionnel</p>
             </div>
        </div>

        {/* Hours */}
        <div className="flex flex-col items-center lg:items-start space-y-6">
           <div className="w-16 h-16 bg-[#fdfbf7]/10 rounded-full flex items-center justify-center mb-2">
            <Clock className="text-lotus-pink w-8 h-8" />
          </div>
          <h3 className="font-serif text-2xl font-bold">Horaires d'ouverture</h3>
          <div className="w-full max-w-sm bg-[#fdfbf7]/5 p-6 rounded-lg font-body">
            {restaurantData.hours.map((h, idx) => (
              <div key={idx} className="flex justify-between items-start text-sm border-b border-white/10 pb-2 mb-2 last:mb-0 last:border-0 last:pb-0">
                <span className="font-bold text-[#fdfbf7] w-24">{h.day}</span>
                <div className="text-right text-stone-300 flex-1">
                  {h.status ? (
                    <span className="text-lotus-pink font-bold">{h.status}</span>
                  ) : (
                    <div className="flex flex-col">
                      <span>{h.lunch}</span>
                      <span>{h.dinner}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  </div>
);

const Footer = () => (
  <footer className="bg-[#123522] text-stone-400 py-8 border-t border-white/5 font-body">
    <div className="max-w-7xl mx-auto px-4 text-center">
      <div className="flex justify-center gap-4 mb-4">
         <Flower2 size={16} />
         <span className="text-xs uppercase tracking-widest">Villa de Jade</span>
         <Flower2 size={16} />
      </div>
      <p className="text-xs opacity-60">
        &copy; {new Date().getFullYear()} Villa de Jade. Tous droits réservés. <br/>
        L'abus d'alcool est dangereux pour la santé, à consommer avec modération.
      </p>
    </div>
  </footer>
);

const App = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
    return () => {
      document.documentElement.style.scrollBehavior = 'auto';
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#fdfbf7] font-body text-stone-800 selection:bg-lotus-pink selection:text-white">
      <GlobalStyles />
      <Navigation 
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
      />
      
      <main>
        <Hero />
        <MenuSection />
        <InfoSection />
      </main>

      <Footer />
    </div>
  );
};

export default App;
