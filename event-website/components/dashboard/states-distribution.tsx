import { RootState } from "@/store"
import { useState } from "react"
import { useSelector } from "react-redux"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card"

export function StatesDistribution() {
  const [distributions, setDistributions] = useState<any>([])
  const accessToken = useSelector((state: RootState) => state.auth.accessToken)
  const apiUrl = process.env.NEXT_PUBLIC_EVENTIA_API
  
  const states : any = []

  return (
    <Card className="col-span-3">
      <CardHeader>
        <CardTitle>States Repartition</CardTitle>
        <CardDescription>Locations Distribution By States</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[300px] w-full">
          <svg width="100%" height="100%" viewBox="0 0 400 300">
            {/* Pie Chart */}
            <PieChart data={states} />

            {/* Legend */}
            <g transform="translate(250, 50)">
              {states.map((industry: any, index: any) => (
                <g key={industry.name} transform={`translate(0, ${index * 25})`}>
                  <rect width="15" height="15" fill={industry.color} />
                  <text x="20" y="12" fontSize="12" fill="#888">
                    {industry.name} ({industry.percentage}%)
                  </text>
                </g>
              ))}
            </g>
          </svg>
        </div>
      </CardContent>
    </Card>
  )
}

function PieChart({ data }: { data: { name: string; percentage: number; color: string }[] }) {
  let cumulativePercentage = 0

  return (
    <g transform="translate(120, 150)">
      {data.map((item) => {
        // Calcul des angles pour le secteur
        const startAngle = (cumulativePercentage / 100) * Math.PI * 2 - Math.PI / 2
        cumulativePercentage += item.percentage
        const endAngle = (cumulativePercentage / 100) * Math.PI * 2 - Math.PI / 2

        // Calcul des coordonnées des points du secteur
        const startX = Math.cos(startAngle) * 100
        const startY = Math.sin(startAngle) * 100
        const endX = Math.cos(endAngle) * 100
        const endY = Math.sin(endAngle) * 100

        // Déterminer si l'arc est grand (plus de 180 degrés) ou petit
        const largeArcFlag = endAngle - startAngle > Math.PI ? 1 : 0

        // Créer le chemin SVG pour le secteur
        const path = [`M 0 0`, `L ${startX} ${startY}`, `A 100 100 0 ${largeArcFlag} 1 ${endX} ${endY}`, `Z`].join(" ")

        return <path key={item.name} d={path} fill={item.color} stroke="white" strokeWidth="1" />
      })}
    </g>
  )
}