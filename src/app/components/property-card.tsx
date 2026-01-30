"use client";

import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Square } from "lucide-react";
import { PriceDisplay } from "./price-display";

export interface Property {
  id: number;
  title: string;
  priceTHB: number;
  area: number;
  imageUrl: string;
  location: string;
}

interface PropertyCardProps {
  property: Property;
}

export function PropertyCard({ property }: PropertyCardProps) {
  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const target = e.target as HTMLImageElement;
    target.style.display = "none";
  };

  return (
    <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 h-full flex flex-col border border-gray-200">
      <div className="relative h-[150px] w-full bg-gradient-to-br from-blue-50 to-gray-100">
        <img
          src={property.imageUrl}
          alt={property.title}
          className="w-full h-full object-cover"
          onError={handleImageError}
        />
      </div>

      <CardContent className="p-5 flex-1 flex flex-col">
        <h3 className="font-bold text-lg mb-3 line-clamp-2 min-h-[3rem] text-gray-900">
          {property.title}
        </h3>

        <div className="flex items-start gap-2 mb-4">
          <MapPin className="h-4 w-4 text-gray-500 mt-0.5 flex-shrink-0" />
          <span className="text-sm text-gray-600 line-clamp-1">
            {property.location}
          </span>
        </div>

        <div className="pt-4 border-t border-gray-100 mt-auto space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Цена:</span>
            <PriceDisplay
              amount={property.priceTHB}
              className="text-lg font-bold text-blue-700"
            />
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Площадь:</span>
            <div className="flex items-center gap-2">
              <Square className="h-4 w-4 text-gray-500" />
              <span className="text-sm font-semibold text-gray-900">
                {property.area.toLocaleString("ru-RU")} м²
              </span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
