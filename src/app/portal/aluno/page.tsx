"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Calendar, Trophy, CreditCard, User, LogOut } from "lucide-react"
import { useRouter } from "next/navigation"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function DashboardAluno() {
  const router = useRouter()
  const [studentData, setStudentData] = useState({
    nome: "João Silva",
    faixa: "Azul",
    proximaFaixa: "Roxa",
    progresso: 65,
    mensalidadeStatus: "Em dia",
    proximoVencimento: "15/02/2024",
    presencas: 18,
    totalAulas: 24,
    pontuacao: 850,
  })

  const [isEditingProfile, setIsEditingProfile] = useState(false)
  const [profileData, setProfileData] = useState({
    nome: "João Silva",
    email: "joao@email.com",
    telefone: "(11) 99999-9999",
    endereco: "Rua das Flores, 123",
    dataNascimento: "1990-05-15",
    emergenciaContato: "Maria Silva",
    emergenciaTelefone: "(11) 88888-8888",
  })

  const handleLogout = () => {
    localStorage.removeItem("userType")
    localStorage.removeItem("userEmail")
    router.push("/login")
  }

  const handlePayment = () => {
    router.push("/portal/aluno/pagamentos")
  }

  const handleSaveProfile = () => {
    // Aqui salvaria no banco de dados
    setIsEditingProfile(false)
    alert("Dados atualizados com sucesso!")
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <div className="bg-red-100 p-2 rounded-lg">
                <User className="h-6 w-6 text-red-600" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">Dashboard do Aluno</h1>
                <p className="text-sm text-gray-500">Bem-vindo, {studentData.nome}</p>
              </div>
            </div>
            <Button variant="outline" onClick={handleLogout} className="flex items-center gap-2 bg-transparent">
              <LogOut className="h-4 w-4" />
              Sair
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <Card className="p-2">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
              <CardTitle className="text-lg font-medium">Faixa Atual</CardTitle>
              <Trophy className="h-6 w-6 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold text-blue-600 mb-2">{studentData.faixa}</div>
              <p className="text-sm text-muted-foreground mb-4">Próxima: {studentData.proximaFaixa}</p>
              <Progress value={studentData.progresso} className="mb-2" />
              <p className="text-xs text-muted-foreground">{studentData.progresso}% para próxima faixa</p>
            </CardContent>
          </Card>

          <Card className="p-2">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
              <CardTitle className="text-lg font-medium">Presenças</CardTitle>
              <Calendar className="h-6 w-6 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold mb-2">
                {studentData.presencas}/{studentData.totalAulas}
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                {Math.round((studentData.presencas / studentData.totalAulas) * 100)}% de frequência
              </p>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Este mês</span>
                  <span className="font-medium">{studentData.presencas} aulas</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Meta mensal</span>
                  <span className="font-medium">{studentData.totalAulas} aulas</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="p-2">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
              <CardTitle className="text-lg font-medium">Mensalidade</CardTitle>
              <CreditCard className="h-6 w-6 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <Badge variant={studentData.mensalidadeStatus === "Em dia" ? "default" : "destructive"} className="mb-4">
                {studentData.mensalidadeStatus}
              </Badge>
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span>Próximo vencimento</span>
                  <span className="font-medium">{studentData.proximoVencimento}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Valor</span>
                  <span className="font-medium">R$ 150,00</span>
                </div>
              </div>
              <Button size="sm" className="w-full" onClick={handlePayment}>
                Pagar Mensalidade
              </Button>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <div>
                <CardTitle>Dados Pessoais</CardTitle>
                <CardDescription>Visualize e edite suas informações pessoais</CardDescription>
              </div>
              <Button
                variant={isEditingProfile ? "default" : "outline"}
                onClick={() => (isEditingProfile ? handleSaveProfile() : setIsEditingProfile(true))}
              >
                {isEditingProfile ? "Salvar" : "Editar"}
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <Label htmlFor="nome">Nome Completo</Label>
                  {isEditingProfile ? (
                    <Input
                      id="nome"
                      value={profileData.nome}
                      onChange={(e) => setProfileData({ ...profileData, nome: e.target.value })}
                    />
                  ) : (
                    <p className="text-sm text-gray-600 mt-1">{profileData.nome}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="email">Email</Label>
                  {isEditingProfile ? (
                    <Input
                      id="email"
                      type="email"
                      value={profileData.email}
                      onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                    />
                  ) : (
                    <p className="text-sm text-gray-600 mt-1">{profileData.email}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="telefone">Telefone</Label>
                  {isEditingProfile ? (
                    <Input
                      id="telefone"
                      value={profileData.telefone}
                      onChange={(e) => setProfileData({ ...profileData, telefone: e.target.value })}
                    />
                  ) : (
                    <p className="text-sm text-gray-600 mt-1">{profileData.telefone}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="endereco">Endereço</Label>
                  {isEditingProfile ? (
                    <Input
                      id="endereco"
                      value={profileData.endereco}
                      onChange={(e) => setProfileData({ ...profileData, endereco: e.target.value })}
                    />
                  ) : (
                    <p className="text-sm text-gray-600 mt-1">{profileData.endereco}</p>
                  )}
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <Label htmlFor="dataNascimento">Data de Nascimento</Label>
                  {isEditingProfile ? (
                    <Input
                      id="dataNascimento"
                      type="date"
                      value={profileData.dataNascimento}
                      onChange={(e) => setProfileData({ ...profileData, dataNascimento: e.target.value })}
                    />
                  ) : (
                    <p className="text-sm text-gray-600 mt-1">
                      {new Date(profileData.dataNascimento).toLocaleDateString("pt-BR")}
                    </p>
                  )}
                </div>

                <div>
                  <Label htmlFor="emergenciaContato">Contato de Emergência</Label>
                  {isEditingProfile ? (
                    <Input
                      id="emergenciaContato"
                      value={profileData.emergenciaContato}
                      onChange={(e) => setProfileData({ ...profileData, emergenciaContato: e.target.value })}
                    />
                  ) : (
                    <p className="text-sm text-gray-600 mt-1">{profileData.emergenciaContato}</p>
                  )}
                </div>

                <div>
                  <Label htmlFor="emergenciaTelefone">Telefone de Emergência</Label>
                  {isEditingProfile ? (
                    <Input
                      id="emergenciaTelefone"
                      value={profileData.emergenciaTelefone}
                      onChange={(e) => setProfileData({ ...profileData, emergenciaTelefone: e.target.value })}
                    />
                  ) : (
                    <p className="text-sm text-gray-600 mt-1">{profileData.emergenciaTelefone}</p>
                  )}
                </div>

                <div className="pt-4 border-t">
                  <h4 className="font-medium mb-2">Informações do Dojô</h4>
                  <div className="space-y-1 text-sm text-gray-600">
                    <p>
                      <strong>Faixa:</strong> {studentData.faixa}
                    </p>
                    <p>
                      <strong>Pontuação:</strong> {studentData.pontuacao} pontos
                    </p>
                    <p>
                      <strong>Data de Ingresso:</strong> Janeiro 2023
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
