import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Plus, Package, Clock, CheckCircle } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { useEWaste } from '@/contexts/EWasteContext';
import { useToast } from '@/hooks/use-toast';

const SellerDashboard = () => {
  const { user } = useAuth();
  const { listings, addListing, markAsCollected } = useEWaste();
  const { toast } = useToast();
  
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    itemType: '',
    brand: '',
    model: '',
    condition: '',
    weight: '',
    price: '',
    description: '',
    location: ''
  });

  const userListings = listings.filter(listing => listing.sellerId === user?.id);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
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
      title: "Listing created",
      description: "Your e-waste item has been listed successfully",
    });

    setFormData({
      itemType: '',
      brand: '',
      model: '',
      condition: '',
      weight: '',
      price: '',
      description: '',
      location: ''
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

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold text-primary">Seller Dashboard</h1>
            <p className="text-muted-foreground">Welcome back, {user?.name}</p>
          </div>
          <Button onClick={() => setShowForm(!showForm)} className="gap-2">
            <Plus className="w-4 h-4" />
            List E-Waste
          </Button>
        </div>

        <Tabs defaultValue="listings" className="space-y-6">
          <TabsList>
            <TabsTrigger value="listings">My Listings</TabsTrigger>
            <TabsTrigger value="new" className={showForm ? "bg-primary text-primary-foreground" : ""}>
              {showForm ? "Cancel" : "New Listing"}
            </TabsTrigger>
          </TabsList>

          <TabsContent value="listings">
            <div className="grid gap-4">
              {userListings.length === 0 ? (
                <Card>
                  <CardContent className="text-center py-8">
                    <Package className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                    <p className="text-muted-foreground">No listings yet. Start by creating your first e-waste listing!</p>
                  </CardContent>
                </Card>
              ) : (
                userListings.map(listing => (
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
                      
                      {listing.status === 'pickup_confirmed' && (
                        <div className="bg-muted p-3 rounded-lg mb-3">
                          <p className="text-sm font-medium">Pickup Details:</p>
                          <p className="text-sm text-muted-foreground">Buyer: {listing.buyerName}</p>
                          <p className="text-sm text-muted-foreground">Pickup Date: {listing.pickupDate}</p>
                          <Button 
                            size="sm" 
                            className="mt-2"
                            onClick={() => markAsCollected(listing.id)}
                          >
                            Mark as Collected
                          </Button>
                        </div>
                      )}
                      
                      <div className="flex justify-between items-center text-xs text-muted-foreground">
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
            {showForm && (
              <Card>
                <CardHeader>
                  <CardTitle>List New E-Waste Item</CardTitle>
                  <CardDescription>Fill in the details of your e-waste item for sale</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium">Item Type</label>
                        <Select value={formData.itemType} onValueChange={(value) => setFormData({...formData, itemType: value})}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select item type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Laptop">Laptop</SelectItem>
                            <SelectItem value="Desktop Computer">Desktop Computer</SelectItem>
                            <SelectItem value="Monitor">Monitor</SelectItem>
                            <SelectItem value="Smartphone">Smartphone</SelectItem>
                            <SelectItem value="Tablet">Tablet</SelectItem>
                            <SelectItem value="Printer">Printer</SelectItem>
                            <SelectItem value="TV">TV</SelectItem>
                            <SelectItem value="Other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <label className="text-sm font-medium">Condition</label>
                        <Select value={formData.condition} onValueChange={(value) => setFormData({...formData, condition: value})}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select condition" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Excellent">Excellent</SelectItem>
                            <SelectItem value="Good">Good</SelectItem>
                            <SelectItem value="Fair">Fair</SelectItem>
                            <SelectItem value="Poor">Poor</SelectItem>
                            <SelectItem value="Not Working">Not Working</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <label className="text-sm font-medium">Brand</label>
                        <Input 
                          value={formData.brand}
                          onChange={(e) => setFormData({...formData, brand: e.target.value})}
                          placeholder="e.g., Dell, Samsung, HP"
                          required
                        />
                      </div>

                      <div>
                        <label className="text-sm font-medium">Model</label>
                        <Input 
                          value={formData.model}
                          onChange={(e) => setFormData({...formData, model: e.target.value})}
                          placeholder="e.g., Latitude 5520"
                          required
                        />
                      </div>

                      <div>
                        <label className="text-sm font-medium">Weight (kg)</label>
                        <Input 
                          type="number"
                          step="0.1"
                          value={formData.weight}
                          onChange={(e) => setFormData({...formData, weight: e.target.value})}
                          placeholder="2.5"
                          required
                        />
                      </div>

                      <div>
                        <label className="text-sm font-medium">Price (KSh)</label>
                        <Input 
                          type="number"
                          value={formData.price}
                          onChange={(e) => setFormData({...formData, price: e.target.value})}
                          placeholder="15000"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-medium">Location</label>
                      <Input 
                        value={formData.location}
                        onChange={(e) => setFormData({...formData, location: e.target.value})}
                        placeholder="Nairobi, Kenya"
                        required
                      />
                    </div>

                    <div>
                      <label className="text-sm font-medium">Description</label>
                      <Textarea 
                        value={formData.description}
                        onChange={(e) => setFormData({...formData, description: e.target.value})}
                        placeholder="Describe the condition and any additional details..."
                        rows={3}
                        required
                      />
                    </div>

                    <div className="flex gap-2">
                      <Button type="submit" className="flex-1">List Item</Button>
                      <Button type="button" variant="outline" onClick={() => setShowForm(false)}>
                        Cancel
                      </Button>
                    </div>
                  </form>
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