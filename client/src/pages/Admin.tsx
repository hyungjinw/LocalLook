import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import AdminLogin from "@/components/AdminLogin";
import AdminDashboard from "@/components/AdminDashboard";

interface Evaluation {
  id: number;
  isUseful: boolean;
  feedback: string;
  createdAt: string;
}

export default function Admin() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const { data: evaluations = [], isLoading } = useQuery<Evaluation[]>({
    queryKey: ['/api/evaluations'],
    queryFn: async () => {
      const response = await fetch('/api/evaluations');
      if (!response.ok) throw new Error('Failed to fetch evaluations');
      return response.json();
    },
    enabled: isLoggedIn,
  });

  if (!isLoggedIn) {
    return <AdminLogin onLogin={() => setIsLoggedIn(true)} />;
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">로딩 중...</p>
      </div>
    );
  }

  return (
    <AdminDashboard
      evaluations={evaluations}
      onLogout={() => setIsLoggedIn(false)}
    />
  );
}
