import { Bell, Globe, Monitor } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@openstatus/ui/components/ui/card";
import { cn } from "@openstatus/ui/lib/utils";

const steps = [
  {
    icon: Monitor,
    title: "Add your monitors",
    description:
      "Connect your websites and APIs in seconds. Set your check frequency and regions.",
  },
  {
    icon: Bell,
    title: "Get notified instantly",
    description:
      "Receive alerts via email, Slack, or SMS the moment downtime is detected.",
  },
  {
    icon: Globe,
    title: "Share your status",
    description:
      "Publish a beautiful public status page to keep your users informed.",
  },
];

export function HowItWorks() {
  return (
    <section
      aria-labelledby="how-it-works-heading"
      className="not-prose my-16 rounded-2xl border bg-muted/40 px-6 py-14 sm:px-10"
    >
      <div className="mx-auto max-w-2xl text-center">
        <h2
          id="how-it-works-heading"
          className="text-balance font-cal text-3xl tracking-tight sm:text-4xl"
        >
          How it works
        </h2>
        <p className="mt-3 text-pretty text-muted-foreground leading-relaxed">
          Get up and running in three simple steps — from your first monitor to
          a public status page your users will love.
        </p>
      </div>

      <ol className="relative mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-3">
        {steps.map((step, index) => {
          const Icon = step.icon;
          const isLast = index === steps.length - 1;

          return (
            <li key={step.title} className="relative">
              <Card className="h-full transition-colors hover:border-foreground/20">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <span className="flex size-11 items-center justify-center rounded-lg border bg-background text-foreground">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <span
                      className="flex size-7 items-center justify-center rounded-full bg-foreground font-medium text-background text-sm tabular-nums"
                      aria-hidden="true"
                    >
                      {index + 1}
                    </span>
                  </div>
                  <CardTitle className="mt-4 text-lg">{step.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-pretty leading-relaxed">
                    {step.description}
                  </CardDescription>
                </CardContent>
              </Card>

              {!isLast ? (
                <div
                  aria-hidden="true"
                  className={cn(
                    "-right-5 -translate-y-1/2 pointer-events-none absolute top-1/2 z-10 hidden items-center md:flex",
                  )}
                >
                  <span className="h-px w-6 border-muted-foreground/40 border-t border-dashed" />
                  <svg
                    className="size-3 text-muted-foreground/60"
                    viewBox="0 0 12 12"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M2 2L8 6L2 10"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              ) : null}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
