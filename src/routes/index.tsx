import { createFileRoute } from '@tanstack/react-router'
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock3,
  NotebookPen,
  Sparkles,
} from 'lucide-react'
import { useMemo, useState, type ChangeEvent, type ReactNode } from 'react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

type PlanItem = {
  title: string
  duration: string
  summary: string
  output: string
}

const formatOptions = [
  'Concise bullet steps',
  'Narrated walkthrough',
  'Hands-on coding focus',
]

const defaultTopic = 'TypeScript for backend services'

export const Route = createFileRoute('/')({ component: App })

function buildPlan(
  learning: string,
  minutesPerDay: number,
  format: string,
): PlanItem[] {
  const topic = learning.trim() || 'your target skill'
  const clampedMinutes = Math.min(Math.max(minutesPerDay, 20), 240)

  const warmup = Math.max(Math.round(clampedMinutes * 0.2), 10)
  const reflection = Math.max(Math.round(clampedMinutes * 0.15), 10)
  const deepWork = Math.max(clampedMinutes - warmup - reflection, 20)

  return [
    {
      title: 'Recall + Intent',
      duration: `${warmup}m`,
      summary: `Review yesterday's notes on ${topic}, surface unknowns, and set one clear win for today.`,
      output: `${format} with 3 checkpoints and links to prior notes.`,
    },
    {
      title: 'Focused Practice',
      duration: `${deepWork}m`,
      summary: `Do one meaningful rep: build, debug, or explain a key concept in ${topic}.`,
      output: `Stepwise plan, tests to run, and a "done when" definition for today's slice.`,
    },
    {
      title: 'Reflect + Plan Next',
      duration: `${reflection}m`,
      summary: `Capture what stuck, what felt slow, and queue the very next task so tomorrow starts fast.`,
      output: `A short journal entry plus the next prompt/task to feed Pacepal's memory.`,
    },
  ]
}

