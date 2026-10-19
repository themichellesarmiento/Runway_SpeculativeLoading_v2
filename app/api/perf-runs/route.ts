import { supabase } from "@/lib/supabase/createClient";

interface PerfRunBody {
  description: string;
  perfModeOn: boolean;
  duration: number;
  outcome?: "success" | "rolled-back";
}

export async function POST(request: Request) {
  const body: PerfRunBody = await request.json();

  const { data, error } = await supabase
    .from("PerfRun")
    .insert({
      description: body.description,
      perfModeOn: body.perfModeOn,
      duration: body.duration,
      outcome: body.outcome ?? "success",
    })
    .select()
    .single();

  if (error) return Response.json({ error: error.message }, { status: 500 });
  return Response.json(data);
}

export async function GET() {
  const { data: summary, error } = await supabase.rpc("perf_summary");
  if (error) return Response.json({ error: error.message }, { status: 500 });
  return Response.json({ summary });
}