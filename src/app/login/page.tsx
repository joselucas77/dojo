"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { User, GraduationCap, UserPlus } from "lucide-react"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [userType, setUserType] = useState("aluno")
  const router = useRouter()

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()

    // Simulação de login - em produção seria validação real
    if (email && password) {
      localStorage.setItem("userType", userType)
      localStorage.setItem("userEmail", email)

      if (userType === "aluno") {
        router.push("/portal/aluno")
      } else {
        router.push("/portal/professor")
      }
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-50 to-orange-50 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold text-red-700">Dojô System</CardTitle>
          <CardDescription>Faça login para acessar o sistema</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs value={userType} onValueChange={setUserType}>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="aluno" className="flex items-center gap-2">
                <User className="h-4 w-4" />
                Aluno
              </TabsTrigger>
              <TabsTrigger value="professor" className="flex items-center gap-2">
                <GraduationCap className="h-4 w-4" />
                Professor
              </TabsTrigger>
            </TabsList>

            <TabsContent value="aluno">
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="seu@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Senha</Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
                <Button type="submit" className="w-full bg-red-600 hover:bg-red-700">
                  Entrar como Aluno
                </Button>
              </form>
            </TabsContent>

            <TabsContent value="professor">
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email-prof">Email</Label>
                  <Input
                    id="email-prof"
                    type="email"
                    placeholder="professor@dojo.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password-prof">Senha</Label>
                  <Input
                    id="password-prof"
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
                <Button type="submit" className="w-full bg-orange-600 hover:bg-orange-700">
                  Entrar como Professor
                </Button>
              </form>
            </TabsContent>
          </Tabs>
          <div className="mt-6 pt-6 border-t text-center">
            <p className="text-sm text-gray-600 mb-3">Ainda não tem uma conta?</p>
            <Button
              variant="outline"
              onClick={() => router.push("/cadastro")}
              className="w-full bg-transparent border-red-200 text-red-600 hover:bg-red-50"
            >
              <UserPlus className="h-4 w-4 mr-2" />
              Cadastrar-se como Aluno
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
