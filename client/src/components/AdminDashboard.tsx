import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LogOut, ThumbsUp, ThumbsDown } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface Evaluation {
  id: number;
  isUseful: boolean;
  feedback: string;
  createdAt: string;
}

interface AdminDashboardProps {
  evaluations: Evaluation[];
  onLogout: () => void;
}

export default function AdminDashboard({ evaluations, onLogout }: AdminDashboardProps) {
  const usefulCount = evaluations.filter(e => e.isUseful).length;
  const notUsefulCount = evaluations.filter(e => !e.isUseful).length;

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b sticky top-0 bg-background/95 backdrop-blur-sm z-10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold">관리자 대시보드</h1>
          <Button
            variant="outline"
            onClick={onLogout}
            data-testid="button-logout"
          >
            <LogOut className="h-4 w-4 mr-2" />
            로그아웃
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="p-6">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">전체 평가</p>
              <p className="text-3xl font-bold" data-testid="text-total-evaluations">
                {evaluations.length}
              </p>
            </div>
          </Card>

          <Card className="p-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <ThumbsUp className="h-4 w-4" />
                <span>유용해요</span>
              </div>
              <p className="text-3xl font-bold text-chart-3" data-testid="text-useful-count">
                {usefulCount}
              </p>
            </div>
          </Card>

          <Card className="p-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <ThumbsDown className="h-4 w-4" />
                <span>유용하지 않아요</span>
              </div>
              <p className="text-3xl font-bold text-orange-500" data-testid="text-not-useful-count">
                {notUsefulCount}
              </p>
            </div>
          </Card>
        </div>

        <Card>
          <div className="p-6">
            <h2 className="text-xl font-semibold mb-4">제출된 평가 목록</h2>
            
            {evaluations.length === 0 ? (
              <p className="text-center py-8 text-muted-foreground" data-testid="text-no-evaluations">
                아직 제출된 평가가 없습니다
              </p>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[100px]">ID</TableHead>
                      <TableHead>평가</TableHead>
                      <TableHead>피드백</TableHead>
                      <TableHead>제출일시</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {evaluations.map((evaluation) => (
                      <TableRow key={evaluation.id} data-testid={`row-evaluation-${evaluation.id}`}>
                        <TableCell className="font-medium">{evaluation.id}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            {evaluation.isUseful ? (
                              <>
                                <ThumbsUp className="h-4 w-4 text-chart-3" />
                                <span className="text-chart-3">유용해요</span>
                              </>
                            ) : (
                              <>
                                <ThumbsDown className="h-4 w-4 text-orange-500" />
                                <span className="text-orange-500">유용하지 않아요</span>
                              </>
                            )}
                          </div>
                        </TableCell>
                        <TableCell className="max-w-md">
                          {evaluation.feedback || (
                            <span className="text-muted-foreground italic">의견 없음</span>
                          )}
                        </TableCell>
                        <TableCell className="text-muted-foreground">
                          {new Date(evaluation.createdAt).toLocaleString('ko-KR')}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </div>
        </Card>
      </main>
    </div>
  );
}
