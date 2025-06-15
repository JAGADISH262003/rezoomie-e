
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { History, PenSquare, Share2 } from "lucide-react";

const activities = [
    { action: "Edited resume", title: "Product Manager", time: "2h ago", icon: PenSquare, user: "U" },
    { action: "Shared portfolio", title: "UX/UI Showcase", time: "1d ago", icon: Share2, user: "U" },
    { action: "Edited resume", title: "Software Engineer", time: "3d ago", icon: PenSquare, user: "U" },
];

const RecentActivity = () => {
  return (
    <Card>
        <CardHeader>
            <CardTitle className="flex items-center gap-2 text-2xl font-bold">
                <History />
                Recent Activity
            </CardTitle>
        </CardHeader>
        <CardContent>
            <ul className="space-y-4">
                {activities.map((activity, index) => (
                    <li key={index} className="flex items-center space-x-4">
                        <Avatar>
                            <AvatarImage />
                            <AvatarFallback className="bg-primary/20 text-primary">
                                <activity.icon size={20}/>
                            </AvatarFallback>
                        </Avatar>
                        <div className="flex-grow">
                            <p className="font-medium">{activity.action} <span className="text-primary font-semibold">'{activity.title}'</span></p>
                        </div>
                        <p className="text-sm text-muted-foreground">{activity.time}</p>
                    </li>
                ))}
            </ul>
        </CardContent>
    </Card>
  )
}

export default RecentActivity;