function App() {
  const [learning, setLearning] = useState(defaultTopic)
  const [minutesPerDay, setMinutesPerDay] = useState(60)
  const [format, setFormat] = useState(formatOptions[0])
  const [saved, setSaved] = useState(false)

  const plan = useMemo(
    () => buildPlan(learning, minutesPerDay, format),
    [learning, minutesPerDay, format],
  )

  const storedProfile = {
    learning: learning.trim() || 'Not set yet',
    minutesPerDay,
    format,
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-5xl space-y-12 px-4 py-12">
        <section className="space-y-5">
          <Badge variant="secondary" className="w-fit gap-2">
            <Sparkles size={14} />
            Agent-first view
          </Badge>
          <div className="space-y-3">
            <h1 className="text-4xl font-semibold leading-tight">
              Pacepal remembers what you are learning and hands you a daily plan.
            </h1>
            <p className="max-w-3xl text-lg text-muted-foreground">
              Capture only the signals the agent needs, store them, and let it generate
              today's study steps. Wire these fields to Mastra to persist memory.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <KeyPoint
              icon={<BookOpen size={16} />}
              title="Ask"
              text="Learning goal, time per day, preferred output format."
            />
            <KeyPoint
              icon={<NotebookPen size={16} />}
              title="Store"
              text="Persist answers with Mastra memory so context is durable."
            />
            <KeyPoint
              icon={<Clock3 size={16} />}
              title="Plan"
              text="Generate a daily schedule inside the time budget."
            />
          </div>
        </section>

        <section id="onboarding" className="grid gap-6 md:grid-cols-[1.1fr_0.9fr]">
          <Card>
            <CardHeader>
              <CardTitle>Onboarding inputs</CardTitle>
              <CardDescription>
                Minimal capture to hydrate the agent. Replace local state handlers with
                Mastra actions when you wire persistence.
              </CardDescription>
            </CardHeader>

            <CardContent>
              <form
                className="space-y-4"
                onSubmit={(event) => {
                  event.preventDefault()
                  setSaved(true)
                }}
              >
                <Field
                  id="learning"
                  label="What are you learning?"
                  value={learning}
                  onChange={(event) => setLearning(event.target.value)}
                  placeholder="e.g. Ship my first AI feature end-to-end"
                />

                <div className="space-y-2">
                  <Label htmlFor="minutes-per-day">Time per day (minutes)</Label>
                  <Input
                    id="minutes-per-day"
                    type="number"
                    min={20}
                    max={240}
                    value={minutesPerDay}
                    onChange={(event) =>
                      setMinutesPerDay(Number(event.target.value) || 0)
                    }
                  />
                  <p className="text-xs text-muted-foreground">
                    The plan balances warmup, deep work, and reflection inside this
                    budget.
                  </p>
                </div>

                <div className="space-y-2">
                  <Label>Preferred format</Label>
                  <div className="grid gap-2 sm:grid-cols-3">
                    {formatOptions.map((option) => (
                      <Button
                        key={option}
                        type="button"
                        onClick={() => setFormat(option)}
                        variant={format === option ? 'default' : 'outline'}
                        size="sm"
                        className="justify-start"
                      >
                        {option}
                      </Button>
                    ))}
                  </div>
                </div>

                <Button type="submit" className="gap-2">
                  Save inputs
                  <ArrowRight size={14} />
                </Button>
                {saved && (
                  <p className="text-sm text-emerald-600 dark:text-emerald-300">
                    Stored in UI state. Swap with Mastra memory calls next.
                  </p>
                )}
              </form>
            </CardContent>
          </Card>

          <Card className="h-full">
            <CardHeader className="flex-row items-center gap-2 space-y-0">
              <CheckCircle2 size={16} className="text-muted-foreground" />
              <div>
                <CardTitle className="text-base">Current profile</CardTitle>
                <CardDescription>Latest answers captured in the UI state.</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <ProfileRow label="Learning" value={storedProfile.learning} />
              <ProfileRow
                label="Time per day"
                value={`${storedProfile.minutesPerDay} minutes`}
              />
              <ProfileRow label="Preferred format" value={storedProfile.format} />

              <div className="space-y-2">
                <p className="text-xs font-semibold text-muted-foreground">
                  Structured output (ready for Mastra memory)
                </p>
                <pre className="overflow-x-auto rounded-lg border bg-muted/30 p-3 text-xs font-mono text-muted-foreground">{JSON.stringify(storedProfile, null, 2)}</pre>
              </div>
            </CardContent>
          </Card>
        </section>

        <Card id="plan">
          <CardHeader className="gap-2 md:flex-row md:items-center md:justify-between">
            <div className="space-y-1">
              <CardTitle>Daily plan preview</CardTitle>
              <CardDescription>
                Generated from the stored profile. Use this as the agent output payload.
              </CardDescription>
            </div>
            <Badge variant="outline" className="gap-2">
              <Clock3 size={14} />
              {minutesPerDay} minutes per day
            </Badge>
          </CardHeader>

          <CardContent>
            <div className="grid gap-4 md:grid-cols-3">
              {plan.map((item) => (
                <Card key={item.title} className="flex h-full flex-col">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 p-4 pb-2">
                    <CardTitle className="text-base">{item.title}</CardTitle>
                    <Badge variant="secondary" className="px-3 py-1 text-[11px]">
                      {item.duration}
                    </Badge>
                  </CardHeader>
                  <CardContent className="flex flex-1 flex-col gap-3 p-4 pt-0">
                    <p className="text-sm text-muted-foreground">{item.summary}</p>
                    <div className="rounded-lg border bg-background px-3 py-3 text-xs text-muted-foreground">
                      <p className="font-semibold text-foreground">Output</p>
                      <p className="mt-1 leading-relaxed text-foreground">{item.output}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function KeyPoint({
  icon,
  title,
  text,
}: {
  icon: ReactNode
  title: string
  text: string
}) {
  return (
    <Card>
      <CardContent className="flex items-start gap-3 p-4">
        <div className="rounded-md bg-secondary p-2 text-secondary-foreground">
          {icon}
        </div>
        <div className="space-y-1">
          <p className="text-sm font-semibold">{title}</p>
          <p className="text-xs text-muted-foreground">{text}</p>
        </div>
      </CardContent>
    </Card>
  )
}

function Field({
  id,
  label,
  value,
  onChange,
  placeholder,
  type = 'text',
}: {
  id: string
  label: string
  value: string
  onChange: (event: ChangeEvent<HTMLInputElement>) => void
  placeholder?: string
  type?: string
}) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
      />
    </div>
  )
}

function ProfileRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="space-y-1 rounded-lg border bg-muted/40 p-3">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="text-sm font-medium">{value}</p>
    </div>
  )
}
