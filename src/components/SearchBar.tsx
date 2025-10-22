import { Search, MapPin } from "lucide-react";
import { Input } from "@/components/ui/input";

interface SearchBarProps {
  jobType: string;
  location: string;
  onJobTypeChange: (value: string) => void;
  onLocationChange: (value: string) => void;
}

export const SearchBar = ({
  jobType,
  location,
  onJobTypeChange,
  onLocationChange,
}: SearchBarProps) => {
  return (
    <div className="w-full bg-card rounded-lg shadow-card p-4 md:p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search job type (e.g., plumber, tailor) or provider name"
            value={jobType}
            onChange={(e) => onJobTypeChange(e.target.value)}
            className="pl-10 h-12"
            aria-label="Search by job type or provider name"
          />
        </div>
        <div className="relative">
          <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="City or postcode"
            value={location}
            onChange={(e) => onLocationChange(e.target.value)}
            className="pl-10 h-12"
            aria-label="Search by location"
          />
        </div>
      </div>
    </div>
  );
};
