
import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";
import { Sparkles, FileText } from "lucide-react";
import { Link } from "react-router-dom";

const templates = [
    { title: "Minimalist Resume", img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400" },
    { title: "Creative Portfolio", img: "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=400" },
    { title: "Corporate Resume", img: "https://images.unsplash.com/photo-1649972904349-6e44c42644a7?w=400" },
    { title: "Photo Gallery Portfolio", img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400" }
];

const TemplateSpotlight = () => {
    return (
        <div>
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2"><Sparkles /> Template Spotlight</h2>
            <Carousel opts={{ align: "start" }} className="w-full">
                <CarouselContent>
                    {templates.map((template, index) => (
                        <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/4">
                            <Card className="group overflow-hidden">
                                <CardContent className="p-0 relative">
                                    <img src={template.img} alt={template.title} className="aspect-[3/4] w-full object-cover transition-transform group-hover:scale-105" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                                    <div className="absolute bottom-0 left-0 p-4 w-full">
                                        <h3 className="font-bold text-white text-md">{template.title}</h3>
                                        <Button asChild size="sm" className="w-full mt-2 hover-scale">
                                            <Link to="/templates">
                                                <FileText className="mr-2" />
                                                Use Template
                                            </Link>
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        </CarouselItem>
                    ))}
                </CarouselContent>
                <CarouselPrevious className="hidden sm:flex" />
                <CarouselNext className="hidden sm:flex" />
            </Carousel>
        </div>
    )
}

export default TemplateSpotlight;
