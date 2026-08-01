import { Sparkles, Zap, Video } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: Sparkles,
    title: "AI Cartoon Generation",
    description: "Generate professional cartoon videos from simple prompts.",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Create videos in minutes with AI-powered rendering.",
  },
  {
    icon: Video,
    title: "One Click Export",
    description: "Export your videos in high quality instantly.",
  },
];

export default function Features() {
  return (
    <section className="bg-slate-950 px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-12 text-center text-4xl font-bold text-white">
          Why ToonFlow AI?
        </h2>

        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <Card
                key={feature.title}
                className="border-blue-500/20 bg-slate-900"
              >
                <CardContent className="p-8">
                  <Icon className="mb-6 h-10 w-10 text-blue-500" />
                  <h3 className="text-xl font-semibold text-white">
                    {feature.title}
                  </h3>
                  <p className="mt-3 text-slate-400">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}