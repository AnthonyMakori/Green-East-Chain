import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Search, Package, MapPin, Calendar, ShoppingCart } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useEWaste } from '@/contexts/EWasteContext';
import { useToast } from '@/hooks/use-toast';

const BuyerDashboard = () => {
  const { user } = useAuth();
  const { listings, confirmPickup } = useEWaste();
  const { toast } = useToast();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterCondition, setFilterCondition] = useState('all');

  const availableListings = listings.filter(listing => listing.status === 'available');
  const myPurchases = listings.filter(listing => listing.buyerId === user?.id);

  const filteredListings = availableListings.filter(listing => {
    const matchesSearch = listing.itemType.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         listing.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         listing.model.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesType = filterType === 'all' || listing.itemType === filterType;
    const matchesCondition = filterCondition === 'all' || listing.condition === filterCondition;
    
    return matchesSearch && matchesType && matchesCondition;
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

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-primary">Buyer Dashboard</h1>
          <p className="text-muted-foreground">Welcome back, {user?.name}</p>
        </div>

        <Tabs defaultValue="browse" className="space-y-6">
          <TabsList>
            <TabsTrigger value="browse">Browse E-Waste</TabsTrigger>
            <TabsTrigger value="purchases">My Purchases ({myPurchases.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="browse">
            {/* Filters */}
            <Card className="mb-6">
              <CardContent className="pt-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search items..."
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
                      <SelectItem value="Laptop">Laptop</SelectItem>
                      <SelectItem value="Desktop Computer">Desktop Computer</SelectItem>
                      <SelectItem value="Monitor">Monitor</SelectItem>
                      <SelectItem value="Smartphone">Smartphone</SelectItem>
                      <SelectItem value="Tablet">Tablet</SelectItem>
                      <SelectItem value="Printer">Printer</SelectItem>
                      <SelectItem value="TV">TV</SelectItem>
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

                  <div className="text-sm text-muted-foreground flex items-center">
                    <Package className="w-4 h-4 mr-2" />
                    {filteredListings.length} items available
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Listings Grid */}
            <div className="grid gap-4">
              {filteredListings.length === 0 ? (
                <Card>
                  <CardContent className="text-center py-8">
                    <Package className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                    <p className="text-muted-foreground">No e-waste items match your search criteria.</p>
                  </CardContent>
                </Card>
              ) : (
                filteredListings.map(listing => (
                  <Card key={listing.id} className="hover:shadow-md transition-shadow">
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-lg">{listing.brand} {listing.model}</CardTitle>
                          <CardDescription className="flex items-center gap-4">
                            <span>{listing.itemType} • {listing.weight}kg</span>
                            <span className="flex items-center gap-1">
                              <MapPin className="w-3 h-3" />
                              {listing.location}
                            </span>
                          </CardDescription>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-primary">KSh {listing.price.toLocaleString()}</p>
                          <Badge variant="secondary">{listing.condition}</Badge>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-4">{listing.description}</p>
                      
                      <div className="flex justify-between items-center">
                        <div className="text-xs text-muted-foreground">
                          <p>Seller: {listing.sellerName}</p>
                          <p>Posted: {listing.datePosted}</p>
                        </div>
                        
                        <Button onClick={() => handleConfirmPickup(listing.id)} className="gap-2">
                          <ShoppingCart className="w-4 h-4" />
                          Confirm Pickup
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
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