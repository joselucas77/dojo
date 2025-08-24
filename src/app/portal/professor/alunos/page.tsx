'use client';

import { useState, useMemo } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Plus, Edit, Trash2, Search, ArrowLeft, Users } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { Pagination } from '@/components/pagination';

export default function GerenciarAlunos() {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState('');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [filterFaixa, setFilterFaixa] = useState('todas');
  const [filterMensalidade, setFilterMensalidade] = useState('todas');
  const itemsPerPage = 8;

  const [students, setStudents] = useState([
    // Faixa Branca
    {
      id: 1,
      nome: 'João Silva',
      email: 'joao@email.com',
      telefone: '(11) 99999-9999',
      faixa: 'Branca',
      mensalidade: 'Em dia',
      presencas: 18,
    },
    {
      id: 2,
      nome: 'Maria Santos',
      email: 'maria@email.com',
      telefone: '(11) 88888-8888',
      faixa: 'Branca',
      mensalidade: 'Atrasada',
      presencas: 15,
    },
    {
      id: 3,
      nome: 'Pedro Costa',
      email: 'pedro@email.com',
      telefone: '(11) 77777-7777',
      faixa: 'Branca',
      mensalidade: 'Em dia',
      presencas: 20,
    },
    {
      id: 4,
      nome: 'Ana Oliveira',
      email: 'ana@email.com',
      telefone: '(11) 66666-6666',
      faixa: 'Branca',
      mensalidade: 'Em dia',
      presencas: 22,
    },
    {
      id: 5,
      nome: 'Carlos Ferreira',
      email: 'carlos@email.com',
      telefone: '(11) 55555-5555',
      faixa: 'Branca',
      mensalidade: 'Atrasada',
      presencas: 12,
    },
    {
      id: 6,
      nome: 'Lucia Mendes',
      email: 'lucia@email.com',
      telefone: '(11) 44444-4444',
      faixa: 'Branca',
      mensalidade: 'Em dia',
      presencas: 19,
    },
    {
      id: 7,
      nome: 'Roberto Lima',
      email: 'roberto@email.com',
      telefone: '(11) 33333-3333',
      faixa: 'Branca',
      mensalidade: 'Em dia',
      presencas: 21,
    },
    {
      id: 8,
      nome: 'Fernanda Rocha',
      email: 'fernanda@email.com',
      telefone: '(11) 22222-2222',
      faixa: 'Branca',
      mensalidade: 'Atrasada',
      presencas: 14,
    },
    {
      id: 9,
      nome: 'Ricardo Alves',
      email: 'ricardo@email.com',
      telefone: '(11) 11111-1111',
      faixa: 'Branca',
      mensalidade: 'Em dia',
      presencas: 23,
    },
    {
      id: 10,
      nome: 'Juliana Pereira',
      email: 'juliana@email.com',
      telefone: '(11) 99999-0000',
      faixa: 'Branca',
      mensalidade: 'Em dia',
      presencas: 17,
    },

    // Faixa Amarela
    {
      id: 11,
      nome: 'Bruno Martins',
      email: 'bruno@email.com',
      telefone: '(11) 98888-1111',
      faixa: 'Amarela',
      mensalidade: 'Em dia',
      presencas: 25,
    },
    {
      id: 12,
      nome: 'Camila Souza',
      email: 'camila@email.com',
      telefone: '(11) 97777-2222',
      faixa: 'Amarela',
      mensalidade: 'Atrasada',
      presencas: 16,
    },
    {
      id: 13,
      nome: 'Diego Santos',
      email: 'diego@email.com',
      telefone: '(11) 96666-3333',
      faixa: 'Amarela',
      mensalidade: 'Em dia',
      presencas: 24,
    },
    {
      id: 14,
      nome: 'Eduarda Lima',
      email: 'eduarda@email.com',
      telefone: '(11) 95555-4444',
      faixa: 'Amarela',
      mensalidade: 'Em dia',
      presencas: 26,
    },
    {
      id: 15,
      nome: 'Felipe Costa',
      email: 'felipe@email.com',
      telefone: '(11) 94444-5555',
      faixa: 'Amarela',
      mensalidade: 'Atrasada',
      presencas: 13,
    },
    {
      id: 16,
      nome: 'Gabriela Rocha',
      email: 'gabriela@email.com',
      telefone: '(11) 93333-6666',
      faixa: 'Amarela',
      mensalidade: 'Em dia',
      presencas: 27,
    },
    {
      id: 17,
      nome: 'Henrique Silva',
      email: 'henrique@email.com',
      telefone: '(11) 92222-7777',
      faixa: 'Amarela',
      mensalidade: 'Em dia',
      presencas: 25,
    },
    {
      id: 18,
      nome: 'Isabela Mendes',
      email: 'isabela@email.com',
      telefone: '(11) 91111-8888',
      faixa: 'Amarela',
      mensalidade: 'Atrasada',
      presencas: 15,
    },

    // Faixa Laranja
    {
      id: 19,
      nome: 'João Pedro',
      email: 'joaopedro@email.com',
      telefone: '(11) 90000-9999',
      faixa: 'Laranja',
      mensalidade: 'Em dia',
      presencas: 28,
    },
    {
      id: 20,
      nome: 'Larissa Alves',
      email: 'larissa@email.com',
      telefone: '(11) 89999-0000',
      faixa: 'Laranja',
      mensalidade: 'Em dia',
      presencas: 29,
    },
    {
      id: 21,
      nome: 'Mateus Ferreira',
      email: 'mateus@email.com',
      telefone: '(11) 88888-1111',
      faixa: 'Laranja',
      mensalidade: 'Atrasada',
      presencas: 18,
    },
    {
      id: 22,
      nome: 'Natália Santos',
      email: 'natalia@email.com',
      telefone: '(11) 87777-2222',
      faixa: 'Laranja',
      mensalidade: 'Em dia',
      presencas: 30,
    },
    {
      id: 23,
      nome: 'Otávio Lima',
      email: 'otavio@email.com',
      telefone: '(11) 86666-3333',
      faixa: 'Laranja',
      mensalidade: 'Em dia',
      presencas: 27,
    },
    {
      id: 24,
      nome: 'Patrícia Costa',
      email: 'patricia@email.com',
      telefone: '(11) 85555-4444',
      faixa: 'Laranja',
      mensalidade: 'Atrasada',
      presencas: 19,
    },

    // Faixa Verde
    {
      id: 25,
      nome: 'Quintino Rocha',
      email: 'quintino@email.com',
      telefone: '(11) 84444-5555',
      faixa: 'Verde',
      mensalidade: 'Em dia',
      presencas: 32,
    },
    {
      id: 26,
      nome: 'Rafaela Silva',
      email: 'rafaela@email.com',
      telefone: '(11) 83333-6666',
      faixa: 'Verde',
      mensalidade: 'Em dia',
      presencas: 31,
    },
    {
      id: 27,
      nome: 'Samuel Mendes',
      email: 'samuel@email.com',
      telefone: '(11) 82222-7777',
      faixa: 'Verde',
      mensalidade: 'Atrasada',
      presencas: 20,
    },
    {
      id: 28,
      nome: 'Tatiana Alves',
      email: 'tatiana@email.com',
      telefone: '(11) 81111-8888',
      faixa: 'Verde',
      mensalidade: 'Em dia',
      presencas: 33,
    },
    {
      id: 29,
      nome: 'Ulisses Ferreira',
      email: 'ulisses@email.com',
      telefone: '(11) 80000-9999',
      faixa: 'Verde',
      mensalidade: 'Em dia',
      presencas: 30,
    },
    {
      id: 30,
      nome: 'Vanessa Santos',
      email: 'vanessa@email.com',
      telefone: '(11) 79999-0000',
      faixa: 'Verde',
      mensalidade: 'Atrasada',
      presencas: 22,
    },

    // Faixa Azul
    {
      id: 31,
      nome: 'Wagner Lima',
      email: 'wagner@email.com',
      telefone: '(11) 78888-1111',
      faixa: 'Azul',
      mensalidade: 'Em dia',
      presencas: 35,
    },
    {
      id: 32,
      nome: 'Ximena Costa',
      email: 'ximena@email.com',
      telefone: '(11) 77777-2222',
      faixa: 'Azul',
      mensalidade: 'Em dia',
      presencas: 34,
    },
    {
      id: 33,
      nome: 'Yuri Rocha',
      email: 'yuri@email.com',
      telefone: '(11) 76666-3333',
      faixa: 'Azul',
      mensalidade: 'Atrasada',
      presencas: 24,
    },
    {
      id: 34,
      nome: 'Zara Silva',
      email: 'zara@email.com',
      telefone: '(11) 75555-4444',
      faixa: 'Azul',
      mensalidade: 'Em dia',
      presencas: 36,
    },

    // Faixa Roxa
    {
      id: 35,
      nome: 'André Mendes',
      email: 'andre@email.com',
      telefone: '(11) 74444-5555',
      faixa: 'Roxa',
      mensalidade: 'Em dia',
      presencas: 38,
    },
    {
      id: 36,
      nome: 'Beatriz Alves',
      email: 'beatriz@email.com',
      telefone: '(11) 73333-6666',
      faixa: 'Roxa',
      mensalidade: 'Atrasada',
      presencas: 26,
    },
    {
      id: 37,
      nome: 'Caio Ferreira',
      email: 'caio@email.com',
      telefone: '(11) 72222-7777',
      faixa: 'Roxa',
      mensalidade: 'Em dia',
      presencas: 37,
    },

    // Faixa Marrom
    {
      id: 38,
      nome: 'Daniela Santos',
      email: 'daniela@email.com',
      telefone: '(11) 71111-8888',
      faixa: 'Marrom',
      mensalidade: 'Em dia',
      presencas: 40,
    },
    {
      id: 39,
      nome: 'Eduardo Lima',
      email: 'eduardo@email.com',
      telefone: '(11) 70000-9999',
      faixa: 'Marrom',
      mensalidade: 'Em dia',
      presencas: 39,
    },

    // Faixa Preta
    {
      id: 40,
      nome: 'Fábio Costa',
      email: 'fabio@email.com',
      telefone: '(11) 69999-0000',
      faixa: 'Preta',
      mensalidade: 'Em dia',
      presencas: 42,
    },
    {
      id: 41,
      nome: 'Giovana Rocha',
      email: 'giovana@email.com',
      telefone: '(11) 68888-1111',
      faixa: 'Preta',
      mensalidade: 'Em dia',
      presencas: 41,
    },
    {
      id: 42,
      nome: 'Hugo Silva',
      email: 'hugo@email.com',
      telefone: '(11) 67777-2222',
      faixa: 'Preta',
      mensalidade: 'Atrasada',
      presencas: 28,
    },
  ]);

  const [newStudent, setNewStudent] = useState({
    nome: '',
    email: '',
    telefone: '',
    faixa: 'Branca',
  });

  const faixas = [
    'Branca',
    'Amarela',
    'Laranja',
    'Verde',
    'Azul',
    'Roxa',
    'Marrom',
    'Preta',
  ];

  // Filtros e busca
  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const matchesSearch =
        student.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.email.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesFaixa =
        filterFaixa === 'todas' || student.faixa === filterFaixa;
      const matchesMensalidade =
        filterMensalidade === 'todas' ||
        student.mensalidade === filterMensalidade;

      return matchesSearch && matchesFaixa && matchesMensalidade;
    });
  }, [students, searchTerm, filterFaixa, filterMensalidade]);

  // Paginação
  const totalPages = Math.ceil(filteredStudents.length / itemsPerPage);
  const paginatedStudents = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredStudents.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredStudents, currentPage, itemsPerPage]);

  // Reset página quando filtros mudam
  useState(() => {
    setCurrentPage(1);
  }, [searchTerm, filterFaixa, filterMensalidade]);

  const handleAddStudent = () => {
    const student = {
      id: Math.max(...students.map((s) => s.id)) + 1,
      ...newStudent,
      mensalidade: 'Em dia',
      presencas: 0,
    };
    setStudents([...students, student]);
    setNewStudent({ nome: '', email: '', telefone: '', faixa: 'Branca' });
    setIsAddDialogOpen(false);
  };

  const handleEditStudent = (student) => {
    setSelectedStudent(student);
    setIsEditDialogOpen(true);
  };

  const handleUpdateStudent = () => {
    setStudents(
      students.map((s) => (s.id === selectedStudent.id ? selectedStudent : s)),
    );
    setIsEditDialogOpen(false);
    setSelectedStudent(null);
  };

  const handleDeleteStudent = (id) => {
    if (confirm('Tem certeza que deseja excluir este aluno?')) {
      setStudents(students.filter((s) => s.id !== id));
    }
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <Button variant="outline" onClick={() => router.back()}>
                <ArrowLeft className="h-4 w-4" />
              </Button>
              <div className="flex items-center space-x-2">
                <Users className="h-5 w-5 text-blue-600" />
                <h1 className="text-lg sm:text-xl font-semibold text-gray-900">
                  Gerenciar Alunos
                </h1>
              </div>
            </div>
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button className="flex items-center gap-2">
                  <Plus className="h-4 w-4" />
                  <span className="hidden sm:inline">Adicionar Aluno</span>
                  <span className="sm:hidden">Adicionar</span>
                </Button>
              </DialogTrigger>
              <DialogContent className="w-[95vw] max-w-md">
                <DialogHeader>
                  <DialogTitle>Adicionar Novo Aluno</DialogTitle>
                  <DialogDescription>
                    Preencha os dados do novo aluno
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="grid w-full max-w-md items-center gap-3">
                    <Label htmlFor="nome">Nome</Label>
                    <Input
                      id="nome"
                      value={newStudent.nome}
                      onChange={(e) =>
                        setNewStudent({ ...newStudent, nome: e.target.value })
                      }
                    />
                  </div>
                  <div className="grid w-full max-w-md items-center gap-3">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={newStudent.email}
                      onChange={(e) =>
                        setNewStudent({ ...newStudent, email: e.target.value })
                      }
                    />
                  </div>
                  <div className="grid w-full max-w-md items-center gap-3">
                    <Label htmlFor="telefone">Telefone</Label>
                    <Input
                      id="telefone"
                      value={newStudent.telefone}
                      onChange={(e) =>
                        setNewStudent({
                          ...newStudent,
                          telefone: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="grid w-full max-w-md items-center gap-3">
                    <Label htmlFor="faixa">Faixa</Label>
                    <Select
                      value={newStudent.faixa}
                      onValueChange={(value) =>
                        setNewStudent({ ...newStudent, faixa: value })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {faixas.map((faixa) => (
                          <SelectItem key={faixa} value={faixa}>
                            {faixa}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <Button onClick={handleAddStudent} className="w-full">
                    Adicionar Aluno
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">
        <Card>
          <CardHeader>
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
              <div>
                <CardTitle className="text-lg sm:text-xl">
                  Lista de Alunos
                </CardTitle>
                <CardDescription className="text-sm">
                  Gerencie todos os alunos do dojô ({filteredStudents.length}{' '}
                  alunos encontrados)
                </CardDescription>
              </div>
              <Badge variant="secondary" className="w-fit">
                Total: {students.length} alunos
              </Badge>
            </div>

            {/* Filtros */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4">
              <div className="flex items-center space-x-2">
                <Search className="h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Buscar aluno..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="flex-1"
                />
              </div>

              <Select value={filterFaixa} onValueChange={setFilterFaixa}>
                <SelectTrigger className="w-full max-w-md items-center gap-3">
                  <SelectValue placeholder="Filtrar por faixa" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todas">Todas as faixas</SelectItem>
                  {faixas.map((faixa) => (
                    <SelectItem key={faixa} value={faixa}>
                      Faixa {faixa}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select
                value={filterMensalidade}
                onValueChange={setFilterMensalidade}
              >
                <SelectTrigger className="w-full max-w-md items-center gap-3">
                  <SelectValue placeholder="Filtrar mensalidade" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todas">Mensalidades</SelectItem>
                  <SelectItem value="Em dia">Em dia</SelectItem>
                  <SelectItem value="Atrasada">Atrasada</SelectItem>
                </SelectContent>
              </Select>

              <Button
                variant="outline"
                onClick={() => {
                  setSearchTerm('');
                  setFilterFaixa('todas');
                  setFilterMensalidade('todas');
                  setCurrentPage(1);
                }}
                className="bg-transparent"
              >
                Limpar Filtros
              </Button>
            </div>
          </CardHeader>

          <CardContent>
            {filteredStudents.length === 0 ? (
              <div className="text-center py-12">
                <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Nenhum aluno encontrado
                </h3>
                <p className="text-gray-500">
                  Tente ajustar os filtros de busca.
                </p>
              </div>
            ) : (
              <>
                {/* Mobile Cards View */}
                <div className="block sm:hidden space-y-4">
                  {paginatedStudents.map((student) => (
                    <Card key={student.id} className="p-4">
                      <div className="space-y-3">
                        <div className="flex justify-between items-start">
                          <div className="flex-1 min-w-0">
                            <h3 className="font-medium truncate">
                              {student.nome}
                            </h3>
                            <p className="text-sm text-gray-600 truncate">
                              {student.email}
                            </p>
                            <p className="text-sm text-gray-600">
                              {student.telefone}
                            </p>
                          </div>
                          <div className="flex space-x-1 flex-shrink-0">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleEditStudent(student)}
                            >
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleDeleteStudent(student.id)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                        <div className="flex justify-between items-center">
                          <div className="flex space-x-2">
                            <Badge variant="outline">{student.faixa}</Badge>
                            <Badge
                              variant={
                                student.mensalidade === 'Em dia'
                                  ? 'default'
                                  : 'destructive'
                              }
                            >
                              {student.mensalidade}
                            </Badge>
                          </div>
                          <span className="text-sm text-gray-600">
                            {student.presencas} presenças
                          </span>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>

                {/* Desktop Table View */}
                <div className="hidden sm:block overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Nome</TableHead>
                        <TableHead className="hidden md:table-cell">
                          Email
                        </TableHead>
                        <TableHead className="hidden lg:table-cell">
                          Telefone
                        </TableHead>
                        <TableHead>Faixa</TableHead>
                        <TableHead>Mensalidade</TableHead>
                        <TableHead>Presenças</TableHead>
                        <TableHead>Ações</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {paginatedStudents.map((student) => (
                        <TableRow key={student.id}>
                          <TableCell className="font-medium">
                            {student.nome}
                          </TableCell>
                          <TableCell className="hidden md:table-cell">
                            {student.email}
                          </TableCell>
                          <TableCell className="hidden lg:table-cell">
                            {student.telefone}
                          </TableCell>
                          <TableCell>
                            <Badge variant="outline">{student.faixa}</Badge>
                          </TableCell>
                          <TableCell>
                            <Badge
                              variant={
                                student.mensalidade === 'Em dia'
                                  ? 'default'
                                  : 'destructive'
                              }
                            >
                              {student.mensalidade}
                            </Badge>
                          </TableCell>
                          <TableCell>{student.presencas}</TableCell>
                          <TableCell>
                            <div className="flex items-center space-x-2">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleEditStudent(student)}
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                              <AlertDialog>
                                <AlertDialogTrigger><Trash2 className="h-4 w-4" /></AlertDialogTrigger>
                                <AlertDialogContent>
                                  <AlertDialogHeader>
                                    <AlertDialogTitle>
                                      Você tem certeza?
                                    </AlertDialogTitle>
                                    <AlertDialogDescription>
                                      Esta ação não pode ser desfeita. Isso irá
                                      excluir permanentemente os dados deste aluno dos nossos servidores.
                                    </AlertDialogDescription>
                                  </AlertDialogHeader>
                                  <AlertDialogFooter>
                                    <AlertDialogCancel>
                                      Cancelar
                                    </AlertDialogCancel>
                                    <AlertDialogAction onClick={() => handleDeleteStudent(student.id)}>
                                      Continuar
                                    </AlertDialogAction>
                                  </AlertDialogFooter>
                                </AlertDialogContent>
                              </AlertDialog>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>

                {/* Paginação */}
                <div className="mt-6">
                  <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={handlePageChange}
                    itemsPerPage={itemsPerPage}
                    totalItems={filteredStudents.length}
                  />
                </div>
              </>
            )}
          </CardContent>
        </Card>

        {/* Dialog de Edição */}
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent className="w-[95vw] max-w-md">
            <DialogHeader>
              <DialogTitle>Editar Aluno</DialogTitle>
              <DialogDescription>Atualize os dados do aluno</DialogDescription>
            </DialogHeader>
            {selectedStudent && (
              <div className="space-y-4">
                <div className="grid w-full max-w-md items-center gap-3">
                  <Label htmlFor="edit-nome">Nome</Label>
                  <Input
                    id="edit-nome"
                    value={selectedStudent.nome}
                    onChange={(e) =>
                      setSelectedStudent({
                        ...selectedStudent,
                        nome: e.target.value,
                      })
                    }
                  />
                </div>
                <div className="grid w-full max-w-md items-center gap-3">
                  <Label htmlFor="edit-email">Email</Label>
                  <Input
                    id="edit-email"
                    type="email"
                    value={selectedStudent.email}
                    onChange={(e) =>
                      setSelectedStudent({
                        ...selectedStudent,
                        email: e.target.value,
                      })
                    }
                  />
                </div>
                <div className="grid w-full max-w-md items-center gap-3">
                  <Label htmlFor="edit-telefone">Telefone</Label>
                  <Input
                    id="edit-telefone"
                    value={selectedStudent.telefone}
                    onChange={(e) =>
                      setSelectedStudent({
                        ...selectedStudent,
                        telefone: e.target.value,
                      })
                    }
                  />
                </div>
                <div className="grid w-full max-w-md items-center gap-3">
                  <Label htmlFor="edit-faixa">Faixa</Label>
                  <Select
                    value={selectedStudent.faixa}
                    onValueChange={(value) =>
                      setSelectedStudent({ ...selectedStudent, faixa: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {faixas.map((faixa) => (
                        <SelectItem key={faixa} value={faixa}>
                          {faixa}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid w-full max-w-md items-center gap-3">
                  <Label htmlFor="edit-mensalidade">
                    Status da Mensalidade
                  </Label>
                  <Select
                    value={selectedStudent.mensalidade}
                    onValueChange={(value) =>
                      setSelectedStudent({
                        ...selectedStudent,
                        mensalidade: value,
                      })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Em dia">Em dia</SelectItem>
                      <SelectItem value="Atrasada">Atrasada</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button onClick={handleUpdateStudent} className="w-full">
                  Atualizar Aluno
                </Button>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </main>
    </div>
  );
}
