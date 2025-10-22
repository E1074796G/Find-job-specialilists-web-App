import { useState, useMemo } from "react";
import { Provider } from "@/types/provider";
import { mockProviders } from "@/data/mockProviders";
import { SearchBar } from "@/components/SearchBar";
import { ProviderList } from "@/components/ProviderList";
import { ProviderDetailModal } from "@/components/ProviderDetailModal";
import { useDebounce } from "@/hooks/useDebounce";
import { Briefcase } from "lucide-react";

const Index = () => {
  const [jobTypeSearch, setJobTypeSearch] = useState("");
  const [locationSearch, setLocationSearch] = useState("");
  const [selectedProvider, setSelectedProvider] = useState<Provider | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const debouncedJobType = useDebounce(jobTypeSearch, 300);
  const debouncedLocation = useDebounce(locationSearch, 300);

  const filteredProviders = useMemo(() => {
    let filtered = [...mockProviders];

    // Filter by job type (search in jobTypes, name, tags, and description)
    if (debouncedJobType) {
      const searchLower = debouncedJobType.toLowerCase();
      filtered = filtered.filter((provider) => {
        return (
          provider.name.toLowerCase().includes(searchLower) ||
          provider.jobTypes.some((type) =>
            type.toLowerCase().includes(searchLower)
          ) ||
          provider.tags.some((tag) => tag.toLowerCase().includes(searchLower)) ||
          provider.shortDescription.toLowerCase().includes(searchLower)
        );
      });
    }

    // Filter by location (city or postcode)
    if (debouncedLocation) {
      const searchLower = debouncedLocation.toLowerCase();
      filtered = filtered.filter((provider) => {
        return (
          provider.location.city.toLowerCase().includes(searchLower) ||
          provider.location.postcode.toLowerCase().includes(searchLower)
        );
      });
    }

    // Sort by relevance (exact job type matches first, then by rating)
    if (debouncedJobType) {
      const searchLower = debouncedJobType.toLowerCase();
      filtered.sort((a, b) => {
        const aExactMatch = a.jobTypes.some(
          (type) => type.toLowerCase() === searchLower
        );
        const bExactMatch = b.jobTypes.some(
          (type) => type.toLowerCase() === searchLower
        );

        if (aExactMatch && !bExactMatch) return -1;
        if (!aExactMatch && bExactMatch) return 1;

        // If both or neither match, sort by rating
        return b.rating - a.rating;
      });
    } else {
      // Default sort by rating
      filtered.sort((a, b) => b.rating - a.rating);
    }

    return filtered;
  }, [debouncedJobType, debouncedLocation]);

  const handleViewDetails = (provider: Provider) => {
    setSelectedProvider(provider);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <header className="bg-gradient-primary text-primary-foreground py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="flex items-center justify-center mb-4">
              <Briefcase size={48} className="mr-3" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Local Job Connection Board
            </h1>
            <p className="text-lg md:text-xl opacity-90">
              Find trusted local skilled workers for all your needs
            </p>
          </div>
        </div>
      </header>

      {/* Search Section */}
      <section className="container mx-auto px-4 -mt-8 mb-12">
        <SearchBar
          jobType={jobTypeSearch}
          location={locationSearch}
          onJobTypeChange={setJobTypeSearch}
          onLocationChange={setLocationSearch}
        />
      </section>

      {/* Results Section */}
      <main className="container mx-auto px-4 pb-16">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-foreground">
            {filteredProviders.length} Provider{filteredProviders.length !== 1 ? "s" : ""} Found
          </h2>
          <p className="text-muted-foreground">
            Connect with experienced local professionals
          </p>
        </div>

        <ProviderList
          providers={filteredProviders}
          onViewDetails={handleViewDetails}
        />
      </main>

      {/* Provider Detail Modal */}
      <ProviderDetailModal
        provider={selectedProvider}
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
      />

      {/* Footer */}
      <footer className="bg-card border-t border-border py-8 mt-16">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>&copy; 2024 Local Job Connection Board. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
