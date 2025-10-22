import { Provider } from "@/types/provider";
import { ProviderCard } from "./ProviderCard";
import { Skeleton } from "@/components/ui/skeleton";

interface ProviderListProps {
  providers: Provider[];
  onViewDetails: (provider: Provider) => void;
  isLoading?: boolean;
}

export const ProviderList = ({ providers, onViewDetails, isLoading }: ProviderListProps) => {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="bg-card rounded-lg shadow-card overflow-hidden">
            <Skeleton className="h-48 w-full" />
            <div className="p-5 space-y-3">
              <Skeleton className="h-6 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-10 w-full" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (providers.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="max-w-md mx-auto">
          <h3 className="text-2xl font-bold text-foreground mb-2">
            No providers found
          </h3>
          <p className="text-muted-foreground mb-6">
            Try adjusting your search criteria or browse all providers
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {providers.map((provider) => (
        <ProviderCard
          key={provider.id}
          provider={provider}
          onViewDetails={onViewDetails}
        />
      ))}
    </div>
  );
};
