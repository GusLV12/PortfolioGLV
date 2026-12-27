import { useEffect, useState } from 'react'

interface TimezoneProps {
  timezone: string
}

const Timezone = ({ timezone }: TimezoneProps) => {
  // Vacío en el servidor: la hora solo se conoce en el navegador
  const [now, setNow] = useState<Date | null>(null)

  useEffect(() => {
    setNow(new Date())
    const interval = setInterval(() => setNow(new Date()), 1000)

    return () => clearInterval(interval)
  }, [])

  const time = now?.toLocaleTimeString('en-US', {
    timeZone: timezone,
    hour: 'numeric',
    minute: '2-digit',
    second: '2-digit',
  })
  const date = now?.toLocaleDateString('en-GB', {
    timeZone: timezone,
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  return (
    <div className="mt-auto pt-4">
      <p className="min-h-10 text-4xl leading-10 font-semibold tracking-tight tabular-nums">
        {time}
      </p>
      <p className="mt-2 min-h-5 text-sm text-muted-foreground">
        {date && `${date}, `}Mexico City, México
      </p>
    </div>
  )
}

export default Timezone
