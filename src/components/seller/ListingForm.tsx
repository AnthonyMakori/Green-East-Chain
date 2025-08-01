import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Calculator, Package, Info } from 'lucide-react';

interface ListingFormProps {
  onSubmit: (formData: any) => void;
  onCancel: () => void;
}

const ListingForm = ({ onSubmit, onCancel }: ListingFormProps) => {
  const [formData, setFormData] = useState({
    itemType: '',
    brand: '',
    model: '',
    condition: '',
    weight: '',
    price: '',
    description: '',
    location: '',
    serialNumber: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.itemType) newErrors.itemType = 'Item type is required';
    if (!formData.brand) newErrors.brand = 'Brand is required';
    if (!formData.model) newErrors.model = 'Model is required';
    if (!formData.condition) newErrors.condition = 'Condition is required';
    if (!formData.weight || parseFloat(formData.weight) <= 0) newErrors.weight = 'Valid weight is required';
    if (!formData.price || parseFloat(formData.price) <= 0) newErrors.price = 'Valid price is required';
    if (!formData.description) newErrors.description = 'Description is required';
    if (!formData.location) newErrors.location = 'Location is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  const calculateEstimatedValue = () => {
    const weight = parseFloat(formData.weight) || 0;
    const basePrice = weight * 500; // Base rate per kg
    const conditionMultiplier = {
      'Excellent': 2.0,
      'Good': 1.5,
      'Fair': 1.0,
      'Poor': 0.5,
      'Not Working': 0.3
    }[formData.condition] || 1;
    
    return Math.round(basePrice * conditionMultiplier);
  };

  const getEnvironmentalImpact = () => {
    const weight = parseFloat(formData.weight) || 0;
    return (weight * 2.5).toFixed(1); // Mock CO2 savings calculation
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Package className="w-5 h-5" />
          List New E-Waste Item
        </CardTitle>
        <CardDescription>
          Fill in the details of your e-waste item. Our platform will help you connect with verified buyers.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="itemType">Item Type *</Label>
              <Select value={formData.itemType} onValueChange={(value) => setFormData({...formData, itemType: value})}>
                <SelectTrigger className={errors.itemType ? "border-red-500" : ""}>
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
                  <SelectItem value="Other">Other Electronics</SelectItem>
                </SelectContent>
              </Select>
              {errors.itemType && <p className="text-sm text-red-500">{errors.itemType}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="condition">Condition *</Label>
              <Select value={formData.condition} onValueChange={(value) => setFormData({...formData, condition: value})}>
                <SelectTrigger className={errors.condition ? "border-red-500" : ""}>
                  <SelectValue placeholder="Select condition" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Excellent">Excellent - Like new, fully functional</SelectItem>
                  <SelectItem value="Good">Good - Minor wear, fully functional</SelectItem>
                  <SelectItem value="Fair">Fair - Some wear, mostly functional</SelectItem>
                  <SelectItem value="Poor">Poor - Significant wear, limited function</SelectItem>
                  <SelectItem value="Not Working">Not Working - For parts/recycling</SelectItem>
                </SelectContent>
              </Select>
              {errors.condition && <p className="text-sm text-red-500">{errors.condition}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="brand">Brand *</Label>
              <Input 
                id="brand"
                value={formData.brand}
                onChange={(e) => setFormData({...formData, brand: e.target.value})}
                placeholder="e.g., Dell, Samsung, HP, Apple"
                className={errors.brand ? "border-red-500" : ""}
              />
              {errors.brand && <p className="text-sm text-red-500">{errors.brand}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="model">Model *</Label>
              <Input 
                id="model"
                value={formData.model}
                onChange={(e) => setFormData({...formData, model: e.target.value})}
                placeholder="e.g., Latitude 5520, Galaxy S20"
                className={errors.model ? "border-red-500" : ""}
              />
              {errors.model && <p className="text-sm text-red-500">{errors.model}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="weight">Weight (kg) *</Label>
              <Input 
                id="weight"
                type="number"
                step="0.1"
                value={formData.weight}
                onChange={(e) => setFormData({...formData, weight: e.target.value})}
                placeholder="2.5"
                className={errors.weight ? "border-red-500" : ""}
              />
              {errors.weight && <p className="text-sm text-red-500">{errors.weight}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="price">Asking Price (KSh) *</Label>
              <Input 
                id="price"
                type="number"
                value={formData.price}
                onChange={(e) => setFormData({...formData, price: e.target.value})}
                placeholder="15000"
                className={errors.price ? "border-red-500" : ""}
              />
              {errors.price && <p className="text-sm text-red-500">{errors.price}</p>}
              {formData.weight && formData.condition && (
                <p className="text-sm text-muted-foreground flex items-center gap-1">
                  <Calculator className="w-3 h-3" />
                  Estimated value: KSh {calculateEstimatedValue().toLocaleString()}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="location">Location *</Label>
              <Select value={formData.location} onValueChange={(value) => setFormData({...formData, location: value})}>
                <SelectTrigger className={errors.location ? "border-red-500" : ""}>
                  <SelectValue placeholder="Select your location" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Nairobi">Nairobi</SelectItem>
                  <SelectItem value="Mombasa">Mombasa</SelectItem>
                  <SelectItem value="Kisumu">Kisumu</SelectItem>
                  <SelectItem value="Nakuru">Nakuru</SelectItem>
                  <SelectItem value="Eldoret">Eldoret</SelectItem>
                  <SelectItem value="Thika">Thika</SelectItem>
                  <SelectItem value="Machakos">Machakos</SelectItem>
                </SelectContent>
              </Select>
              {errors.location && <p className="text-sm text-red-500">{errors.location}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="serialNumber">Serial Number (Optional)</Label>
              <Input 
                id="serialNumber"
                value={formData.serialNumber}
                onChange={(e) => setFormData({...formData, serialNumber: e.target.value})}
                placeholder="Device serial number"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description *</Label>
            <Textarea 
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              placeholder="Describe the condition, any defects, included accessories, etc."
              rows={4}
              className={errors.description ? "border-red-500" : ""}
            />
            {errors.description && <p className="text-sm text-red-500">{errors.description}</p>}
          </div>

          {formData.weight && (
            <Alert>
              <Info className="h-4 w-4" />
              <AlertDescription>
                <strong>Environmental Impact:</strong> By recycling this item, you'll help save approximately{' '}
                <span className="text-green-600 font-semibold">{getEnvironmentalImpact()}kg of CO₂</span> from entering the atmosphere.
              </AlertDescription>
            </Alert>
          )}

          <div className="flex gap-2 pt-4">
            <Button type="submit" className="flex-1">
              List Item for Sale
            </Button>
            <Button type="button" variant="outline" onClick={onCancel}>
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

export default ListingForm;