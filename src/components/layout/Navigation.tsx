"use client"

import * as React from "react"
import Link from "next/link"
import { Menu, X } from "lucide-react"
import { globalNavigation } from "@/content/navigation"
import { ThemeToggle } from "@/components/ui/ThemeToggle"
import { Button } from "@/components/ui/Button"
import { Container } from "@/components/ui/Container"

export function Navigation() {
  const [isOpen, setIsOpen] = React.useState(false)

  // Prevent scroll when mobile menu is open
  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [isOpen])

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" className="font-mono text-sm font-bold tracking-tight">
          SAMARTH / SYSTEM 01
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          {globalNavigation.desktop.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
          <Button variant="outline" size="sm" asChild>
            <Link href="/resume">Resume</Link>
          </Button>
          <ThemeToggle />
        </nav>

        {/* Mobile Nav Toggle */}
        <div className="flex md:hidden items-center gap-4">
          <ThemeToggle />
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </Container>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div
          id="mobile-menu"
          className="fixed inset-0 top-16 z-40 bg-background md:hidden"
        >
          <nav className="flex flex-col p-6 gap-6">
            {globalNavigation.desktop.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="text-lg font-medium text-foreground"
              >
                {item.label}
              </Link>
            ))}
            <Button variant="outline" asChild className="w-full justify-center">
              <Link href="/resume" onClick={() => setIsOpen(false)}>
                Resume
              </Link>
            </Button>
          </nav>
        </div>
      )}
    </header>
  )
}
