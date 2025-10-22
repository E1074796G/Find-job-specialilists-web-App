import { Provider } from "@/types/provider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { RatingStars } from "./RatingStars";
import { MapPin, CheckCircle2, Clock } from "lucide-react";

interface ProviderCardProps {
  provider: Provider;
  onViewDetails: (provider: Provider) => void;
}

export const ProviderCard = ({ provider, onViewDetails }: ProviderCardProps) => {
  return (
    <article className="bg-card rounded-lg shadow-card hover:shadow-hover transition-all duration-300 overflow-hidden group">
      <div className="relative h-48 overflow-hidden">
        <img
          src={provider.profilePhoto}
          alt={`${provider.name} profile photo`}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {provider.verified && (
          <div className="absolute top-3 right-3 bg-primary text-primary-foreground px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1">
            <CheckCircle2 size={14} />
            Verified
          </div>
        )}
        {provider.availableNow && (
          <div className="absolute top-3 left-3 bg-accent text-accent-foreground px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1">
            <Clock size={14} />
            Available Now
          </div>
        )}
      </div>
      
      <div className="p-5">
        <h3 className="text-xl font-bold text-foreground mb-1">{provider.name}</h3>
        
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
          <MapPin size={14} />
          <span>{provider.location.city}</span>
          <span className="text-muted">•</span>
          <span>{provider.yearsExperience} years exp.</span>
        </div>

        <div className="flex flex-wrap gap-1 mb-3">
          {provider.jobTypes.map((jobType) => (
            <Badge key={jobType} variant="secondary" className="text-xs">
              {jobType}
            </Badge>
          ))}
        </div>

        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {provider.shortDescription}
        </p>

        <div className="flex items-center justify-between mb-4">
          <RatingStars rating={provider.rating} />
          {provider.hourlyRate && (
            <span className="text-lg font-bold text-primary">
              £{provider.hourlyRate}/hr
            </span>
          )}
          {provider.priceRange && !provider.hourlyRate && (
            <span className="text-lg font-bold text-primary">
              {provider.priceRange}
            </span>
          )}
        </div>

        <div className="flex flex-wrap gap-1 mb-4">
          {provider.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="text-xs px-2 py-1 bg-secondary text-secondary-foreground rounded"
            >
              {tag}
            </span>
          ))}
        </div>

        <Button
          onClick={() => onViewDetails(provider)}
          className="w-full"
          aria-label={`View details for ${provider.name}`}
        >
          View Details & Contact
        </Button>
      </div>
    </article>
  );
};
