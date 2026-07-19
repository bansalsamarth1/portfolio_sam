import * as React from "react"
import { Container } from "@/components/ui/Container"

export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-background py-8">
      <Container className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
        <p>
          &copy; {new Date().getFullYear()} Samarth Bansal. All rights reserved.
        </p>
        <p className="font-mono text-xs">
          SYSTEM/01 — ACTIVE
        </p>
      </Container>
    </footer>
  )
}
