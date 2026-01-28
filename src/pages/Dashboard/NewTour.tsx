import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { tourSchema, TourInput } from '@/shared/validators';
import { tourService } from '@/services/tourService';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { ImageUpload } from '@/components/ui/ImageUpload';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';
import { Loader2 } from 'lucide-react';

export default function NewTour() {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  
  const form = useForm<TourInput>({
    resolver: zodResolver(tourSchema),
    defaultValues: {
      highlights: [],
      images: []
    }
  });

  const onSubmit = async (data: TourInput) => {
    setSubmitting(true);
    try {
      await tourService.createTour(data);
      toast.success('Passeio criado com sucesso!');
      navigate('/guide/tours');
    } catch (error: any) {
      console.error(error);
      toast.error(error.response?.data?.error || 'Erro ao criar passeio');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <h1 className="font-heading text-3xl font-bold">Novo Passeio</h1>
          <p className="text-muted-foreground">Cadastre uma nova experiência para os viajantes.</p>
        </div>

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 bg-card p-6 rounded-xl border shadow-sm">
          
          {/* Informações Básicas */}
          <div className="space-y-4">
            <h2 className="text-lg font-semibold border-b pb-2">Informações Básicas</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="title">Título do Passeio</Label>
                <Input id="title" placeholder="Ex: Trilha da Cachoeira..." {...form.register('title')} />
                {form.formState.errors.title && <p className="text-destructive text-sm">{form.formState.errors.title.message}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="slug">Slug (URL amigável)</Label>
                <Input id="slug" placeholder="ex: trilha-cachoeira" {...form.register('slug')} />
                {form.formState.errors.slug && <p className="text-destructive text-sm">{form.formState.errors.slug.message}</p>}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Descrição Completa</Label>
              <Textarea id="description" rows={5} placeholder="Descreva os detalhes da experiência..." {...form.register('description')} />
              {form.formState.errors.description && <p className="text-destructive text-sm">{form.formState.errors.description.message}</p>}
            </div>
          </div>

          {/* Imagens */}
          <div className="space-y-4">
            <h2 className="text-lg font-semibold border-b pb-2">Galeria de Fotos</h2>
            <ImageUpload onImagesChange={(urls) => form.setValue('images', urls)} />
          </div>

          {/* Detalhes Operacionais */}
          <div className="space-y-4">
            <h2 className="text-lg font-semibold border-b pb-2">Detalhes Operacionais</h2>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="space-y-2">
                <Label htmlFor="price">Preço (R$)</Label>
                <Input 
                  id="price" 
                  type="number" 
                  step="0.01" 
                  {...form.register('price', { valueAsNumber: true })} 
                />
                 {form.formState.errors.price && <p className="text-destructive text-sm">{form.formState.errors.price.message}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="duration">Duração (min)</Label>
                <Input 
                  id="duration" 
                  type="number" 
                  {...form.register('duration', { valueAsNumber: true })} 
                />
                 {form.formState.errors.duration && <p className="text-destructive text-sm">{form.formState.errors.duration.message}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="maxCapacity">Capacidade</Label>
                <Input 
                  id="maxCapacity" 
                  type="number" 
                  {...form.register('maxCapacity', { valueAsNumber: true })} 
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="minAge">Idade Mínima</Label>
                <Input 
                  id="minAge" 
                  type="number" 
                  {...form.register('minAge', { valueAsNumber: true })} 
                />
              </div>
            </div>
          </div>

          {/* Destaques */}
          <div className="space-y-4">
            <h2 className="text-lg font-semibold border-b pb-2">Destaques</h2>
            <div className="space-y-2">
              <Label>Pontos principais (separados por vírgula)</Label>
              <Input 
                placeholder="Ex: Guia bilingue, Lanche incluso, Transporte..." 
                onChange={(e) => {
                  const items = e.target.value.split(',').map(s => s.trim()).filter(Boolean);
                  form.setValue('highlights', items);
                }}
              />
               {form.formState.errors.highlights && <p className="text-destructive text-sm">{form.formState.errors.highlights.message}</p>}
            </div>
          </div>

          <div className="flex justify-end gap-4 pt-4">
            <Button type="button" variant="outline" onClick={() => navigate('/guide/tours')}>Cancelar</Button>
            <Button type="submit" disabled={submitting}>
              {submitting && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
              Criar Passeio
            </Button>
          </div>

        </form>
      </div>
    </DashboardLayout>
  );
}
