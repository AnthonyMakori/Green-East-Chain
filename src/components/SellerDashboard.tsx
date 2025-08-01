import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Plus, Package, Clock, CheckCircle, TrendingUp, DollarSign, Leaf } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useEWaste } from '@/contexts/EWasteContext';
import { useToast } from '@/hooks/use-toast';
import ListingForm from './seller/ListingForm';

const SellerDashboard = () => {
  const { user } = useAuth();
  const { listings, addListing, markAsCollected } = useEWaste();
  const { toast } = useToast();
  
  const [showForm, setShowForm] = useState(false);

  const userListings = listings.filter(listing => listing.sellerId === user?.id);

  const handleSubmit = (formData: any) => {
    addListing({
      sellerId: user!.id,
      sellerName: user!.name,
      itemType: formData.itemType,
      brand: formData.brand,
      model: formData.model,
      condition: formData.condition,
      weight: parseFloat(formData.weight),
      price: parseFloat(formData.price),
      description: formData.description,
      location: formData.location
    });

    toast({
      title: "Listing created successfully!",
      description: "Your e-waste item is now available for buyers to purchase.",
    });

    setShowForm(false);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'available':
        return <Badge variant="secondary"><Clock className="w-3 h-3 mr-1" />Available</Badge>;
      case 'pickup_confirmed':
        return <Badge variant="outline"><Package className="w-3 h-3 mr-1" />Pickup Confirmed</Badge>;
      case 'collected':
        return <Badge variant="default"><CheckCircle className="w-3 h-3 mr-1" />Collected</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const getSellerStats = () => {
    const totalEarnings = userListings
      .filter(listing => listing.status === 'collected')
      .reduce((sum, listing) => sum + listing.price, 0);
    
    const totalWeight = userListings.reduce((sum, listing) => sum + listing.weight, 0);
    const carbonSaved = (totalWeight * 2.5).toFixed(1);
    const pendingPickups = userListings.filter(listing => listing.status === 'pickup_confirmed').length;
    
    return { totalEarnings, totalWeight, carbonSaved, pendingPickups };
  };

  const stats = getSellerStats();

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold text-primary">Seller Dashboard</h1>
            <p className="text-muted-foreground">Welcome back, {user?.name}! Manage your e-waste listings.</p>
          </div>
          <Button onClick={() => setShowForm(!showForm)} className="gap-2">
            <Plus className="w-4 h-4" />
            {showForm ? 'Cancel' : 'List E-Waste'}
          </Button>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Listings</p>
                  <p className="text-2xl font-bold">{userListings.length}</p>
                </div>
                <Package className="w-8 h-8 text-primary" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Earnings</p>
                  <p className="text-2xl font-bold">KSh {stats.totalEarnings.toLocaleString()}</p>
                </div>
                <DollarSign className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Pending Pickups</p>
                  <p className="text-2xl font-bold">{stats.pendingPickups}</p>
                </div>
                <Clock className="w-8 h-8 text-orange-500" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">CO₂ Impact</p>
                  <p className="text-2xl font-bold">{stats.carbonSaved}kg</p>
                </div>
                <Leaf className="w-8 h-8 text-green-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="listings" className="space-y-6">
          <TabsList>
            <TabsTrigger value="listings">My Listings ({userListings.length})</TabsTrigger>
            <TabsTrigger value="new" onClick={() => setShowForm(true)}>
              New Listing
            </TabsTrigger>
          </TabsList>

          <TabsContent value="listings">
            <div className="grid gap-4">
              {userListings.length === 0 ? (
                <Card>
                  <CardContent className="text-center py-12">
                    <Package className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                    <h3 className="text-lg font-semibold mb-2">No listings yet</h3>
                    <p className="text-muted-foreground mb-4">
                      Start earning from your e-waste by creating your first listing!
                    </p>
                    <Button onClick={() => setShowForm(true)} className="gap-2">
                      <Plus className="w-4 h-4" />
                      Create First Listing
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                userListings.map(listing => (
                  <Card key={listing.id} className="hover:shadow-md transition-shadow border-l-4 border-l-primary">
                    <CardHeader className="pb-3">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <CardTitle className="text-lg font-semibold">
                            {listing.brand} {listing.model}
                          </CardTitle>
                          <CardDescription className="flex items-center gap-4 mt-2">
                            <span className="font-medium">{listing.itemType}</span>
                            <span>•</span>
                            <span>{listing.weight}kg</span>
                            <span>•</span>
                            <span>{listing.location}</span>
                          </CardDescription>
                        </div>
                        <div className="text-right">
                          {getStatusBadge(listing.status)}
                          <p className="text-lg font-semibold text-primary mt-1">
                            KSh {listing.price.toLocaleString()}
                          </p>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {listing.description}
                      </p>
                      
                      {listing.status === 'pickup_confirmed' && (
                        <div className="bg-orange-50 border border-orange-200 p-4 rounded-lg">
                          <div className="flex items-center gap-2 mb-2">
                            <Clock className="w-4 h-4 text-orange-600" />
                            <p className="text-sm font-medium text-orange-800">Pickup Confirmed</p>
                          </div>
                          <div className="space-y-1 text-sm text-orange-700">
                            <p><strong>Buyer:</strong> {listing.buyerName}</p>
                            <p><strong>Pickup Date:</strong> {listing.pickupDate}</p>
                          </div>
                          <Button 
                            size="sm" 
                            className="mt-3 bg-orange-600 hover:bg-orange-700"
                            onClick={() => markAsCollected(listing.id)}
                          >
                            <CheckCircle className="w-4 h-4 mr-2" />
                            Mark as Collected
                          </Button>
                        </div>
                      )}
                      
                      {listing.status === 'collected' && (
                        <div className="bg-green-50 border border-green-200 p-3 rounded-lg">
                          <div className="flex items-center gap-2">
                            <CheckCircle className="w-4 h-4 text-green-600" />
                            <p className="text-sm font-medium text-green-800">
                              Successfully collected! Payment processed.
                            </p>
                          </div>
                        </div>
                      )}
                      
                      <div className="flex justify-between items-center text-xs text-muted-foreground pt-2 border-t">
                        <span>Posted: {listing.datePosted}</span>
                        <span>Condition: {listing.condition}</span>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </TabsContent>

          <TabsContent value="new">
            {showForm ? (
              <ListingForm 
                onSubmit={handleSubmit}
                onCancel={() => setShowForm(false)}
              />
            ) : (
              <Card>
                <CardContent className="text-center py-12">
                  <Plus className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-lg font-semibold mb-2">Create New Listing</h3>
                  <p className="text-muted-foreground mb-4">
                    List your e-waste items and connect with verified buyers in your area.
                  </p>
                  <Button onClick={() => setShowForm(true)} className="gap-2">
                    <Plus className="w-4 h-4" />
                    Start Listing
                  </Button>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default SellerDashboard;