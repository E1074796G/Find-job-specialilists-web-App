import { Provider } from "@/types/provider";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { RatingStars } from "./RatingStars";
import { ContactForm } from "./ContactForm";
import { MapPin, Mail, Phone, CheckCircle2, Award } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";

interface ProviderDetailModalProps {
  provider: Provider | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const ProviderDetailModal = ({
  provider,
  open,
  onOpenChange,
}: ProviderDetailModalProps) => {
  if (!provider) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] p-0">
        <ScrollArea className="max-h-[90vh]">
          <div className="relative">
            <div className="h-64 overflow-hidden">
              <img
                src={provider.profilePhoto}
                alt={`${provider.name} profile`}
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className="p-6 md:p-8">
              <DialogHeader className="mb-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <DialogTitle className="text-3xl font-bold mb-2">
                      {provider.name}
                    </DialogTitle>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {provider.jobTypes.map((jobType) => (
                        <Badge key={jobType} variant="secondary">
                          {jobType}
                        </Badge>
                      ))}
                    </div>
                    <RatingStars rating={provider.rating} size={18} />
                  </div>
                  {provider.verified && (
                    <div className="flex items-center gap-2 bg-primary text-primary-foreground px-3 py-2 rounded-lg">
                      <CheckCircle2 size={20} />
                      <span className="font-medium">Verified</span>
                    </div>
                  )}
                </div>
              </DialogHeader>

              <div className="grid md:grid-cols-3 gap-6 mb-6">
                <div className="md:col-span-2 space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                      <Award className="text-primary" size={20} />
                      About
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {provider.longDescription}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-3">Skills & Specialties</h3>
                    <div className="flex flex-wrap gap-2">
                      {provider.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-sm"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {provider.gallery.length > 0 && (
                    <div>
                      <h3 className="text-lg font-semibold mb-3">Work Gallery</h3>
                      <div className="grid grid-cols-2 gap-3">
                        {provider.gallery.map((image, index) => (
                          <img
                            key={index}
                            src={image}
                            alt={`Work example ${index + 1}`}
                            className="w-full h-48 object-cover rounded-lg"
                          />
                        ))}
                      </div>
                    </div>
                  )}

                  <div>
                    <h3 className="text-lg font-semibold mb-3">
                      Reviews ({provider.reviews.length})
                    </h3>
                    <div className="space-y-4">
                      {provider.reviews.map((review) => (
                        <div key={review.id} className="bg-secondary/50 rounded-lg p-4">
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-medium">{review.name}</span>
                            <RatingStars rating={review.rating} size={14} showNumber={false} />
                          </div>
                          <p className="text-sm text-muted-foreground">{review.comment}</p>
                          {review.date && (
                            <p className="text-xs text-muted-foreground mt-2">
                              {new Date(review.date).toLocaleDateString()}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="bg-muted/50 rounded-lg p-4 space-y-3">
                    <div className="flex items-center gap-3 text-sm">
                      <MapPin className="text-primary" size={18} />
                      <div>
                        <p className="font-medium">Location</p>
                        <p className="text-muted-foreground">
                          {provider.location.city}, {provider.location.postcode}
                        </p>
                      </div>
                    </div>

                    <Separator />

                    <div className="flex items-center gap-3 text-sm">
                      <Award className="text-primary" size={18} />
                      <div>
                        <p className="font-medium">Experience</p>
                        <p className="text-muted-foreground">
                          {provider.yearsExperience} years
                        </p>
                      </div>
                    </div>

                    {(provider.hourlyRate || provider.priceRange) && (
                      <>
                        <Separator />
                        <div className="text-sm">
                          <p className="font-medium mb-1">Pricing</p>
                          <p className="text-2xl font-bold text-primary">
                            {provider.hourlyRate
                              ? `£${provider.hourlyRate}/hr`
                              : provider.priceRange}
                          </p>
                        </div>
                      </>
                    )}

                    <Separator />

                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        <Mail className="text-primary" size={16} />
                        <a
                          href={`mailto:${provider.contactEmail}`}
                          className="text-primary hover:underline"
                        >
                          {provider.contactEmail}
                        </a>
                      </div>
                      {provider.phone && (
                        <div className="flex items-center gap-2">
                          <Phone className="text-primary" size={16} />
                          <a
                            href={`tel:${provider.phone}`}
                            className="text-primary hover:underline"
                          >
                            {provider.phone}
                          </a>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="bg-muted/50 rounded-lg p-4">
                    <h3 className="text-lg font-semibold mb-4">Contact {provider.name}</h3>
                    <ContactForm
                      provider={provider}
                      onSuccess={() => onOpenChange(false)}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
};
