import { AlertTriangle } from "lucide-react"

export function Disclaimer() {
  return (
    <div className="bg-destructive/10 border-t border-b border-destructive/20 py-3 px-4">
      <div className="container flex items-start gap-3 text-xs text-muted-foreground">
        <AlertTriangle className="h-4 w-4 text-destructive shrink-0 mt-0.5" />
        <p>
          <strong className="text-foreground">Risk Disclaimer:</strong> Trading involves significant risk and is not suitable for every investor. 
          There is no guarantee of returns, and past performance is not indicative of future results. 
          Capital is subject to market conditions, and you may lose some or all of your initial investment. 
          Please ensure you fully understand the risks involved before utilizing any of EWJ Capital&apos;s services.
        </p>
      </div>
    </div>
  )
}
