"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu, Users, UserCheck, Gift, LogOut, GraduationCap } from "lucide-react"
import { useRouter } from "next/navigation"

interface MobileNavProps {
  userType: "professor" | "aluno"
  onLogout: () => void
}

export function MobileNav({ userType, onLogout }: MobileNavProps) {
  const [open, setOpen] = useState(false)
  const router = useRouter()

  const professorMenuItems = [
    {
      icon: Users,
      label: "Gerenciar Alunos",
      href: "/alunos",
    },
    {
      icon: UserCheck,
      label: "Chamada",
      href: "/chamada",
    },
    {
      icon: Gift,
      label: "Aniversariantes",
      href: "/aniversariantes",
    },
  ]

  const handleNavigation = (href: string) => {
    router.push(href)
    setOpen(false)
  }

  if (userType === "aluno") {
    return null // Aluno não precisa de menu hambúrguer por enquanto
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="outline" size="sm" className="md:hidden bg-transparent">
          <Menu className="h-4 w-4" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-[300px] sm:w-[400px]">
        <div className="flex flex-col h-full">
          <div className="flex items-center space-x-2 pb-4 border-b">
            <div className="bg-orange-100 p-2 rounded-lg">
              <GraduationCap className="h-5 w-5 text-orange-600" />
            </div>
            <div>
              <h2 className="font-semibold">Menu do Professor</h2>
              <p className="text-sm text-gray-500">Navegação rápida</p>
            </div>
          </div>

          <nav className="flex-1 py-4">
            <div className="space-y-2">
              {professorMenuItems.map((item) => (
                <Button
                  key={item.href}
                  variant="ghost"
                  className="w-full justify-start"
                  onClick={() => handleNavigation(item.href)}
                >
                  <item.icon className="h-4 w-4 mr-3" />
                  {item.label}
                </Button>
              ))}
            </div>
          </nav>

          <div className="border-t pt-4">
            <Button
              variant="outline"
              className="w-full justify-start bg-transparent"
              onClick={() => {
                onLogout()
                setOpen(false)
              }}
            >
              <LogOut className="h-4 w-4 mr-3" />
              Sair
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}
