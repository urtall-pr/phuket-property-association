import { Header } from "./components/header";
import { Property, PropertyCard } from "./components/property-card";

const PROPERTIES: Property[] = [
  {
    id: 1,
    title: "Вилла с видом на океан в Паттайе",
    priceTHB: 12500000,
    area: 350,
    imageUrl: "/assets/villa-pattaya.jpg",
    location: "Паттайя, провинция Чонбури",
  },
  {
    id: 2,
    title: "Апартаменты в центре Бангкока",
    priceTHB: 8500000,
    area: 120,
    imageUrl: "/assets/apartment-bangkok.jpg",
    location: "Бангкок, район Силом",
  },
  {
    id: 3,
    title: "Кондо на Пхукете у пляжа",
    priceTHB: 6500000,
    area: 85,
    imageUrl: "/assets/condo-phuket.jpg",
    location: "Пхукет, пляж Карон",
  },
  {
    id: 4,
    title: "Таунхаус в Чиангмае",
    priceTHB: 9500000,
    area: 220,
    imageUrl: "/assets/townhouse-chiangmai.jpg",
    location: "Чиангмай, район Старого города",
  },
  {
    id: 5,
    title: "Пентхаус в Самуи",
    priceTHB: 18500000,
    area: 280,
    imageUrl: "/assets/penthouse-samui.jpg",
    location: "Самуи, пляж Чавенг",
  },
  {
    id: 6,
    title: "Студия в Бангкоке",
    priceTHB: 3200000,
    area: 45,
    imageUrl: "/assets/studio-bangkok.jpg",
    location: "Бангкок, район Асок",
  },
  {
    id: 7,
    title: "Вилла с бассейном в Хуахине",
    priceTHB: 21500000,
    area: 420,
    imageUrl: "/assets/villa-huahin.jpg",
    location: "Хуахин, пляжный район",
  },
  {
    id: 8,
    title: "Апартаменты бизнес-класса",
    priceTHB: 12500000,
    area: 180,
    imageUrl: "/assets/business-apartment.jpg",
    location: "Бангкок, район Тонг Ло",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-6xl mx-auto px-3 sm:px-4 lg:px-6 py-6">
        <div className="text-center mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
            Недвижимость в Таиланде
          </h1>
          <p className="text-gray-600 text-sm sm:text-base">
            {PROPERTIES.length} объектов • Цены в тайских батах
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
          {PROPERTIES.map((property) => (
            <div key={property.id} className="flex justify-center">
              <div className="w-full max-w-[260px] sm:max-w-none">
                <PropertyCard property={property} />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <div className="inline-flex flex-wrap justify-center items-center gap-4 sm:gap-6 bg-white rounded-lg sm:rounded-xl p-4 sm:p-6 shadow-md">
            <div className="text-center">
              <div className="text-xl sm:text-2xl font-bold text-gray-900">
                ฿
              </div>
              <div className="text-xs sm:text-sm text-gray-600">
                Тайский бат
              </div>
            </div>
            <div className="h-6 sm:h-8 w-px bg-gray-200"></div>
            <div className="text-center">
              <div className="text-xl sm:text-2xl font-bold text-gray-900">
                $
              </div>
              <div className="text-xs sm:text-sm text-gray-600">Доллар США</div>
            </div>
            <div className="h-6 sm:h-8 w-px bg-gray-200"></div>
            <div className="text-center">
              <div className="text-xl sm:text-2xl font-bold text-gray-900">
                €
              </div>
              <div className="text-xs sm:text-sm text-gray-600">Евро</div>
            </div>
            <div className="h-6 sm:h-8 w-px bg-gray-200"></div>
            <div className="text-center">
              <div className="text-xl sm:text-2xl font-bold text-gray-900">
                ₽
              </div>
              <div className="text-xs sm:text-sm text-gray-600">
                Российский рубль
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
