import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ThumbsUp, ThumbsDown } from "lucide-react";
import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";

export default function EvaluationForm() {
  const [isUseful, setIsUseful] = useState<boolean | null>(null);
  const [feedback, setFeedback] = useState("");
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const submitMutation = useMutation({
    mutationFn: async (data: { isUseful: boolean; feedback: string }) => {
      const response = await fetch('/api/evaluations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error('Failed to submit');
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/evaluations'] });
      setIsUseful(null);
      setFeedback("");
      toast({
        title: "제출 완료",
        description: "소중한 의견 감사합니다!",
      });
    },
    onError: () => {
      toast({
        title: "제출 실패",
        description: "다시 시도해주세요",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = async () => {
    if (isUseful === null) {
      toast({
        title: "평가 선택 필요",
        description: "유용해요 또는 유용하지 않아요를 선택해주세요",
        variant: "destructive",
      });
      return;
    }

    submitMutation.mutate({ isUseful, feedback });
  };

  return (
    <Card className="p-6 md:p-8" data-testid="card-evaluation-form">
      <div className="space-y-6">
        <div className="space-y-2">
          <h3 className="text-2xl font-semibold">서비스 평가</h3>
          <p className="text-muted-foreground">
            서비스가 유용했나요? 여러분의 의견을 들려주세요
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <p className="text-sm font-medium mb-3">서비스가 도움이 되었나요?</p>
            <div className="flex gap-3">
              <Button
                variant={isUseful === true ? "default" : "outline"}
                className="flex-1 h-auto py-4"
                onClick={() => setIsUseful(true)}
                data-testid="button-useful"
              >
                <ThumbsUp className="h-5 w-5 mr-2" />
                유용해요
              </Button>
              <Button
                variant={isUseful === false ? "default" : "outline"}
                className="flex-1 h-auto py-4"
                onClick={() => setIsUseful(false)}
                data-testid="button-not-useful"
              >
                <ThumbsDown className="h-5 w-5 mr-2" />
                유용하지 않아요
              </Button>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium" htmlFor="feedback">
              요구사항 및 의견 (선택사항)
            </label>
            <Textarea
              id="feedback"
              placeholder="개선이 필요한 부분이나 추가했으면 하는 기능을 알려주세요..."
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              className="min-h-[120px] resize-none"
              data-testid="input-feedback"
            />
            <p className="text-xs text-muted-foreground">
              {feedback.length}/500
            </p>
          </div>

          <Button
            className="w-full"
            size="lg"
            onClick={handleSubmit}
            disabled={isUseful === null || submitMutation.isPending}
            data-testid="button-submit-evaluation"
          >
            {submitMutation.isPending ? "제출 중..." : "평가 제출하기"}
          </Button>
        </div>
      </div>
    </Card>
  );
}
