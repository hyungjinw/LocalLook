import AdminDashboard from '../AdminDashboard';

export default function AdminDashboardExample() {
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
  ];

  return (
    <AdminDashboard 
      evaluations={mockEvaluations} 
      onLogout={() => console.log('Logout clicked')} 
    />
  );
}
