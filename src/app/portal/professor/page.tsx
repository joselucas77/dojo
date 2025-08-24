"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Users, Calendar, DollarSign, GraduationCap, LogOut, UserCheck, Gift, Cake } from "lucide-react"
import { useRouter } from "next/navigation"

export default function DashboardProfessor() {
  const router = useRouter()

  const [stats, setStats] = useState({
    totalAlunos: 45,
    alunosAtivos: 42,
    mensalidadesEmDia: 38,
    mensalidadesAtrasadas: 7,
    presencaMedia: 85,
    aniversariantesDoMes: 3,
  })

  const [aniversariantes] = useState([
    {
      id: 1,
      nome: "João Silva",
      data: "10/02",
      faixa: "Azul",
      email: "joao@email.com",
      telefone: "(11) 99999-3333",
    },
    {
      id: 2,
      nome: "Maria Santos",
      data: "18/02",
      faixa: "Verde",
      email: "maria@email.com",
      telefone: "(11) 99999-4444",
    },
    {
      id: 3,
      nome: "Pedro Costa",
      data: "25/02",
      faixa: "Branca",
      email: "pedro@email.com",
      telefone: "(11) 99999-5555",
    },
  ])

  const handleLogout = () => {
    localStorage.removeItem("userType")
    localStorage.removeItem("userEmail")
    router.push("/login")
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <div className="bg-orange-100 p-2 rounded-lg">
                <GraduationCap className="h-6 w-6 text-orange-600" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">Dashboard do Professor</h1>
                <p className="text-sm text-gray-500">Painel de controle do dojô</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Button onClick={() => router.push("/portal/professor/alunos")} className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                Gerenciar Alunos
              </Button>
              <Button onClick={() => router.push("/portal/professor/chamada")} variant="outline" className="flex items-center gap-2">
                <UserCheck className="h-4 w-4" />
                Chamada
              </Button>
              <Button variant="outline" onClick={handleLogout} className="flex items-center gap-2 bg-transparent">
                <LogOut className="h-4 w-4" />
                Sair
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total de Alunos</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalAlunos}</div>
              <p className="text-xs text-muted-foreground">{stats.alunosAtivos} ativos</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Mensalidades</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">{stats.mensalidadesEmDia}</div>
              <p className="text-xs text-muted-foreground">{stats.mensalidadesAtrasadas} em atraso</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Presença Média</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-600">{stats.presencaMedia}%</div>
              <p className="text-xs text-muted-foreground">Frequência geral</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Aniversariantes</CardTitle>
              <Gift className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-600">{stats.aniversariantesDoMes}</div>
              <p className="text-xs text-muted-foreground">Este mês</p>
            </CardContent>
          </Card>
        </div>

        <div className="mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Gift className="h-5 w-5 text-purple-600" />
                <span>Aniversariantes do Mês</span>
              </CardTitle>
              <CardDescription>Alunos fazendo aniversário em Fevereiro</CardDescription>
            </CardHeader>
            <CardContent>
              {aniversariantes.length === 0 ? (
                <div className="text-center py-8">
                  <Cake className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500">Nenhum aniversariante este mês</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {aniversariantes.map((student) => (
                    <div
                      key={student.id}
                      className="border rounded-lg p-4 hover:shadow-md transition-shadow bg-gradient-to-br from-purple-50 to-pink-50"
                    >
                      <div className="flex items-center space-x-3 mb-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full flex items-center justify-center">
                          <Cake className="h-5 w-5 text-purple-600" />
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-900">{student.nome}</h4>
                          <p className="text-sm text-gray-600">{student.data}</p>
                        </div>
                      </div>

                      <div className="flex justify-between items-center mb-3">
                        <Badge variant="outline" className="text-xs">
                          Faixa {student.faixa}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>


      </main>
    </div>
  )
}
