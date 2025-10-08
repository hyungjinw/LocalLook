import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function HeroSection() {
  const handleExplore = () => {
    console.log('Explore countries clicked');
    const element = document.getElementById('countries');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-chart-2/10 to-chart-3/20" />
      
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(168,85,247,0.15),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(236,72,153,0.15),transparent_50%)]" />
      
      <div className="container relative z-10 mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto space-y-8">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight">
            <span className="bg-gradient-to-r from-primary via-chart-2 to-chart-3 bg-clip-text text-transparent">
              전 세계 현지인
            </span>
            <br />
            <span className="text-foreground">실시간 옷차림 체크</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            여행 전 궁금했던 현지 날씨와 옷차림을 한 번에!
            <br className="hidden md:block" />
            실제 현지인들의 패션을 확인하고 완벽하게 준비하세요
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Button 
              size="lg" 
              className="rounded-full px-8 text-base"
              onClick={handleExplore}
              data-testid="button-explore"
            >
              나라별 옷차림 보기
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="rounded-full px-8 text-base backdrop-blur-sm"
              data-testid="button-how-it-works"
            >
              서비스 소개
            </Button>
          </div>
          
          <div className="flex flex-wrap justify-center gap-6 pt-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🌍</span>
              <span>30+ 나라</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">🌡️</span>
              <span>실시간 기온</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">📸</span>
              <span>실제 현지 사진</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
