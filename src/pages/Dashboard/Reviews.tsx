import DashboardLayout from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Star, ThumbsUp, MessageSquare } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

const reviews: any[] = [];

export default function GuideReviews() {
  return (
    <DashboardLayout>
      <div className="space-y-8">
        <h1 className="font-heading font-bold text-3xl">Avaliações e Feedback</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="rounded-[1.5rem] border-border/50 shadow-soft">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Nota Média</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-3">
                <span className="text-5xl font-extrabold tracking-tighter">0.0</span>
                <div className="flex text-muted/30">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" />
                  ))}
                </div>
              </div>
              <p className="text-xs font-medium text-muted-foreground mt-3">Você ainda não recebeu avaliações</p>
            </CardContent>
          </Card>

          <Card className="col-span-2 rounded-[1.5rem] border-border/50 shadow-soft">
            <CardHeader>
              <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Distribuição de Notas</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {[5, 4, 3, 2, 1].map((rating) => (
                <div key={rating} className="flex items-center gap-4">
                  <div className="flex items-center gap-1.5 w-12">
                    <span className="font-bold text-sm">{rating}</span>
                    <Star className="w-3.5 h-3.5 text-muted-foreground/40" />
                  </div>
                  <Progress value={0} className="h-2 bg-muted/30" />
                  <span className="text-xs font-bold text-muted-foreground/40 w-12 text-right">
                    0%
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <h2 className="font-heading font-bold text-xl pt-4">Comentários Recentes</h2>
        <div className="grid gap-4">
          <div className="text-center py-20 bg-muted/10 rounded-[2rem] border border-dashed border-border/50">
            <Star className="w-12 h-12 mx-auto mb-4 opacity-20 text-primary" />
            <h3 className="font-heading font-bold text-lg mb-2">Sem comentários ainda</h3>
            <p className="text-muted-foreground text-sm max-w-xs mx-auto">
              As avaliações dos seus clientes aparecerão aqui assim que você realizar seus primeiros passeios.
            </p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
