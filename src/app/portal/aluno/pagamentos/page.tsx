"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { QrCode, ArrowLeft, CreditCard, CheckCircle, Clock } from "lucide-react"
import { useRouter } from "next/navigation"

export default function PagamentosPage() {
  const router = useRouter()
  const [selectedMonth, setSelectedMonth] = useState("02")
  const [selectedYear, setSelectedYear] = useState("2024")
  const [paymentStatus, setPaymentStatus] = useState("pending") // pending, processing, completed

  const studentData = {
    nome: "João Silva",
    mensalidade: 150.0,
    vencimento: "15/02/2024",
  }

  const months = [
    { value: "01", label: "Janeiro" },
    { value: "02", label: "Fevereiro" },
    { value: "03", label: "Março" },
    { value: "04", label: "Abril" },
    { value: "05", label: "Maio" },
    { value: "06", label: "Junho" },
    { value: "07", label: "Julho" },
    { value: "08", label: "Agosto" },
    { value: "09", label: "Setembro" },
    { value: "10", label: "Outubro" },
    { value: "11", label: "Novembro" },
    { value: "12", label: "Dezembro" },
  ]

  const years = ["2024", "2025"]

  // Simulação do código PIX
  const pixCode =
    "00020126580014BR.GOV.BCB.PIX013636c4b8c4-4c4c-4c4c-4c4c-4c4c4c4c4c4c5204000053039865802BR5925DOJO SISTEMA PAGAMENTOS6009SAO PAULO62070503***6304"

  const handlePayment = () => {
    setPaymentStatus("processing")

    // Simular processamento do pagamento
    setTimeout(() => {
      setPaymentStatus("completed")
    }, 3000)
  }

  const copyPixCode = () => {
    navigator.clipboard.writeText(pixCode)
    alert("Código PIX copiado para a área de transferência!")
  }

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
                <CreditCard className="h-5 w-5 text-green-600" />
                <h1 className="text-xl font-semibold text-gray-900">Pagamento de Mensalidade</h1>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {paymentStatus === "completed" ? (
          <Card className="border-green-200 bg-green-50">
            <CardHeader className="text-center">
              <div className="mx-auto w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
              <CardTitle className="text-green-800">Pagamento Confirmado!</CardTitle>
              <CardDescription className="text-green-600">Sua mensalidade foi paga com sucesso</CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <div className="space-y-2 mb-6">
                <p>
                  <strong>Aluno:</strong> {studentData.nome}
                </p>
                <p>
                  <strong>Valor:</strong> R$ {studentData.mensalidade.toFixed(2)}
                </p>
                <p>
                  <strong>Mês/Ano:</strong> {months.find((m) => m.value === selectedMonth)?.label}/{selectedYear}
                </p>
                <p>
                  <strong>Data do Pagamento:</strong> {new Date().toLocaleDateString("pt-BR")}
                </p>
              </div>
              <Button onClick={() => router.push("/dashboard/aluno")} className="w-full">
                Voltar ao Dashboard
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Dados do Pagamento</CardTitle>
                  <CardDescription>Confirme os dados da sua mensalidade</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-700">Mês</label>
                      <Select value={selectedMonth} onValueChange={setSelectedMonth}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {months.map((month) => (
                            <SelectItem key={month.value} value={month.value}>
                              {month.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700">Ano</label>
                      <Select value={selectedYear} onValueChange={setSelectedYear}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {years.map((year) => (
                            <SelectItem key={year} value={year}>
                              {year}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="border-t pt-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-gray-600">Aluno:</span>
                      <span className="font-medium">{studentData.nome}</span>
                    </div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-gray-600">Vencimento:</span>
                      <span>{studentData.vencimento}</span>
                    </div>
                    <div className="flex justify-between items-center text-lg font-semibold">
                      <span>Total:</span>
                      <span className="text-green-600">R$ {studentData.mensalidade.toFixed(2)}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Status do Pagamento</CardTitle>
                </CardHeader>
                <CardContent>
                  {paymentStatus === "pending" && (
                    <div className="flex items-center space-x-2">
                      <Badge variant="secondary">Aguardando Pagamento</Badge>
                      <span className="text-sm text-gray-600">Escaneie o QR Code para pagar</span>
                    </div>
                  )}
                  {paymentStatus === "processing" && (
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-yellow-600 animate-spin" />
                      <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
                        Processando Pagamento
                      </Badge>
                      <span className="text-sm text-gray-600">Aguarde a confirmação...</span>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <Card>
                <CardHeader className="text-center">
                  <CardTitle className="flex items-center justify-center space-x-2">
                    <QrCode className="h-5 w-5" />
                    <span>Pagamento via PIX</span>
                  </CardTitle>
                  <CardDescription>Escaneie o QR Code ou copie o código PIX</CardDescription>
                </CardHeader>
                <CardContent className="text-center space-y-4">
                  {/* QR Code simulado */}
                  <div className="mx-auto w-64 h-64 bg-white border-2 border-gray-300 rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <QrCode className="h-24 w-24 mx-auto text-gray-400 mb-2" />
                      <p className="text-sm text-gray-500">QR Code PIX</p>
                      <p className="text-xs text-gray-400">R$ {studentData.mensalidade.toFixed(2)}</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <p className="text-sm font-medium">Código PIX Copia e Cola:</p>
                    <div className="bg-gray-100 p-3 rounded-lg text-xs font-mono break-all">{pixCode}</div>
                    <Button variant="outline" onClick={copyPixCode} className="w-full bg-transparent">
                      Copiar Código PIX
                    </Button>
                  </div>

                  <div className="border-t pt-4">
                    <Button onClick={handlePayment} className="w-full" disabled={paymentStatus === "processing"}>
                      {paymentStatus === "processing" ? "Processando..." : "Simular Pagamento"}
                    </Button>
                    <p className="text-xs text-gray-500 mt-2">
                      *Para demonstração, clique no botão acima para simular o pagamento
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-blue-50 border-blue-200">
                <CardHeader>
                  <CardTitle className="text-blue-800 text-sm">Como pagar via PIX</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-blue-700 space-y-2">
                  <p>1. Abra o app do seu banco</p>
                  <p>2. Escolha a opção PIX</p>
                  <p>3. Escaneie o QR Code ou cole o código</p>
                  <p>4. Confirme os dados e finalize o pagamento</p>
                  <p>5. O pagamento será confirmado automaticamente</p>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
