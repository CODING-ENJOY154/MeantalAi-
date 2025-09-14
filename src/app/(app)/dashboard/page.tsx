import { MoodTracker } from "./components/mood-tracker";
import { MoodChart } from "./components/mood-chart";
import { AvatarDisplay } from "./components/avatar";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Medal, Zap } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="grid gap-6 md:gap-8">
      <div className="grid gap-6 lg:grid-cols-3 lg:gap-8">
        <div className="lg:col-span-2">
          <MoodTracker />
        </div>

        <div className="space-y-6 lg:space-y-8">
          <Card className="flex flex-col items-center justify-center text-center">
            <CardHeader>
              <CardTitle className="font-headline">Your Companion</CardTitle>
            </CardHeader>
            <CardContent>
              <AvatarDisplay mood="Happy" />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Rewards</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center p-4 rounded-lg bg-primary/10 border border-primary/20">
                <div className="flex items-center gap-2">
                  <Zap className="w-6 h-6 text-primary" />
                  <span className="font-body font-semibold">Total Points</span>
                </div>
                <Badge variant="secondary" className="text-lg bg-primary/20 text-primary-foreground">1,250</Badge>
              </div>
              <div className="space-y-2">
                <h4 className="font-body font-semibold flex items-center gap-2"><Medal className="w-5 h-5 text-amber-500" /> Badges</h4>
                <div className="flex flex-wrap gap-2">
                  <Badge className="bg-accent/80 text-accent-foreground hover:bg-accent">7-Day Streak</Badge>
                  <Badge variant="outline">Mindful Minute</Badge>
                  <Badge variant="outline">Dream Explorer</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      
      <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
        <MoodChart />
        
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Today's Plan</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4 p-3 rounded-lg bg-card border transition-all hover:border-primary/50 hover:bg-primary/5">
              <CheckCircle2 className="w-6 h-6 text-green-500" />
              <div>
                <p className="font-semibold font-body">Morning Meditation</p>
                <p className="text-sm text-muted-foreground">5 minutes of guided breathing to start your day.</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-3 rounded-lg bg-card border transition-all hover:border-primary/50 hover:bg-primary/5">
              <CheckCircle2 className="w-6 h-6 text-muted-foreground/50" />
              <div>
                <p className="font-semibold font-body">Afternoon Journaling</p>
                <p className="text-sm text-muted-foreground">Reflect on your day and thoughts.</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
