import HeroSection from "@/components/HeroSection";
import CountryCard from "@/components/CountryCard";
import ClothingPhotoCard from "@/components/ClothingPhotoCard";
import EvaluationForm from "@/components/EvaluationForm";
import ThemeToggle from "@/components/ThemeToggle";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Shield } from "lucide-react";

export default function Home() {
  //todo: remove mock functionality - countries will come from API
  const countries = [
    { country: "일본", city: "도쿄", flag: "🇯🇵", temperature: 23, condition: "맑음" },
    { country: "프랑스", city: "파리", flag: "🇫🇷", temperature: 18, condition: "흐림" },
    { country: "미국", city: "뉴욕", flag: "🇺🇸", temperature: 15, condition: "비" },
    { country: "영국", city: "런던", flag: "🇬🇧", temperature: 12, condition: "안개" },
    { country: "이탈리아", city: "로마", flag: "🇮🇹", temperature: 25, condition: "맑음" },
    { country: "스페인", city: "바르셀로나", flag: "🇪🇸", temperature: 27, condition: "맑음" },
  ];

  //todo: remove mock functionality - photos will come from API
  const photos = [
    { id: "1", imageUrl: "", country: "일본", city: "도쿄", temperature: 23, likes: 142, comments: 8, username: "traveler_tokyo" },
    { id: "2", imageUrl: "", country: "프랑스", city: "파리", temperature: 18, likes: 89, comments: 12, username: "paris_style" },
    { id: "3", imageUrl: "", country: "미국", city: "뉴욕", temperature: 15, likes: 203, comments: 24, username: "ny_fashion" },
    { id: "4", imageUrl: "", country: "영국", city: "런던", temperature: 12, likes: 156, comments: 15, username: "london_looks" },
    { id: "5", imageUrl: "", country: "이탈리아", city: "로마", temperature: 25, likes: 178, comments: 19, username: "roma_chic" },
    { id: "6", imageUrl: "", country: "스페인", city: "바르셀로나", temperature: 27, likes: 134, comments: 10, username: "bcn_vibes" },
    { id: "7", imageUrl: "", country: "일본", city: "오사카", temperature: 22, likes: 167, comments: 14, username: "osaka_street" },
    { id: "8", imageUrl: "", country: "프랑스", city: "니스", temperature: 24, likes: 145, comments: 11, username: "nice_fashion" },
  ];

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
            현지인 옷차림
          </h1>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link href="/admin">
              <Button variant="ghost" size="sm" data-testid="link-admin">
                <Shield className="h-4 w-4 mr-2" />
                관리자
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <HeroSection />

      <section id="countries" className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">나라별 현지 기온</h2>
            <p className="text-muted-foreground">
              실시간 기온 정보와 함께 현지 옷차림을 확인하세요
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {countries.map((country, index) => (
              <CountryCard
                key={index}
                {...country}
                onClick={() => console.log('Country clicked:', country.country)}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">실시간 현지 옷차림</h2>
            <p className="text-muted-foreground">
              전 세계 여행자들이 공유한 생생한 현지 패션
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
            {photos.map((photo) => (
              <ClothingPhotoCard key={photo.id} {...photo} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <EvaluationForm />
          </div>
        </div>
      </section>

      <footer className="border-t py-8 bg-background">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© 2024 현지인 옷차림 확인. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
