"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { User, MapPin, Heart, GraduationCap, ArrowLeft, CheckCircle, AlertCircle, Loader2 } from "lucide-react"
import { DojoLoading } from "@/components/dojo-loading"

interface FormData {
  // Dados Pessoais
  nomeCompleto: string
  email: string
  telefone: string
  dataNascimento: string
  cpf: string

  // Endereço
  cep: string
  endereco: string
  numero: string
  complemento: string
  bairro: string
  cidade: string
  estado: string

  // Contato de Emergência
  nomeEmergencia: string
  telefoneEmergencia: string
  parentesco: string

  // Informações do Dojô
  experienciaAnterior: string
  objetivos: string
  problemasSaude: string
  medicamentos: string
}

interface ViaCEPResponse {
  cep: string
  logradouro: string
  complemento: string
  bairro: string
  localidade: string
  uf: string
  erro?: boolean
}

export default function CadastroPage() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [isLoadingCEP, setIsLoadingCEP] = useState(false)

  const [formData, setFormData] = useState<FormData>({
    nomeCompleto: "",
    email: "",
    telefone: "",
    dataNascimento: "",
    cpf: "",
    cep: "",
    endereco: "",
    numero: "",
    complemento: "",
    bairro: "",
    cidade: "",
    estado: "",
    nomeEmergencia: "",
    telefoneEmergencia: "",
    parentesco: "",
    experienciaAnterior: "nenhuma",
    objetivos: "",
    problemasSaude: "",
    medicamentos: "",
  })

  const totalSteps = 4

  const updateFormData = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    // Remove error when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }))
    }
  }

  const searchCEP = async (cep: string) => {
    const cleanCEP = cep.replace(/\D/g, "")

    if (cleanCEP.length !== 8) {
      return
    }

    setIsLoadingCEP(true)

    try {
      const response = await fetch(`https://viacep.com.br/ws/${cleanCEP}/json/`)
      const data: ViaCEPResponse = await response.json()

      if (data.erro) {
        setErrors((prev) => ({ ...prev, cep: "CEP não encontrado" }))
      } else {
        // Preenche automaticamente os campos de endereço
        setFormData((prev) => ({
          ...prev,
          endereco: data.logradouro || "",
          bairro: data.bairro || "",
          cidade: data.localidade || "",
          estado: data.uf || "",
          complemento: data.complemento || prev.complemento,
        }))

        // Remove erro do CEP se existir
        if (errors.cep) {
          setErrors((prev) => ({ ...prev, cep: "" }))
        }
      }
    } catch (error) {
      console.error("Erro ao buscar CEP:", error)
      setErrors((prev) => ({ ...prev, cep: "Erro ao buscar CEP. Tente novamente." }))
    } finally {
      setIsLoadingCEP(false)
    }
  }

  const handleCEPChange = (value: string) => {
    const formattedCEP = formatCEP(value)
    updateFormData("cep", formattedCEP)

    // Busca automaticamente quando CEP estiver completo
    const cleanCEP = value.replace(/\D/g, "")
    if (cleanCEP.length === 8) {
      searchCEP(cleanCEP)
    }
  }

  const validateStep = (step: number): boolean => {
    const newErrors: Record<string, string> = {}

    switch (step) {
      case 1:
        if (!formData.nomeCompleto.trim()) newErrors.nomeCompleto = "Nome completo é obrigatório"
        if (!formData.email.trim()) newErrors.email = "Email é obrigatório"
        else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Email inválido"
        if (!formData.telefone.trim()) newErrors.telefone = "Telefone é obrigatório"
        if (!formData.dataNascimento) newErrors.dataNascimento = "Data de nascimento é obrigatória"
        if (!formData.cpf.trim()) newErrors.cpf = "CPF é obrigatório"
        break

      case 2:
        if (!formData.cep.trim()) newErrors.cep = "CEP é obrigatório"
        if (!formData.endereco.trim()) newErrors.endereco = "Endereço é obrigatório"
        if (!formData.numero.trim()) newErrors.numero = "Número é obrigatório"
        if (!formData.bairro.trim()) newErrors.bairro = "Bairro é obrigatório"
        if (!formData.cidade.trim()) newErrors.cidade = "Cidade é obrigatória"
        if (!formData.estado.trim()) newErrors.estado = "Estado é obrigatório"
        break

      case 3:
        if (!formData.nomeEmergencia.trim()) newErrors.nomeEmergencia = "Nome do contato é obrigatório"
        if (!formData.telefoneEmergencia.trim()) newErrors.telefoneEmergencia = "Telefone de emergência é obrigatório"
        if (!formData.parentesco.trim()) newErrors.parentesco = "Parentesco é obrigatório"
        break

      case 4:
        if (!formData.objetivos.trim()) newErrors.objetivos = "Objetivos são obrigatórios"
        break
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => Math.min(prev + 1, totalSteps))
    }
  }

  const prevStep = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1))
  }

  const handleSubmit = async () => {
    if (!validateStep(currentStep)) return

    setIsSubmitting(true)

    // Simular envio
    await new Promise((resolve) => setTimeout(resolve, 3000))

    console.log("Dados do cadastro:", formData)

    setIsSubmitting(false)
    setIsSuccess(true)

    // Redirecionar após 3 segundos
    setTimeout(() => {
      router.push("/login")
    }, 8000)
  }

  const formatCPF = (value: string) => {
    return value
      .replace(/\D/g, "")
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d{1,2})/, "$1-$2")
      .replace(/(-\d{2})\d+?$/, "$1")
  }

  const formatPhone = (value: string) => {
    return value
      .replace(/\D/g, "")
      .replace(/(\d{2})(\d)/, "($1) $2")
      .replace(/(\d{5})(\d)/, "$1-$2")
      .replace(/(-\d{4})\d+?$/, "$1")
  }

  const formatCEP = (value: string) => {
    return value
      .replace(/\D/g, "")
      .replace(/(\d{5})(\d)/, "$1-$2")
      .replace(/(-\d{3})\d+?$/, "$1")
  }

  if (isSubmitting) {
    return <DojoLoading message="Processando seu cadastro..." showProgress={true} />
  }

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-md text-center">
          <CardHeader>
            <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <CardTitle className="text-green-800">Cadastro Realizado!</CardTitle>
            <CardDescription>Bem-vindo ao Dojô System</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-gray-600">
              Seu cadastro foi enviado com sucesso! Em breve entraremos em contato para finalizar sua matrícula.
            </p>
            <div className="space-y-2 text-sm">
              <p>
                <strong>Próximos passos:</strong>
              </p>
              <ul className="text-left space-y-1 text-gray-600">
                <li>• Aguarde nosso contato em até 24h</li>
                <li>• Prepare os documentos necessários</li>
                <li>• Venha conhecer nosso dojô</li>
              </ul>
            </div>
            <p className="text-xs text-gray-500">Redirecionando para o login em alguns segundos...</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  const stepTitles = ["Dados Pessoais", "Endereço", "Contato de Emergência", "Informações do Dojô"]

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50">
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <Button variant="outline" onClick={() => router.push("/login")}>
                <ArrowLeft className="h-4 w-4" />
              </Button>
              <div className="flex items-center space-x-2">
                <GraduationCap className="h-5 w-5 text-red-600" />
                <h1 className="text-lg sm:text-xl font-semibold text-gray-900">Cadastro de Aluno</h1>
              </div>
            </div>
            <Badge variant="secondary">
              Passo {currentStep} de {totalSteps}
            </Badge>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-700">{stepTitles[currentStep - 1]}</span>
            <span className="text-sm text-gray-500">{Math.round((currentStep / totalSteps) * 100)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-red-500 to-orange-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${(currentStep / totalSteps) * 100}%` }}
            ></div>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              {currentStep === 1 && <User className="h-5 w-5 text-red-600" />}
              {currentStep === 2 && <MapPin className="h-5 w-5 text-red-600" />}
              {currentStep === 3 && <Heart className="h-5 w-5 text-red-600" />}
              {currentStep === 4 && <GraduationCap className="h-5 w-5 text-red-600" />}
              <span>{stepTitles[currentStep - 1]}</span>
            </CardTitle>
            <CardDescription>
              {currentStep === 1 && "Preencha seus dados pessoais básicos"}
              {currentStep === 2 && "Informe seu endereço completo"}
              {currentStep === 3 && "Dados para contato em caso de emergência"}
              {currentStep === 4 && "Conte-nos sobre seus objetivos e experiência"}
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Step 1: Dados Pessoais */}
            {currentStep === 1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="grid w-full items-center gap-3 md:col-span-2">
                  <Label htmlFor="nomeCompleto">Nome Completo *</Label>
                  <Input
                    id="nomeCompleto"
                    value={formData.nomeCompleto}
                    onChange={(e) => updateFormData("nomeCompleto", e.target.value)}
                    placeholder="Seu nome completo"
                    className={errors.nomeCompleto ? "border-red-500" : ""}
                  />
                  {errors.nomeCompleto && (
                    <p className="text-sm text-red-500 mt-1 flex items-center">
                      <AlertCircle className="h-4 w-4 mr-1" />
                      {errors.nomeCompleto}
                    </p>
                  )}
                </div>

                <div className="grid w-full items-center gap-3">
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => updateFormData("email", e.target.value)}
                    placeholder="seu@email.com"
                    className={errors.email ? "border-red-500" : ""}
                  />
                  {errors.email && (
                    <p className="text-sm text-red-500 mt-1 flex items-center">
                      <AlertCircle className="h-4 w-4 mr-1" />
                      {errors.email}
                    </p>
                  )}
                </div>

                <div className="grid w-full items-center gap-3">
                  <Label htmlFor="telefone">Telefone *</Label>
                  <Input
                    id="telefone"
                    value={formData.telefone}
                    onChange={(e) => updateFormData("telefone", formatPhone(e.target.value))}
                    placeholder="(11) 99999-9999"
                    maxLength={15}
                    className={errors.telefone ? "border-red-500" : ""}
                  />
                  {errors.telefone && (
                    <p className="text-sm text-red-500 mt-1 flex items-center">
                      <AlertCircle className="h-4 w-4 mr-1" />
                      {errors.telefone}
                    </p>
                  )}
                </div>

                <div className="grid w-full items-center gap-3">
                  <Label htmlFor="dataNascimento">Data de Nascimento *</Label>
                  <Input
                    id="dataNascimento"
                    type="date"
                    value={formData.dataNascimento}
                    onChange={(e) => updateFormData("dataNascimento", e.target.value)}
                    className={errors.dataNascimento ? "border-red-500" : ""}
                  />
                  {errors.dataNascimento && (
                    <p className="text-sm text-red-500 mt-1 flex items-center">
                      <AlertCircle className="h-4 w-4 mr-1" />
                      {errors.dataNascimento}
                    </p>
                  )}
                </div>

                <div className="grid w-full items-center gap-3">
                  <Label htmlFor="cpf">CPF *</Label>
                  <Input
                    id="cpf"
                    value={formData.cpf}
                    onChange={(e) => updateFormData("cpf", formatCPF(e.target.value))}
                    placeholder="000.000.000-00"
                    maxLength={14}
                    className={errors.cpf ? "border-red-500" : ""}
                  />
                  {errors.cpf && (
                    <p className="text-sm text-red-500 mt-1 flex items-center">
                      <AlertCircle className="h-4 w-4 mr-1" />
                      {errors.cpf}
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Step 2: Endereço */}
            {currentStep === 2 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="grid w-full items-center gap-3">
                  <div className="flex justify-between">
                    <Label htmlFor="cep">CEP *</Label>
                    <p className="text-xs text-gray-500 mt-1">Digite o CEP para preenchimento automático</p>
                  </div>
                  <div className="relative">
                    <Input
                      id="cep"
                      value={formData.cep}
                      onChange={(e) => handleCEPChange(e.target.value)}
                      placeholder="00000-000"
                      maxLength={9}
                      className={errors.cep ? "border-red-500" : ""}
                    />
                    {isLoadingCEP && (
                      <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                        <Loader2 className="h-4 w-4 animate-spin text-gray-400" />
                      </div>
                    )}
                  </div>
                  {errors.cep && (
                    <p className="text-sm text-red-500 mt-1 flex items-center">
                      <AlertCircle className="h-4 w-4 mr-1" />
                      {errors.cep}
                    </p>
                  )}
                </div>

                <div className="grid w-full items-center gap-3">
                  <Label htmlFor="estado">Estado *</Label>
                  <Input
                    id="estado"
                    value={formData.estado}
                    onChange={(e) => updateFormData("estado", e.target.value)}
                    placeholder="SP"
                    className={errors.estado ? "border-red-500" : ""}
                    readOnly={isLoadingCEP}
                  />
                  {errors.estado && (
                    <p className="text-sm text-red-500 mt-1 flex items-center">
                      <AlertCircle className="h-4 w-4 mr-1" />
                      {errors.estado}
                    </p>
                  )}
                </div>

                <div className="grid w-full items-center gap-3 md:col-span-2">
                  <Label htmlFor="endereco">Endereço *</Label>
                  <Input
                    id="endereco"
                    value={formData.endereco}
                    onChange={(e) => updateFormData("endereco", e.target.value)}
                    placeholder="Rua, Avenida, etc."
                    className={errors.endereco ? "border-red-500" : ""}
                    readOnly={isLoadingCEP}
                  />
                  {errors.endereco && (
                    <p className="text-sm text-red-500 mt-1 flex items-center">
                      <AlertCircle className="h-4 w-4 mr-1" />
                      {errors.endereco}
                    </p>
                  )}
                </div>

                <div className="grid w-full items-center gap-3">
                  <Label htmlFor="numero">Número *</Label>
                  <Input
                    id="numero"
                    value={formData.numero}
                    onChange={(e) => updateFormData("numero", e.target.value)}
                    placeholder="123"
                    className={errors.numero ? "border-red-500" : ""}
                  />
                  {errors.numero && (
                    <p className="text-sm text-red-500 mt-1 flex items-center">
                      <AlertCircle className="h-4 w-4 mr-1" />
                      {errors.numero}
                    </p>
                  )}
                </div>

                <div className="grid w-full items-center gap-3">
                  <Label htmlFor="complemento">Complemento</Label>
                  <Input
                    id="complemento"
                    value={formData.complemento}
                    onChange={(e) => updateFormData("complemento", e.target.value)}
                    placeholder="Apto, Bloco, etc."
                  />
                  {errors.numero && (
                    <br />
                  )}
                </div>

                <div className="grid w-full items-center gap-3">
                  <Label htmlFor="bairro">Bairro *</Label>
                  <Input
                    id="bairro"
                    value={formData.bairro}
                    onChange={(e) => updateFormData("bairro", e.target.value)}
                    placeholder="Nome do bairro"
                    className={errors.bairro ? "border-red-500" : ""}
                    readOnly={isLoadingCEP}
                  />
                  {errors.bairro && (
                    <p className="text-sm text-red-500 mt-1 flex items-center">
                      <AlertCircle className="h-4 w-4 mr-1" />
                      {errors.bairro}
                    </p>
                  )}
                </div>

                <div className="grid w-full items-center gap-3">
                  <Label htmlFor="cidade">Cidade *</Label>
                  <Input
                    id="cidade"
                    value={formData.cidade}
                    onChange={(e) => updateFormData("cidade", e.target.value)}
                    placeholder="Nome da cidade"
                    className={errors.cidade ? "border-red-500" : ""}
                    readOnly={isLoadingCEP}
                  />
                  {errors.cidade && (
                    <p className="text-sm text-red-500 mt-1 flex items-center">
                      <AlertCircle className="h-4 w-4 mr-1" />
                      {errors.cidade}
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Step 3: Contato de Emergência */}
            {currentStep === 3 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="grid w-full items-center gap-3 md:col-span-2">
                  <Label htmlFor="nomeEmergencia">Nome do Contato *</Label>
                  <Input
                    id="nomeEmergencia"
                    value={formData.nomeEmergencia}
                    onChange={(e) => updateFormData("nomeEmergencia", e.target.value)}
                    placeholder="Nome completo do contato"
                    className={errors.nomeEmergencia ? "border-red-500" : ""}
                  />
                  {errors.nomeEmergencia && (
                    <p className="text-sm text-red-500 mt-1 flex items-center">
                      <AlertCircle className="h-4 w-4 mr-1" />
                      {errors.nomeEmergencia}
                    </p>
                  )}
                </div>

                <div className="grid w-full items-center gap-3">
                  <Label htmlFor="telefoneEmergencia">Telefone *</Label>
                  <Input
                    id="telefoneEmergencia"
                    value={formData.telefoneEmergencia}
                    onChange={(e) => updateFormData("telefoneEmergencia", formatPhone(e.target.value))}
                    placeholder="(11) 99999-9999"
                    maxLength={15}
                    className={errors.telefoneEmergencia ? "border-red-500" : ""}
                  />
                  {errors.telefoneEmergencia && (
                    <p className="text-sm text-red-500 mt-1 flex items-center">
                      <AlertCircle className="h-4 w-4 mr-1" />
                      {errors.telefoneEmergencia}
                    </p>
                  )}
                </div>

                <div className="grid w-full items-center gap-3">
                  <Label htmlFor="parentesco">Parentesco *</Label>
                  <Select value={formData.parentesco} onValueChange={(value) => updateFormData("parentesco", value)}>
                    <SelectTrigger className={errors.parentesco ? "border-red-500 w-full" : "w-full"}>
                      <SelectValue placeholder="Selecione o parentesco" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pai">Pai</SelectItem>
                      <SelectItem value="mae">Mãe</SelectItem>
                      <SelectItem value="conjuge">Cônjuge</SelectItem>
                      <SelectItem value="filho">Filho(a)</SelectItem>
                      <SelectItem value="irmao">Irmão(ã)</SelectItem>
                      <SelectItem value="amigo">Amigo(a)</SelectItem>
                      <SelectItem value="outro">Outro</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.parentesco && (
                    <p className="text-sm text-red-500 mt-1 flex items-center">
                      <AlertCircle className="h-4 w-4 mr-1" />
                      {errors.parentesco}
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Step 4: Informações do Dojô */}
            {currentStep === 4 && (
              <div className="space-y-6">
                <div className="grid w-full items-center gap-3">
                  <Label htmlFor="experienciaAnterior">Experiência Anterior</Label>
                  <Select
                    value={formData.experienciaAnterior}
                    onValueChange={(value) => updateFormData("experienciaAnterior", value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="nenhuma">Nenhuma experiência</SelectItem>
                      <SelectItem value="iniciante">Iniciante (menos de 1 ano)</SelectItem>
                      <SelectItem value="intermediario">Intermediário (1-3 anos)</SelectItem>
                      <SelectItem value="avancado">Avançado (mais de 3 anos)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid w-full items-center gap-3">
                  <Label htmlFor="objetivos">Objetivos com a Arte Marcial *</Label>
                  <Textarea
                    id="objetivos"
                    value={formData.objetivos}
                    onChange={(e) => updateFormData("objetivos", e.target.value)}
                    placeholder="Conte-nos quais são seus objetivos ao praticar artes marciais..."
                    rows={4}
                    className={errors.objetivos ? "border-red-500" : ""}
                  />
                  {errors.objetivos && (
                    <p className="text-sm text-red-500 mt-1 flex items-center">
                      <AlertCircle className="h-4 w-4 mr-1" />
                      {errors.objetivos}
                    </p>
                  )}
                </div>

                <div className="grid w-full items-center gap-3">
                  <Label htmlFor="problemasSaude">Problemas de Saúde</Label>
                  <Textarea
                    id="problemasSaude"
                    value={formData.problemasSaude}
                    onChange={(e) => updateFormData("problemasSaude", e.target.value)}
                    placeholder="Informe qualquer problema de saúde, lesão ou limitação física que devemos saber..."
                    rows={3}
                  />
                </div>

                <div className="grid w-full items-center gap-3">
                  <Label htmlFor="medicamentos">Medicamentos em Uso</Label>
                  <Textarea
                    id="medicamentos"
                    value={formData.medicamentos}
                    onChange={(e) => updateFormData("medicamentos", e.target.value)}
                    placeholder="Liste os medicamentos que você usa regularmente..."
                    rows={3}
                  />
                </div>

                {/* Resumo dos dados */}
                <div className="bg-gray-50 p-6 rounded-lg space-y-4">
                  <h3 className="font-semibold text-gray-900">Resumo dos seus dados:</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <p>
                        <strong>Nome:</strong> {formData.nomeCompleto}
                      </p>
                      <p>
                        <strong>Email:</strong> {formData.email}
                      </p>
                      <p>
                        <strong>Telefone:</strong> {formData.telefone}
                      </p>
                    </div>
                    <div>
                      <p>
                        <strong>Cidade:</strong> {formData.cidade}/{formData.estado}
                      </p>
                      <p>
                        <strong>Experiência:</strong> {formData.experienciaAnterior}
                      </p>
                      <p>
                        <strong>Contato emergência:</strong> {formData.nomeEmergencia}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between pt-6 border-t">
              <Button variant="outline" onClick={prevStep} disabled={currentStep === 1} className="bg-transparent">
                Anterior
              </Button>

              {currentStep < totalSteps ? (
                <Button onClick={nextStep} className="bg-red-600 hover:bg-red-700">
                  Próximo
                </Button>
              ) : (
                <Button onClick={handleSubmit} className="bg-green-600 hover:bg-green-700">
                  Finalizar Cadastro
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Help Card */}
        <Card className="mt-6 bg-blue-50 border-blue-200">
          <CardContent className="p-4">
            <div className="flex items-start space-x-3">
              <AlertCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-blue-800">
                <p className="font-medium mb-1">Precisa de ajuda?</p>
                <p>
                  Entre em contato conosco pelo WhatsApp: <strong>(11) 99999-9999</strong>
                </p>
                <p>
                  Ou envie um email para: <strong>contato@dojo.com</strong>
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
