import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const schedule = {
  Monday: [{ time: "9:00 AM", activity: "Morning Meditation" }],
  Wednesday: [{ time: "8:00 PM", activity: "Journaling" }],
  Friday: [{ time: "7:00 AM", activity: "Morning Meditation" }],
};

export default function PlannerPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Interactive Self-Care Planner</h1>
        <p className="text-muted-foreground">Schedule meditation and journaling to build proactive self-care habits.</p>
      </div>

      <div className="overflow-x-auto">
        <div className="grid grid-cols-7 min-w-[800px] gap-2">
          {days.map(day => (
            <div key={day} className="bg-card border rounded-lg p-2">
              <h3 className="font-headline text-center mb-4">{day}</h3>
              <div className="space-y-2">
                {(schedule[day as keyof typeof schedule] || []).map((item, index) => (
                  <Card key={index} className="bg-primary/10">
                    <CardContent className="p-2">
                      <p className="font-semibold text-sm font-body">{item.activity}</p>
                      <p className="text-xs text-muted-foreground">{item.time}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
