import { useState, useEffect } from 'react';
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
import { useNavigate, useParams } from 'react-router-dom';
import { Loader2, X, ChevronLeft } from 'lucide-react';

export default function EditTour() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  
  const form = useForm<TourInput>({
    resolver: zodResolver(tourSchema),
    defaultValues: {
      highlights: [],
      images: [],
      availability: []
    }
  });

  useEffect(() => {
    const fetchTour = async () => {
      if (!id) return;
      try {
        const tour = await tourService.getTourById(id);
        form.reset({
          title: tour.title,
          slug: tour.slug,
          description: tour.description,
          highlights: tour.highlights,
          price: Number(tour.price),
          duration: tour.duration,
          maxCapacity: tour.maxCapacity,
          minAge: tour.minAge || undefined,
          images: tour.images?.map((img: any) => img.url) || [],
          availability: tour.availability?.map((av: any) => ({
            date: av.date,
            capacity: av.capacity
          })) || []
        });
      } catch (error) {
        toast.error('Erro ao carregar dados do passeio');
        navigate('/guide/tours');
      } finally {
        setLoading(false);
      }
    };

    fetchTour();
  }, [id, form, navigate]);

  const onSubmit = async (data: TourInput) => {
    if (!id) return;
    setSubmitting(true);
    try {
      await tourService.updateTour(id, data);
      toast.success('Passeio atualizado com sucesso!');
      navigate('/guide/tours');
    } catch (error: any) {
      console.error(error);
      const backendError = error.response?.data?.error;
      if (Array.isArray(backendError)) {
        toast.error(`Erro de validação: ${backendError[0]?.message || 'Verifique os campos'}`);
      } else {
        toast.error(backendError || 'Erro ao atualizar passeio');
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-[60vh]">
          <Loader2 className="w-10 h-10 animate-spin text-primary" />
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto">
        <div className="mb-8 flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate('/guide/tours')}>
            <ChevronLeft className="w-6 h-6" />
          </Button>
          <div>
            <h1 className="font-heading text-3xl font-bold">Editar Passeio</h1>
            <p className="text-muted-foreground">Atualize as informações da sua experiência.</p>
          </div>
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
            <ImageUpload 
              defaultValue={form.getValues('images')}
              onImagesChange={(urls) => form.setValue('images', urls)} 
            />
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
                defaultValue={form.getValues('highlights').join(', ')}
                onChange={(e) => {
                  const items = e.target.value.split(',').map(s => s.trim()).filter(Boolean);
                  form.setValue('highlights', items);
                }}
              />
               {form.formState.errors.highlights && <p className="text-destructive text-sm">{form.formState.errors.highlights.message}</p>}
            </div>
          </div>

          {/* Disponibilidade */}
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b pb-2">
              <h2 className="text-lg font-semibold">Horários Disponíveis</h2>
              <Button 
                type="button" 
                variant="outline" 
                size="sm"
                onClick={() => {
                  const current = form.getValues('availability') || [];
                  form.setValue('availability', [...current, { date: '', capacity: form.getValues('maxCapacity') || 10 }]);
                }}
              >
                + Adicionar Horário
              </Button>
            </div>
            
            <div className="space-y-4">
              {(form.watch('availability') || []).map((slot, index) => (
                <div key={index} className="flex gap-4 p-4 bg-muted/20 rounded-xl border border-border/50 items-end">
                  <div className="flex-1 space-y-2">
                    <Label>Data e Hora</Label>
                    <Input 
                      type="datetime-local" 
                      defaultValue={slot.date ? new Date(slot.date).toISOString().slice(0, 16) : ''}
                      onChange={(e) => {
                        const current = [...form.getValues('availability')!];
                        current[index].date = new Date(e.target.value).toISOString();
                        form.setValue('availability', current);
                      }}
                    />
                  </div>
                  <div className="w-32 space-y-2">
                    <Label>Vagas</Label>
                    <Input 
                      type="number" 
                      defaultValue={slot.capacity}
                      onChange={(e) => {
                        const current = [...form.getValues('availability')!];
                        current[index].capacity = parseInt(e.target.value);
                        form.setValue('availability', current);
                      }}
                    />
                  </div>
                  <Button 
                    type="button" 
                    variant="ghost" 
                    size="icon" 
                    className="text-destructive"
                    onClick={() => {
                      const current = form.getValues('availability')!.filter((_, i) => i !== index);
                      form.setValue('availability', current);
                    }}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              ))}
              {(!form.watch('availability') || form.watch('availability')?.length === 0) && (
                <p className="text-sm text-muted-foreground text-center py-4 italic">Nenhum horário adicionado.</p>
              )}
            </div>
          </div>

          <div className="flex justify-end gap-4 pt-4">
            <Button type="button" variant="outline" onClick={() => navigate('/guide/tours')}>Cancelar</Button>
            <Button type="submit" disabled={submitting}>
              {submitting && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
              Salvar Alterações
            </Button>
          </div>

        </form>
      </div>
    </DashboardLayout>
  );
}
