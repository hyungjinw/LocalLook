import { useState } from "react";
import AdminLogin from "@/components/AdminLogin";
import AdminDashboard from "@/components/AdminDashboard";

export default function Admin() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  //todo: remove mock functionality - evaluations will come from API
  const mockEvaluations = [
    {
      id: 1,
      isUseful: true,
      feedback: "사진이 너무 유용했어요! 실제로 어떤 옷을 입어야 할지 감이 왔습니다.",
      createdAt: new Date().toISOString()
    },
    {
      id: 2,
      isUseful: false,
      feedback: "더 많은 나라를 추가해주세요",
      createdAt: new Date(Date.now() - 3600000).toISOString()
    },
    {
      id: 3,
      isUseful: true,
      feedback: "",
      createdAt: new Date(Date.now() - 7200000).toISOString()
    },
  ];

  if (!isLoggedIn) {
    return <AdminLogin onLogin={() => setIsLoggedIn(true)} />;
  }

  return (
    <AdminDashboard
      evaluations={mockEvaluations}
      onLogout={() => setIsLoggedIn(false)}
    />
  );
}
