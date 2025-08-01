import { MapPin, Calendar, ShoppingCart, Weight, User, Clock } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';

interface EWasteItem {
  id: string;
  sellerId: string;
  sellerName: string;
  itemType: string;
  brand: string;
  model: string;
  condition: string;
  weight: number;
  price: number;
  description: string;
  location: string;
  datePosted: string;
  status: string;
  buyerId?: string;
  buyerName?: string;
  pickupDate?: string;
}

interface EWasteCardProps {
  listing: EWasteItem;
  onConfirmPickup: (listingId: string) => void;
  showActions?: boolean;
}

const EWasteCard = ({ listing, onConfirmPickup, showActions = true }: EWasteCardProps) => {
  const getConditionColor = (condition: string) => {
    switch (condition) {
      case 'Excellent': return 'bg-green-100 text-green-800 border-green-200';
      case 'Good': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Fair': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Poor': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'Not Working': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getEnvironmentalImpact = (weight: number) => {
    const carbonSaved = (weight * 2.5).toFixed(1); // Mock calculation
    return carbonSaved;
  };

  return (
    <Card className="hover:shadow-lg transition-all duration-300 border-l-4 border-l-primary">
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start">
          <div className="flex-1">
            <CardTitle className="text-lg font-semibold text-foreground">
              {listing.brand} {listing.model}
            </CardTitle>
            <CardDescription className="flex items-center gap-4 mt-2">
              <span className="font-medium">{listing.itemType}</span>
              <span className="flex items-center gap-1">
                <Weight className="w-3 h-3" />
                {listing.weight}kg
              </span>
              <span className="flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                {listing.location}
              </span>
            </CardDescription>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-primary">KSh {listing.price.toLocaleString()}</p>
            <Badge className={getConditionColor(listing.condition)} variant="outline">
              {listing.condition}
            </Badge>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground leading-relaxed">{listing.description}</p>
        
        <Separator />
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-muted-foreground">
              <User className="w-4 h-4" />
              <span>Seller Information</span>
            </div>
            <p className="font-medium">{listing.sellerName}</p>
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Calendar className="w-4 h-4" />
              <span>Posted Date</span>
            </div>
            <p className="font-medium">{listing.datePosted}</p>
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-green-600">
              <Clock className="w-4 h-4" />
              <span>Environmental Impact</span>
            </div>
            <p className="font-medium text-green-600">
              ~{getEnvironmentalImpact(listing.weight)}kg CO₂ saved
            </p>
          </div>
        </div>
        
        {showActions && (
          <>
            <Separator />
            <div className="flex justify-between items-center">
              <div className="text-xs text-muted-foreground">
                <p>Item ID: {listing.id.slice(0, 8)}</p>
              </div>
              
              <Button 
                onClick={() => onConfirmPickup(listing.id)} 
                className="gap-2 bg-primary hover:bg-primary/90"
                size="sm"
              >
                <ShoppingCart className="w-4 h-4" />
                Confirm Pickup
              </Button>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
};

export default EWasteCard;