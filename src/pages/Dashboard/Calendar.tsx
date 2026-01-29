import { useState } from 'react';
import { Calendar } from "@/components/ui/calendar";
import DashboardLayout from '@/components/layout/DashboardLayout';
import { useQuery } from '@tanstack/react-query';
import { tourService } from '@/services/tourService';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger,
  DialogFooter
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { addDays } from 'date-fns';
import { toast } from 'sonner';

export default function GuideCalendar() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  
  // Fetch tours for selection
  const { data: tours } = useQuery({
    queryKey: ['my-tours'],
    queryFn: tourService.getMyTours
  });

  const handleCreateAvailability = () => {
    toast.success('Disponibilidade adicionada com sucesso! (Simulado)');
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="font-heading font-bold text-3xl">Calendário de Reservas</h1>
          
          <Dialog>
            <DialogTrigger asChild>
              <Button>Adicionar Disponibilidade</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Nova Disponibilidade</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label>Roteiro</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione um roteiro" />
                    </SelectTrigger>
                    <SelectContent>
                      {tours?.map((tour) => (
                        <SelectItem key={tour.id} value={tour.id}>{tour.title}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Data</Label>
                  <div className="p-2 border rounded-md">
                    {date?.toLocaleDateString()}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Vagas</Label>
                  <Input type="number" defaultValue={10} min={1} />
                </div>
              </div>
              <DialogFooter>
                <Button onClick={handleCreateAvailability}>Salvar</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
             <Card>
               <CardContent className="p-6">
                 <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    className="rounded-md border mx-auto"
                  />
               </CardContent>
             </Card>
          </div>
          
          <div className="space-y-4">
            <h2 className="font-semibold text-lg">Agendamentos para {date?.toLocaleDateString()}</h2>
            
            {/* Empty state instead of mock events */}
            <div className="text-center py-12 text-muted-foreground bg-muted/10 rounded-2xl border border-dashed border-border">
              <Calendar className="w-10 h-10 mx-auto mb-3 opacity-20" />
              <p className="font-medium text-sm px-4">Nenhum agendamento encontrado para esta data.</p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
