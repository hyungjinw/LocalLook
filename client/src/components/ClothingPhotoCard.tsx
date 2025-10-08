import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, MessageCircle, Thermometer } from "lucide-react";
import { useState } from "react";

interface ClothingPhotoCardProps {
  id: string;
  imageUrl: string;
  country: string;
  city: string;
  temperature: number;
  likes: number;
  comments: number;
  username: string;
}

export default function ClothingPhotoCard({
  id,
  imageUrl,
  country,
  city,
  temperature,
  likes: initialLikes,
  comments,
  username
}: ClothingPhotoCardProps) {
  const [likes, setLikes] = useState(initialLikes);
  const [isLiked, setIsLiked] = useState(false);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikes(isLiked ? likes - 1 : likes + 1);
    console.log('Like toggled for photo:', id);
  };

  const handleComment = () => {
    console.log('Comment clicked for photo:', id);
  };

  const getTempColor = (temp: number) => {
    if (temp < 10) return "bg-blue-500/90";
    if (temp < 25) return "bg-chart-3/90";
    return "bg-orange-500/90";
  };

  return (
    <Card className="overflow-hidden group" data-testid={`card-photo-${id}`}>
      <div className="relative aspect-[3/4] bg-muted overflow-hidden">
        <div 
          className="absolute inset-0 bg-gradient-to-br from-primary/10 to-chart-2/10"
          style={{ 
            backgroundImage: imageUrl ? `url(${imageUrl})` : undefined,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />
        
        <div className={`absolute top-3 left-3 ${getTempColor(temperature)} backdrop-blur-sm text-white px-3 py-1 rounded-full flex items-center gap-1 text-sm font-medium`}>
          <Thermometer className="h-3 w-3" />
          {temperature}°C
        </div>
        
        <div className="absolute bottom-3 right-3 flex gap-2">
          <Button
            size="icon"
            variant={isLiked ? "default" : "secondary"}
            className="rounded-full backdrop-blur-sm"
            onClick={handleLike}
            data-testid={`button-like-${id}`}
          >
            <Heart className={`h-4 w-4 ${isLiked ? 'fill-current' : ''}`} />
          </Button>
        </div>
      </div>
      
      <div className="p-4 space-y-3">
        <div>
          <h3 className="font-semibold">{country}, {city}</h3>
          <p className="text-sm text-muted-foreground">@{username}</p>
        </div>
        
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <button 
            className="flex items-center gap-1 hover-elevate active-elevate-2 px-2 py-1 rounded-md"
            onClick={handleLike}
            data-testid={`text-likes-${id}`}
          >
            <Heart className={`h-4 w-4 ${isLiked ? 'fill-current text-chart-2' : ''}`} />
            <span>{likes}</span>
          </button>
          <button 
            className="flex items-center gap-1 hover-elevate active-elevate-2 px-2 py-1 rounded-md"
            onClick={handleComment}
            data-testid={`button-comments-${id}`}
          >
            <MessageCircle className="h-4 w-4" />
            <span>{comments}</span>
          </button>
        </div>
      </div>
    </Card>
  );
}
