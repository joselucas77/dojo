"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar, ArrowLeft, Save, Users, History } from "lucide-react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"

export default function ChamadaPage() {
  const router = useRouter()

  // Get current date and day in São Paulo timezone
  const getCurrentDate = () => {
    const now = new Date()
    const saoPauloDate = new Date(now.toLocaleString("en-US", { timeZone: "America/Sao_Paulo" }))
    return saoPauloDate.toISOString().split("T")[0]
  }

  const getCurrentDay = () => {
    const now = new Date()
    const saoPauloDate = new Date(now.toLocaleString("en-US", { timeZone: "America/Sao_Paulo" }))
    const days = ["domingo", "segunda", "terca", "quarta", "quinta", "sexta", "sabado"]
    return days[saoPauloDate.getDay()]
  }

  const [selectedDay, setSelectedDay] = useState(getCurrentDay())
  const [selectedDate, setSelectedDate] = useState(getCurrentDate())
  const [isViewingHistory, setIsViewingHistory] = useState(false)

  const [students] = useState([
    { id: 1, nome: "João Silva", faixa: "Azul" },
    { id: 2, nome: "Maria Santos", faixa: "Verde" },
    { id: 3, nome: "Pedro Costa", faixa: "Branca" },
    { id: 4, nome: "Ana Oliveira", faixa: "Amarela" },
    { id: 5, nome: "Carlos Ferreira", faixa: "Laranja" },
    { id: 6, nome: "Lucia Mendes", faixa: "Azul" },
    { id: 7, nome: "Roberto Lima", faixa: "Verde" },
    { id: 8, nome: "Fernanda Rocha", faixa: "Branca" },
  ])

  // Simulated historical attendance data
  const [historicalAttendance] = useState({
    "2024-02-15": { segunda: [1, 3, 5, 7] },
    "2024-02-14": { terca: [2, 4, 6, 8] },
    "2024-02-13": { quarta: [1, 2, 5, 6] },
    "2024-02-12": { quinta: [3, 4, 7, 8] },
    "2024-02-11": { sexta: [1, 4, 5, 8] },
  })

  const [attendance, setAttendance] = useState({})

  const daysOfWeek = [
    { value: "segunda", label: "Segunda-feira" },
    { value: "terca", label: "Terça-feira" },
    { value: "quarta", label: "Quarta-feira" },
    { value: "quinta", label: "Quinta-feira" },
    { value: "sexta", label: "Sexta-feira" },
    { value: "sabado", label: "Sábado" },
    { value: "domingo", label: "Domingo" },
  ]

  // Update day when date changes (using São Paulo timezone)
  useEffect(() => {
    const date = new Date(selectedDate + "T12:00:00")
    const days = ["domingo", "segunda", "terca", "quarta", "quinta", "sexta", "sabado"]
    setSelectedDay(days[date.getDay()])
  }, [selectedDate])

  // Load historical attendance when viewing history
  useEffect(() => {
    if (isViewingHistory && historicalAttendance[selectedDate]) {
      const dayAttendance = historicalAttendance[selectedDate][selectedDay] || []
      const attendanceObj = {}
      dayAttendance.forEach((studentId) => {
        attendanceObj[studentId] = true
      })
      setAttendance(attendanceObj)
    } else if (!isViewingHistory) {
      // Reset attendance for new dates
      setAttendance({})
    }
  }, [selectedDate, selectedDay, isViewingHistory, historicalAttendance])

  const handleAttendanceChange = (studentId: number, isPresent: boolean) => {
    if (!isViewingHistory) {
      setAttendance((prev) => ({
        ...prev,
        [studentId]: isPresent,
      }))
    }
  }

  const handleSaveAttendance = () => {
    if (isViewingHistory) return

    console.log("Salvando chamada:", {
      day: selectedDay,
      date: selectedDate,
      attendance,
    })
    toast.success("Chamada salva com sucesso!")
  }

  const goToToday = () => {
    setSelectedDate(getCurrentDate())
    setSelectedDay(getCurrentDay())
    setIsViewingHistory(false)
    setAttendance({})
  }

  const presentCount = Object.values(attendance).filter(Boolean).length
  const totalStudents = students.length
  const isToday = selectedDate === getCurrentDate()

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
                <Calendar className="h-5 w-5 text-blue-600" />
                <h1 className="text-xl font-semibold text-gray-900">
                  {isViewingHistory ? "Histórico de Chamada" : "Chamada"}
                </h1>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              {!isToday && (
                <Button onClick={goToToday} variant="outline" className="flex items-center gap-2 bg-transparent">
                  <Calendar className="h-4 w-4" />
                  Hoje
                </Button>
              )}
              {!isViewingHistory && (
                <Button onClick={handleSaveAttendance} className="flex items-center gap-2">
                  <Save className="h-4 w-4" />
                  Salvar Chamada
                </Button>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium">Dia da Semana</CardTitle>
            </CardHeader>
            <CardContent>
              <Select value={selectedDay} onValueChange={setSelectedDay} disabled={isViewingHistory}>
                <SelectTrigger className="w-full max-w-md items-center gap-3">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {daysOfWeek.map((day) => (
                    <SelectItem key={day.value} value={day.value}>
                      {day.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium">Data</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => {
                    setSelectedDate(e.target.value)
                    setIsViewingHistory(e.target.value !== getCurrentDate())
                  }}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                {!isToday && (
                  <Button onClick={goToToday} variant="outline" size="sm" className="w-full bg-transparent">
                    <Calendar className="h-4 w-4 mr-1" />
                    Voltar para Hoje
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium">Resumo</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center space-x-2">
                <Users className="h-4 w-4 text-green-600" />
                <span className="text-2xl font-bold text-green-600">{presentCount}</span>
                <span className="text-gray-500">/ {totalStudents}</span>
              </div>
              <p className="text-xs text-muted-foreground mt-1">Alunos presentes</p>
              {isViewingHistory && (
                <Badge variant="secondary" className="flex items-center gap-1 mt-2 w-fit">
                  <History className="h-3 w-3" />
                  Histórico
                </Badge>
              )}
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Lista de Presença</CardTitle>
                <CardDescription>
                  {isViewingHistory ? "Visualizando" : "Marque os alunos presentes na"} aula de{" "}
                  {daysOfWeek.find((d) => d.value === selectedDay)?.label} -{" "}
                  {new Date().toLocaleString("pt-BR", {
                      timeZone: "America/Sao_Paulo",
                      day: "2-digit",
                      month: "2-digit",
                      year: "numeric",
                    })}
                </CardDescription>
              </div>
              {isViewingHistory && (
                <Badge variant="secondary" className="flex items-center gap-1">
                  <History className="h-3 w-3" />
                  Histórico
                </Badge>
              )}
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {students.map((student) => (
                <div
                  key={student.id}
                  className={`flex items-center justify-between p-4 border rounded-lg ${
                    isViewingHistory ? "bg-gray-50" : "hover:bg-gray-50"
                  }`}
                >
                  <div className="flex items-center space-x-4">
                    <Checkbox
                      id={`student-${student.id}`}
                      checked={attendance[student.id] || false}
                      onCheckedChange={(checked) => handleAttendanceChange(student.id, checked)}
                      disabled={isViewingHistory}
                    />
                    <div>
                      <label
                        htmlFor={`student-${student.id}`}
                        className={`text-sm font-medium ${isViewingHistory ? "cursor-default" : "cursor-pointer"}`}
                      >
                        {student.nome}
                      </label>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge variant="outline">{student.faixa}</Badge>
                    {attendance[student.id] && (
                      <Badge variant="default" className="bg-green-100 text-green-800">
                        Presente
                      </Badge>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="mt-6 p-4 bg-blue-50 rounded-lg">
          <h3 className="font-medium text-blue-900 mb-2">
            {isViewingHistory ? "Visualização do Histórico" : "Instruções"}
          </h3>
          <ul className="text-sm text-blue-700 space-y-1">
            {isViewingHistory ? (
              <>
                <li>• Você está visualizando dados de uma data anterior</li>
                <li>• Use os botões "Anterior" e "Próximo" para navegar entre as datas</li>
                <li>• Clique em "Hoje" para voltar à data atual</li>
                <li>• Os dados históricos não podem ser editados</li>
                <li>• Horário baseado no fuso de São Paulo (GMT-3)</li>
              </>
            ) : (
              <>
                <li>• Selecione o dia da semana e a data da aula</li>
                <li>• Marque os alunos que estão presentes</li>
                <li>• Clique em "Salvar Chamada" para registrar a presença</li>
                <li>• Use a navegação para ver chamadas de datas anteriores</li>
                <li>• Horário baseado no fuso de São Paulo (GMT-3)</li>
              </>
            )}
          </ul>
        </div>
      </main>
    </div>
  )
}
