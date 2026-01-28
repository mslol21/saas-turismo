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
            
            {/* Mock events */}
            <Card className="hover:bg-muted/50 transition-colors">
              <CardContent className="p-4 flex items-center gap-4">
                <div className="w-2 h-12 bg-green-500 rounded-full"></div>
                <div>
                  <h4 className="font-semibold">Trilha da Cachoeira</h4>
                  <p className="text-sm text-muted-foreground">14:00 - 18:00 • 4 Pessoas</p>
                </div>
                <Badge className="ml-auto bg-green-100 text-green-700">Confirmado</Badge>
              </CardContent>
            </Card>

            <Card className="hover:bg-muted/50 transition-colors">
              <CardContent className="p-4 flex items-center gap-4">
                <div className="w-2 h-12 bg-yellow-500 rounded-full"></div>
                <div>
                  <h4 className="font-semibold">City Tour Noturno</h4>
                  <p className="text-sm text-muted-foreground">19:00 - 22:00 • 2 Pessoas</p>
                </div>
                <Badge className="ml-auto bg-yellow-100 text-yellow-700">Pendente</Badge>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
