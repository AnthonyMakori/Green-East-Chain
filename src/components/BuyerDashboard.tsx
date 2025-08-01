import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Package, Calendar, ShoppingCart, TrendingUp, Leaf } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useEWaste } from '@/contexts/EWasteContext';
import { useToast } from '@/hooks/use-toast';
import BuyerFilters from './buyer/BuyerFilters';
import EWasteCard from './buyer/EWasteCard';

const BuyerDashboard = () => {
  const { user } = useAuth();
  const { listings, confirmPickup } = useEWaste();
  const { toast } = useToast();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterCondition, setFilterCondition] = useState('all');
  const [filterLocation, setFilterLocation] = useState('all');
  const [priceRange, setPriceRange] = useState('all');

  const availableListings = listings.filter(listing => listing.status === 'available');
  const myPurchases = listings.filter(listing => listing.buyerId === user?.id);

  const filteredListings = availableListings.filter(listing => {
    const matchesSearch = listing.itemType.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         listing.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         listing.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         listing.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesType = filterType === 'all' || listing.itemType === filterType;
    const matchesCondition = filterCondition === 'all' || listing.condition === filterCondition;
    const matchesLocation = filterLocation === 'all' || listing.location.includes(filterLocation);
    
    let matchesPrice = true;
    if (priceRange !== 'all') {
      const price = listing.price;
      switch (priceRange) {
        case '0-5000': matchesPrice = price <= 5000; break;
        case '5000-15000': matchesPrice = price > 5000 && price <= 15000; break;
        case '15000-50000': matchesPrice = price > 15000 && price <= 50000; break;
        case '50000+': matchesPrice = price > 50000; break;
      }
    }
    
    return matchesSearch && matchesType && matchesCondition && matchesLocation && matchesPrice;
  });

  const handleConfirmPickup = (listingId: string) => {
    const pickupDate = new Date();
    pickupDate.setDate(pickupDate.getDate() + 2); // 2 days from now
    
    confirmPickup(
      listingId, 
      user!.id, 
      user!.name, 
      pickupDate.toISOString().split('T')[0]
    );

    toast({
      title: "Pickup confirmed",
      description: "The seller has been notified of your pickup request",
    });
  };

  const clearFilters = () => {
    setSearchTerm('');
    setFilterType('all');
    setFilterCondition('all');
    setFilterLocation('all');
    setPriceRange('all');
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pickup_confirmed':
        return <Badge variant="outline"><Package className="w-3 h-3 mr-1" />Pickup Confirmed</Badge>;
      case 'collected':
        return <Badge variant="default"><ShoppingCart className="w-3 h-3 mr-1" />Collected</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const getTotalStats = () => {
    const totalSpent = myPurchases.reduce((sum, purchase) => sum + purchase.price, 0);
    const totalWeight = myPurchases.reduce((sum, purchase) => sum + purchase.weight, 0);
    const carbonSaved = (totalWeight * 2.5).toFixed(1);
    return { totalSpent, totalWeight, carbonSaved };
  };

  const stats = getTotalStats();

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-primary">Buyer Dashboard</h1>
          <p className="text-muted-foreground">Welcome back, {user?.name}! Find sustainable e-waste solutions.</p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Purchases</p>
                  <p className="text-2xl font-bold">{myPurchases.length}</p>
                </div>
                <ShoppingCart className="w-8 h-8 text-primary" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Spent</p>
                  <p className="text-2xl font-bold">KSh {stats.totalSpent.toLocaleString()}</p>
                </div>
                <TrendingUp className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Weight Recycled</p>
                  <p className="text-2xl font-bold">{stats.totalWeight}kg</p>
                </div>
                <Package className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">CO₂ Saved</p>
                  <p className="text-2xl font-bold">{stats.carbonSaved}kg</p>
                </div>
                <Leaf className="w-8 h-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="browse" className="space-y-6">
          <TabsList>
            <TabsTrigger value="browse">Browse E-Waste</TabsTrigger>
            <TabsTrigger value="purchases">My Purchases ({myPurchases.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="browse">
            <BuyerFilters
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              filterType={filterType}
              setFilterType={setFilterType}
              filterCondition={filterCondition}
              setFilterCondition={setFilterCondition}
              filterLocation={filterLocation}
              setFilterLocation={setFilterLocation}
              priceRange={priceRange}
              setPriceRange={setPriceRange}
              filteredCount={filteredListings.length}
              onClearFilters={clearFilters}
            />

            {/* Listings Grid */}
            <div className="grid gap-4">
              {filteredListings.length === 0 ? (
                <Card>
                  <CardContent className="text-center py-12">
                    <Package className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                    <h3 className="text-lg font-semibold mb-2">No items found</h3>
                    <p className="text-muted-foreground">
                      {availableListings.length === 0 
                        ? "No e-waste items are currently available for purchase."
                        : "No e-waste items match your current filters. Try adjusting your search criteria."
                      }
                    </p>
                  </CardContent>
                </Card>
              ) : (
                filteredListings.map(listing => (
                  <EWasteCard 
                    key={listing.id} 
                    listing={listing} 
                    onConfirmPickup={handleConfirmPickup}
                  />
                ))
              )}
            </div>
          </TabsContent>

          <TabsContent value="purchases">
            <div className="grid gap-4">
              {myPurchases.length === 0 ? (
                <Card>
                  <CardContent className="text-center py-8">
                    <ShoppingCart className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                    <p className="text-muted-foreground">You haven't made any purchases yet.</p>
                  </CardContent>
                </Card>
              ) : (
                myPurchases.map(listing => (
                  <Card key={listing.id}>
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-lg">{listing.brand} {listing.model}</CardTitle>
                          <CardDescription>{listing.itemType} • {listing.weight}kg • {listing.location}</CardDescription>
                        </div>
                        <div className="text-right">
                          {getStatusBadge(listing.status)}
                          <p className="text-lg font-semibold text-primary mt-1">KSh {listing.price.toLocaleString()}</p>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-3">{listing.description}</p>
                      
                      <div className="bg-muted p-3 rounded-lg mb-3">
                        <p className="text-sm font-medium">Purchase Details:</p>
                        <p className="text-sm text-muted-foreground">Seller: {listing.sellerName}</p>
                        {listing.pickupDate && (
                          <p className="text-sm text-muted-foreground flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            Pickup Date: {listing.pickupDate}
                          </p>
                        )}
                      </div>
                      
                      <div className="flex justify-between items-center text-xs text-muted-foreground">
                        <span>Condition: {listing.condition}</span>
                        <span>Posted: {listing.datePosted}</span>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default BuyerDashboard;