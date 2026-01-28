import DashboardLayout from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Star, ThumbsUp, MessageSquare } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

const reviews = [
  {
    id: 1,
    user: "Ana Clara",
    rating: 5,
    date: "2 dias atrás",
    comment: "Passeio incrível! O guia foi super atencioso e conhecia muito sobre a história local. Recomendo demais!",
    tour: "City Tour Histórico"
  },
  {
    id: 2,
    user: "Roberto Souza",
    rating: 4,
    date: "1 semana atrás",
    comment: "Muito bom, mas achamos que o tempo na cachoeira foi curto. De resto, tudo perfeito.",
    tour: "Trilha da Cachoeira"
  },
  {
    id: 3,
    user: "Fernanda Lima",
    rating: 5,
    date: "2 semanas atrás",
    comment: "Experiência gastronômica única. Saímos rolando de tanto comer! Hahaha",
    tour: "Tour Gastronômico"
  }
];

export default function GuideReviews() {
  return (
    <DashboardLayout>
      <div className="space-y-8">
        <h1 className="font-heading font-bold text-3xl">Avaliações e Feedback</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Nota Média</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <span className="text-4xl font-bold">4.9</span>
                <div className="flex text-yellow-400">
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                  <Star className="w-5 h-5 fill-current" />
                </div>
              </div>
              <p className="text-sm text-muted-foreground mt-2">Baseado em 142 avaliações</p>
            </CardContent>
          </Card>

          <Card className="col-span-2">
            <CardHeader>
              <CardTitle>Distribuição de Notas</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {[5, 4, 3, 2, 1].map((rating) => (
                <div key={rating} className="flex items-center gap-4">
                  <div className="flex items-center gap-1 w-12">
                    <span className="font-bold">{rating}</span>
                    <Star className="w-3 h-3 text-muted-foreground" />
                  </div>
                  <Progress value={rating === 5 ? 85 : rating === 4 ? 10 : 5} className="h-2" />
                  <span className="text-xs text-muted-foreground w-12 text-right">
                    {rating === 5 ? '85%' : rating === 4 ? '10%' : '5%'}
                  </span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <h2 className="font-heading font-semibold text-xl pt-4">Comentários Recentes</h2>
        <div className="grid gap-4">
          {reviews.map((review) => (
            <Card key={review.id}>
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary">
                      {review.user[0]}
                    </div>
                    <div>
                      <h4 className="font-semibold">{review.user}</h4>
                      <p className="text-xs text-muted-foreground">{review.tour} • {review.date}</p>
                    </div>
                  </div>
                  <div className="flex text-yellow-400">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'fill-current' : 'text-muted-foreground'}`} />
                    ))}
                  </div>
                </div>
                <p className="text-muted-foreground mb-4">"{review.comment}"</p>
                <div className="flex gap-4">
                  <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-primary">
                    <ThumbsUp className="w-4 h-4 mr-2" />
                    Útil
                  </Button>
                  <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-primary">
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Responder
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
