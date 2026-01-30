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
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-10 animate-slide-up">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            Премиум недвижимость в Таиланде
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Эксклюзивная подборка объектов недвижимости. Цены указаны в тайских
            батах с автоматической конвертацией в выбранную валюту.
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <div className="px-4 py-2 bg-primary-50 text-primary-700 rounded-lg text-sm font-medium">
              🏠 {PROPERTIES.length} объектов
            </div>
            <div className="px-4 py-2 bg-success-50 text-success-700 rounded-lg text-sm font-medium">
              💰 Цены в THB
            </div>
            <div className="px-4 py-2 bg-warning-50 text-warning-700 rounded-lg text-sm font-medium">
              📍 4 города Таиланда
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {PROPERTIES.map((property) => (
            <div
              key={property.id}
              className="animate-fade-in"
              style={{ animationDelay: `${property.id * 100}ms` }}
            >
              <PropertyCard property={property} />
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-6 bg-white rounded-xl p-6 shadow-card">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary-600">฿</div>
              <div className="text-sm text-gray-600">Тайский бат</div>
            </div>
            <div className="h-8 w-px bg-gray-200"></div>
            <div className="text-center">
              <div className="text-2xl font-bold text-success-600">$</div>
              <div className="text-sm text-gray-600">Доллар США</div>
            </div>
            <div className="h-8 w-px bg-gray-200"></div>
            <div className="text-center">
              <div className="text-2xl font-bold text-warning-600">€</div>
              <div className="text-sm text-gray-600">Евро</div>
            </div>
            <div className="h-8 w-px bg-gray-200"></div>
            <div className="text-center">
              <div className="text-2xl font-bold text-accent-600">₽</div>
              <div className="text-sm text-gray-600">Российский рубль</div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
