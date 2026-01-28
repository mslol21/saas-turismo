import { Link } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { tourService } from "@/services/tourService";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  PlusCircle, 
  MoreHorizontal, 
  Search, 
  Clock, 
  Users, 
  Trash2, 
  Edit 
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { Skeleton } from "@/components/ui/skeleton";
import DashboardLayout from "@/components/layout/DashboardLayout";

export default function ToursDashboard() {
  const queryClient = useQueryClient();

  // Buscar Tours usando TanStack Query
  const { data: tours, isLoading, error } = useQuery({
    queryKey: ["my-tours"],
    queryFn: tourService.getMyTours,
  });

  // Mutação para deletar
  const deleteMutation = useMutation({
    mutationFn: tourService.deleteTour,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["my-tours"] });
      toast.success("Passeio removido com sucesso");
    },
    onError: () => {
      toast.error("Erro ao remover passeio");
    }
  });

  if (error) {
    return (
      <DashboardLayout>
        <div className="p-8 text-center text-red-500">
          Erro ao carregar roteiros. Por favor, tente novamente.
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Meus Roteiros</h1>
            <p className="text-muted-foreground">
              Gerencie seus passeios, preços e disponibilidades.
            </p>
          </div>
          <Link to="/guide/tours/new">
            <Button className="gap-2 bg-primary hover:bg-primary/90">
              <PlusCircle className="w-5 h-5" />
              Novo Roteiro
            </Button>
          </Link>
        </div>

        <Card className="border-none shadow-sm bg-card/50 backdrop-blur">
          <CardHeader>
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div>
                <CardTitle>Listagem de Passeios</CardTitle>
                <CardDescription>
                  Você tem {tours?.length || 0} roteiros cadastrados.
                </CardDescription>
              </div>
              <div className="relative w-full md:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Buscar passeio..." className="pl-10 bg-background/50" />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="w-[300px]">Título</TableHead>
                  <TableHead>Preço</TableHead>
                  <TableHead>Duração</TableHead>
                  <TableHead>Capacidade</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {isLoading ? (
                  Array.from({ length: 5 }).map((_, i) => (
                    <TableRow key={i}>
                      <TableCell><Skeleton className="h-4 w-[200px]" /></TableCell>
                      <TableCell><Skeleton className="h-4 w-[80px]" /></TableCell>
                      <TableCell><Skeleton className="h-4 w-[80px]" /></TableCell>
                      <TableCell><Skeleton className="h-4 w-[50px]" /></TableCell>
                      <TableCell><Skeleton className="h-6 w-[80px]" /></TableCell>
                      <TableCell className="text-right"><Skeleton className="h-8 w-8 ml-auto rounded-full" /></TableCell>
                    </TableRow>
                  ))
                ) : tours?.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-20 text-muted-foreground">
                      Nenhum roteiro encontrado. Comece criando um novo!
                    </TableCell>
                  </TableRow>
                ) : (
                  tours?.map((tour) => (
                    <TableRow key={tour.id} className="group transition-colors hover:bg-muted/50">
                      <TableCell className="font-semibold">{tour.title}</TableCell>
                      <TableCell>
                        <span className="font-bold text-primary">
                          {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(Number(tour.price))}
                        </span>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Clock className="w-4 h-4" />
                          {tour.duration} min
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Users className="w-4 h-4" />
                          {tour.maxCapacity}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary" className="bg-green-100 text-green-700 hover:bg-green-100">Ativo</Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0 opacity-0 group-hover:opacity-100 transition-opacity">
                              <span className="sr-only">Abrir menu</span>
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="w-40">
                            <DropdownMenuLabel>Gerenciar</DropdownMenuLabel>
                            <DropdownMenuItem className="gap-2 cursor-pointer">
                              <Edit className="w-4 h-4" /> Editar
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem 
                              className="gap-2 text-red-600 focus:text-red-700 focus:bg-red-50 cursor-pointer"
                              onClick={() => deleteMutation.mutate(tour.id)}
                            >
                              <Trash2 className="w-4 h-4" /> Excluir
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
