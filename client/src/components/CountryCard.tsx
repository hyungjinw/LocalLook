import { Card } from "@/components/ui/card";
import { Thermometer } from "lucide-react";

interface CountryCardProps {
  country: string;
  city: string;
  flag: string;
  temperature: number;
  condition: string;
  onClick?: () => void;
}

export default function CountryCard({ country, city, flag, temperature, condition, onClick }: CountryCardProps) {
  const getTempColor = (temp: number) => {
    if (temp < 10) return "text-blue-500";
    if (temp < 25) return "text-chart-3";
    return "text-orange-500";
  };

  return (
    <Card 
      className="overflow-hidden hover-elevate active-elevate-2 cursor-pointer transition-all duration-200"
      onClick={onClick}
      data-testid={`card-country-${country.toLowerCase()}`}
    >
      <div className="p-6 space-y-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <span className="text-4xl">{flag}</span>
            <div>
              <h3 className="font-semibold text-lg">{country}</h3>
              <p className="text-sm text-muted-foreground">{city}</p>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-2 pt-2">
          <Thermometer className={`h-5 w-5 ${getTempColor(temperature)}`} />
          <span className={`text-2xl font-bold ${getTempColor(temperature)}`}>
            {temperature}°C
          </span>
          <span className="text-sm text-muted-foreground ml-auto">{condition}</span>
        </div>
      </div>
    </Card>
  );
}
