import { Search, Package, Filter } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

interface BuyerFiltersProps {
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  filterType: string;
  setFilterType: (type: string) => void;
  filterCondition: string;
  setFilterCondition: (condition: string) => void;
  filterLocation: string;
  setFilterLocation: (location: string) => void;
  priceRange: string;
  setPriceRange: (range: string) => void;
  filteredCount: number;
  onClearFilters: () => void;
}

const BuyerFilters = ({
  searchTerm,
  setSearchTerm,
  filterType,
  setFilterType,
  filterCondition,
  setFilterCondition,
  filterLocation,
  setFilterLocation,
  priceRange,
  setPriceRange,
  filteredCount,
  onClearFilters
}: BuyerFiltersProps) => {
  const hasActiveFilters = searchTerm || filterType !== 'all' || filterCondition !== 'all' || 
                          filterLocation !== 'all' || priceRange !== 'all';

  return (
    <Card className="mb-6">
      <CardContent className="pt-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-primary" />
            <h3 className="font-semibold">Filter E-Waste Items</h3>
          </div>
          {hasActiveFilters && (
            <Button variant="outline" size="sm" onClick={onClearFilters}>
              Clear Filters
            </Button>
          )}
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-4">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search items, brands..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <Select value={filterType} onValueChange={setFilterType}>
            <SelectTrigger>
              <SelectValue placeholder="Item Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="Laptop">Laptops</SelectItem>
              <SelectItem value="Desktop Computer">Desktop Computers</SelectItem>
              <SelectItem value="Monitor">Monitors</SelectItem>
              <SelectItem value="Smartphone">Smartphones</SelectItem>
              <SelectItem value="Tablet">Tablets</SelectItem>
              <SelectItem value="Printer">Printers</SelectItem>
              <SelectItem value="TV">TVs</SelectItem>
              <SelectItem value="Other">Other</SelectItem>
            </SelectContent>
          </Select>

          <Select value={filterCondition} onValueChange={setFilterCondition}>
            <SelectTrigger>
              <SelectValue placeholder="Condition" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Conditions</SelectItem>
              <SelectItem value="Excellent">Excellent</SelectItem>
              <SelectItem value="Good">Good</SelectItem>
              <SelectItem value="Fair">Fair</SelectItem>
              <SelectItem value="Poor">Poor</SelectItem>
              <SelectItem value="Not Working">Not Working</SelectItem>
            </SelectContent>
          </Select>

          <Select value={filterLocation} onValueChange={setFilterLocation}>
            <SelectTrigger>
              <SelectValue placeholder="Location" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Locations</SelectItem>
              <SelectItem value="Nairobi">Nairobi</SelectItem>
              <SelectItem value="Mombasa">Mombasa</SelectItem>
              <SelectItem value="Kisumu">Kisumu</SelectItem>
              <SelectItem value="Nakuru">Nakuru</SelectItem>
              <SelectItem value="Eldoret">Eldoret</SelectItem>
            </SelectContent>
          </Select>

          <Select value={priceRange} onValueChange={setPriceRange}>
            <SelectTrigger>
              <SelectValue placeholder="Price Range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Prices</SelectItem>
              <SelectItem value="0-5000">KSh 0 - 5,000</SelectItem>
              <SelectItem value="5000-15000">KSh 5,000 - 15,000</SelectItem>
              <SelectItem value="15000-50000">KSh 15,000 - 50,000</SelectItem>
              <SelectItem value="50000+">KSh 50,000+</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Package className="w-4 h-4" />
            <span>{filteredCount} items available</span>
          </div>
          
          {hasActiveFilters && (
            <div className="flex gap-2">
              {searchTerm && <Badge variant="secondary">Search: {searchTerm}</Badge>}
              {filterType !== 'all' && <Badge variant="secondary">Type: {filterType}</Badge>}
              {filterCondition !== 'all' && <Badge variant="secondary">Condition: {filterCondition}</Badge>}
              {filterLocation !== 'all' && <Badge variant="secondary">Location: {filterLocation}</Badge>}
              {priceRange !== 'all' && <Badge variant="secondary">Price: {priceRange}</Badge>}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default BuyerFilters;