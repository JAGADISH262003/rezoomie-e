
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Lightbulb } from "lucide-react";
import { Link } from "react-router-dom";

const tips = [
    { text: "5 Tips to Land Your Dream Job", link: "/blog/5-tips" },
    { text: "Best Practices for Portfolio Design", link: "/blog/portfolio-design" },
    { text: "How to Write a Killer Cover Letter", link: "/blog/cover-letter" },
];

const QuickTips = () => {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-xl font-bold">
                    <Lightbulb size={22} /> Get Inspired
                </CardTitle>
            </CardHeader>
            <CardContent>
                <ul className="space-y-3">
                    {tips.map((tip, index) => (
                        <li key={index}>
                            <Link to={tip.link} className="story-link">
                                <span className="text-sm text-muted-foreground group-hover:text-primary transition-colors">{tip.text}</span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </CardContent>
        </Card>
    )
}

export default QuickTips;
