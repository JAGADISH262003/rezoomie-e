
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Button } from "@/components/ui/button";
import { Pin, Pencil, Share2, Download } from "lucide-react";

const pinnedItems = [
    { title: "Software Engineer Resume", lastEdited: "2 days ago", img: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400" },
    { title: "UX Designer Portfolio", lastEdited: "5 days ago", img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400" },
    { title: "Marketing Pro Resume", lastEdited: "1 week ago", img: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=400" },
];

const PinnedItems = () => {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-2xl font-bold">
                    <Pin /> Pinned Items
                </CardTitle>
            </CardHeader>
            <CardContent className="px-12">
                <Carousel opts={{ align: "start", loop: true }} className="w-full">
                    <CarouselContent>
                        {pinnedItems.map((item, index) => (
                            <CarouselItem key={index} className="md:basis-1/2">
                                <Card className="group relative overflow-hidden">
                                    <CardContent className="p-0">
                                        <img src={item.img} alt={item.title} className="aspect-video w-full object-cover transition-transform group-hover:scale-105" />
                                    </CardContent>
                                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
                                    <div className="absolute bottom-0 left-0 p-4">
                                        <h3 className="font-bold text-white text-lg">{item.title}</h3>
                                        <p className="text-sm text-white/80">Last edited: {item.lastEdited}</p>
                                    </div>
                                    <div className="absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <Button size="icon" variant="secondary"><Pencil size={16} /></Button>
                                        <Button size="icon" variant="secondary"><Share2 size={16} /></Button>
                                        <Button size="icon" variant="secondary"><Download size={16} /></Button>
                                    </div>
                                </Card>
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                    <CarouselPrevious className="hidden sm:flex" />
                    <CarouselNext className="hidden sm:flex" />
                </Carousel>
            </CardContent>
        </Card>
    )
}

export default PinnedItems;
