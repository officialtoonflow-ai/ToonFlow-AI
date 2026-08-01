import { Card, CardContent } from "@/components/ui/card";

export default function Preview() {
  return (
    <section className="bg-slate-950 px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <Card className="border-blue-500/20 bg-slate-900">
          <CardContent className="p-8">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-white">
                AI Processing
              </h2>

              <span className="rounded-full bg-blue-600 px-3 py-1 text-sm text-white">
                78%
              </span>
            </div>

            <div className="h-3 w-full overflow-hidden rounded-full bg-slate-700">
              <div className="h-full w-[78%] rounded-full bg-blue-600"></div>
            </div>

            <p className="mt-6 text-slate-300">
              Generating Cartoon...
            </p>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              <div className="rounded-lg bg-slate-800 p-5">
                <p className="text-slate-400">Frames</p>
                <h3 className="mt-2 text-2xl font-bold text-white">1240</h3>
              </div>

              <div className="rounded-lg bg-slate-800 p-5">
                <p className="text-slate-400">Characters</p>
                <h3 className="mt-2 text-2xl font-bold text-white">3</h3>
              </div>

              <div className="rounded-lg bg-slate-800 p-5">
                <p className="text-slate-400">Resolution</p>
                <h3 className="mt-2 text-2xl font-bold text-white">4K</h3>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}