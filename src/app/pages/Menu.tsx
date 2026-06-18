import { Link } from "react-router";
import { images } from "../config/images";
import { Beer, UtensilsCrossed, Beef, ArrowRight } from "lucide-react";
import { OrderPolicyCard } from "../components/OrderPolicyCard";

export function Menu() {
  const drinks = {
    beers: [
      { name: "Heineken", price: "R30", description: "Premium lager" },
      { name: "Castle Lite", price: "R25", description: "Light & refreshing" },
      { name: "Black Label", price: "R20", description: "Classic choice" },
      { name: "Carling Black Label", price: "R20", description: "Smooth lager" },
      { name: "Castle Lager", price: "R22", description: "South Africa's favourite traditional lager" },
      { name: "Amstel Lager", price: "R24", description: "Smooth, balanced taste" },
      { name: "Windhoek Lager", price: "R28", description: "Pure, crisp premium lager" },
      { name: "Hansa Pilsener", price: "R22", description: "Bold pilsener flavour" },
      { name: "Stella Artois", price: "R32", description: "Premium European lager" },
    ],
    ciders: [
      { name: "Savanna Dry", price: "R28", description: "Crisp apple cider" },
      { name: "Savanna Light", price: "R28", description: "Light & refreshing" },
      { name: "Savanna Dark", price: "R30", description: "Rich, full-bodied cider" },
      { name: "Savanna Non-Alcoholic", price: "R25", description: "Alcohol-free refreshment" },
      { name: "Hunter's Dry", price: "R25", description: "Classic cider" },
      { name: "Hunter's Gold", price: "R25", description: "Smooth & slightly sweet" },
      { name: "Hunter's Extreme", price: "R30", description: "Bold and strong cider" },
      { name: "Bernini Classic", price: "R28", description: "Smooth sparkling cider" },
      { name: "Bernini Blush", price: "R28", description: "Fruity and refreshing" },
    ],
    spirits: [
      { name: "J&B Whisky", price: "R35", description: "Smooth blended whisky" },
      { name: "Johnnie Walker Red Label", price: "R40", description: "Bold & vibrant" },
      { name: "Johnnie Walker Black Label", price: "R55", description: "Rich & premium whisky" },
      { name: "Smirnoff Vodka", price: "R30", description: "Clean & crisp" },
      { name: "Absolut Vodka", price: "R45", description: "Premium smooth vodka" },
      { name: "Captain Morgan Spiced Rum", price: "R35", description: "Warm & spiced" },
      { name: "Bacardi Rum", price: "R40", description: "Light & smooth rum" },
      { name: "Jameson Irish Whiskey", price: "R50", description: "Triple-distilled smoothness" },
      { name: "Gordon's Gin", price: "R30", description: "Classic London dry gin" },
      { name: "Tanqueray Gin", price: "R45", description: "Premium botanical gin" },
    ]
  };

  const food = {
    braai: [
      { name: "Boerewors", price: "R45", description: "Traditional sausage" },
      { name: "Beef Steak", price: "R80", description: "Premium cut" },
      { name: "Chicken Pieces", price: "R50", description: "Marinated & grilled" },
      { name: "Pork Chops", price: "R60", description: "Flame-grilled" },
      { name: "Lamb Chops", price: "R90", description: "Tender & juicy" },
    ],
    platters: [
      { name: "Mixed Meat Platter", price: "R250", description: "Serves 2-3 people. Includes pap & salad" },
      { name: "Chicken Platter", price: "R180", description: "Serves 2 people. With sides" },
      { name: "Braai Pack", price: "R350", description: "Serves 4 people. Mixed meats, pap, salad" },
    ],
    sides: [
      { name: "Pap & Sauce", price: "R25", description: "Traditional maize porridge" },
      { name: "Chakalaka", price: "R20", description: "Spicy vegetable relish" },
      { name: "Green Salad", price: "R20", description: "Fresh & crisp" },
      { name: "Chips", price: "R25", description: "Crispy fries" },
    ]
  };

  const butchery = [
    { name: "Beef (per kg)", price: "R120", description: "Various cuts available" },
    { name: "Chicken (per kg)", price: "R65", description: "Fresh whole chicken" },
    { name: "Pork (per kg)", price: "R85", description: "Quality cuts" },
    { name: "Lamb (per kg)", price: "R140", description: "Premium lamb" },
    { name: "Boerewors (per kg)", price: "R90", description: "Traditional sausage" },
    { name: "Mince (per kg)", price: "R80", description: "Fresh beef mince" },
  ];

  return (
    <div className="bg-neutral-950">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center">
        <div className="absolute inset-0">
          <img 
            src={images.food.meatPlatter}
            alt="Menu"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/60" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Our <span className="text-amber-400">Menu</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl">
            Delicious food and refreshing drinks at affordable prices
          </p>
          <div className="mt-8">
            <Link
              to="/order-kotas"
              className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-6 py-3 font-semibold text-black transition-colors hover:bg-amber-400"
            >
              Order Kotas Online
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Images */}
      <section className="py-12 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="relative h-64 rounded-lg overflow-hidden group">
              <img 
                src={images.drinks.beerBottles}
                alt="Drinks"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              <div className="absolute bottom-4 left-4">
                <Beer className="w-8 h-8 text-amber-400 mb-2" />
                <h3 className="text-xl font-bold text-white">Premium Drinks</h3>
              </div>
            </div>
            <div className="relative h-64 rounded-lg overflow-hidden group">
              <img 
                src={images.food.braaiGrilling}
                alt="Braai"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              <div className="absolute bottom-4 left-4">
                <UtensilsCrossed className="w-8 h-8 text-amber-400 mb-2" />
                <h3 className="text-xl font-bold text-white">Chisanyama</h3>
              </div>
            </div>
            <div className="relative h-64 rounded-lg overflow-hidden group">
              <img 
                src={images.butchery.meatDisplay}
                alt="Butchery"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              <div className="absolute bottom-4 left-4">
                <Beef className="w-8 h-8 text-amber-400 mb-2" />
                <h3 className="text-xl font-bold text-white">Butchery</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-neutral-900 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr] lg:items-center">
            <div className="rounded-[1.75rem] border border-amber-600/20 bg-neutral-800 p-8">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-amber-300">Order Kotas</p>
              <h2 className="text-3xl font-bold text-white md:text-4xl">Skip the queue and order your kota online.</h2>
              <p className="mt-4 max-w-2xl text-gray-400">
                We are taking online orders for kotas only right now. Choose your favourite kota, place your order, and collect it at Maphaphela Lounge.
              </p>
              <div className="mt-6">
                <Link
                  to="/order-kotas"
                  className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-6 py-3 font-semibold text-black transition-colors hover:bg-amber-400"
                >
                  Go to Order Kotas
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
            <OrderPolicyCard />
          </div>
        </div>
      </section>

      {/* Drinks Menu */}
      <section className="py-20 bg-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <Beer className="w-10 h-10 text-amber-400" />
              <h2 className="text-3xl md:text-4xl font-bold text-white">Drinks Menu</h2>
            </div>
            <p className="text-gray-400">Refreshing beverages at affordable prices</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Beers */}
            <div className="bg-neutral-800 rounded-lg p-8 border border-amber-600/20">
              <h3 className="text-2xl font-bold text-amber-400 mb-6">Beers (South African Favourites)</h3>
              <div className="space-y-4">
                {drinks.beers.map((item) => (
                  <div key={item.name} className="border-b border-neutral-700 pb-4 last:border-0">
                    <div className="flex justify-between items-start mb-1">
                      <h4 className="font-semibold text-white">{item.name}</h4>
                      <span className="text-amber-400 font-bold">{item.price}</span>
                    </div>
                    <p className="text-sm text-gray-400">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Ciders */}
            <div className="bg-neutral-800 rounded-lg p-8 border border-amber-600/20">
              <h3 className="text-2xl font-bold text-amber-400 mb-6">Ciders</h3>
              <div className="space-y-4">
                {drinks.ciders.map((item) => (
                  <div key={item.name} className="border-b border-neutral-700 pb-4 last:border-0">
                    <div className="flex justify-between items-start mb-1">
                      <h4 className="font-semibold text-white">{item.name}</h4>
                      <span className="text-amber-400 font-bold">{item.price}</span>
                    </div>
                    <p className="text-sm text-gray-400">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Spirits */}
            <div className="bg-neutral-800 rounded-lg p-8 border border-amber-600/20">
              <h3 className="text-2xl font-bold text-amber-400 mb-6">Spirits (Per Tot)</h3>
              <div className="space-y-4">
                {drinks.spirits.map((item) => (
                  <div key={item.name} className="border-b border-neutral-700 pb-4 last:border-0">
                    <div className="flex justify-between items-start mb-1">
                      <h4 className="font-semibold text-white">{item.name}</h4>
                      <span className="text-amber-400 font-bold">{item.price}</span>
                    </div>
                    <p className="text-sm text-gray-400">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Food Menu */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <UtensilsCrossed className="w-10 h-10 text-amber-400" />
              <h2 className="text-3xl md:text-4xl font-bold text-white">Food Menu</h2>
            </div>
            <p className="text-gray-400">Fresh, delicious meals and authentic braai</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            {/* Braai/Chisanyama */}
            <div className="bg-neutral-900 rounded-lg p-8 border border-amber-600/20">
              <h3 className="text-2xl font-bold text-amber-400 mb-6">Braai / Chisanyama</h3>
              <div className="space-y-4">
                {food.braai.map((item) => (
                  <div key={item.name} className="border-b border-neutral-800 pb-4 last:border-0">
                    <div className="flex justify-between items-start mb-1">
                      <h4 className="font-semibold text-white">{item.name}</h4>
                      <span className="text-amber-400 font-bold">{item.price}</span>
                    </div>
                    <p className="text-sm text-gray-400">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Platters */}
            <div className="bg-neutral-900 rounded-lg p-8 border border-amber-600/20">
              <h3 className="text-2xl font-bold text-amber-400 mb-6">Platters</h3>
              <div className="space-y-4">
                {food.platters.map((item) => (
                  <div key={item.name} className="border-b border-neutral-800 pb-4 last:border-0">
                    <div className="flex justify-between items-start mb-1">
                      <h4 className="font-semibold text-white">{item.name}</h4>
                      <span className="text-amber-400 font-bold">{item.price}</span>
                    </div>
                    <p className="text-sm text-gray-400">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Sides */}
            <div className="bg-neutral-900 rounded-lg p-8 border border-amber-600/20">
              <h3 className="text-2xl font-bold text-amber-400 mb-6">Sides</h3>
              <div className="space-y-4">
                {food.sides.map((item) => (
                  <div key={item.name} className="border-b border-neutral-800 pb-4 last:border-0">
                    <div className="flex justify-between items-start mb-1">
                      <h4 className="font-semibold text-white">{item.name}</h4>
                      <span className="text-amber-400 font-bold">{item.price}</span>
                    </div>
                    <p className="text-sm text-gray-400">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Food Image */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <img 
              src={images.food.africanPlatter}
              alt="African platter"
              className="w-full h-80 object-cover rounded-lg"
            />
            <img 
              src={images.food.grilledSausage}
              alt="Grilled meat"
              className="w-full h-80 object-cover rounded-lg"
            />
          </div>
        </div>
      </section>

      {/* Butchery Menu */}
      <section className="py-20 bg-neutral-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <Beef className="w-10 h-10 text-amber-400" />
              <h2 className="text-3xl md:text-4xl font-bold text-white">Butchery</h2>
            </div>
            <p className="text-gray-400">Fresh, quality meats at affordable prices</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            <div className="bg-neutral-800 rounded-lg p-8 border border-amber-600/20">
              <h3 className="text-2xl font-bold text-amber-400 mb-6">Meat Cuts</h3>
              <div className="space-y-4">
                {butchery.map((item) => (
                  <div key={item.name} className="border-b border-neutral-700 pb-4 last:border-0">
                    <div className="flex justify-between items-start mb-1">
                      <h4 className="font-semibold text-white">{item.name}</h4>
                      <span className="text-amber-400 font-bold">{item.price}</span>
                    </div>
                    <p className="text-sm text-gray-400">{item.description}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8 p-4 bg-amber-500/10 border border-amber-600/30 rounded-lg">
                <p className="text-sm text-amber-400">
                  <strong>Note:</strong> All meats are fresh daily. Special cuts available on request.
                </p>
              </div>
            </div>

            <div>
              <img 
                src={images.butchery.rawBeef}
                alt="Quality meat"
                className="w-full h-full object-cover rounded-lg mb-6"
              />
              <div className="bg-neutral-800 rounded-lg p-6 border border-amber-600/20">
                <h4 className="text-xl font-bold text-white mb-3">Why Choose Our Butchery?</h4>
                <ul className="space-y-2 text-gray-400">
                  <li className="flex items-start gap-2">
                    <span className="text-amber-400 mt-1">•</span>
                    <span>Fresh meat delivered daily</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-amber-400 mt-1">•</span>
                    <span>Competitive prices for the community</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-amber-400 mt-1">•</span>
                    <span>Various cuts and sizes available</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-amber-400 mt-1">•</span>
                    <span>Perfect for home cooking or our chisanyama</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Note about prices */}
      <section className="py-12 bg-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400 text-sm">
            * Prices are subject to change. Please call us for the latest menu and pricing information.
          </p>
          <p className="text-amber-400 font-semibold mt-2">
            Call us: 067 290 8013
          </p>
        </div>
      </section>
    </div>
  );
}
