import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface EWasteListing {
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
  status: 'available' | 'pickup_confirmed' | 'collected';
  buyerId?: string;
  buyerName?: string;
  pickupDate?: string;
}

interface EWasteContextType {
  listings: EWasteListing[];
  addListing: (listing: Omit<EWasteListing, 'id' | 'datePosted' | 'status'>) => void;
  confirmPickup: (listingId: string, buyerId: string, buyerName: string, pickupDate: string) => void;
  markAsCollected: (listingId: string) => void;
}

const EWasteContext = createContext<EWasteContextType | undefined>(undefined);

// Mock listings data
const mockListings: EWasteListing[] = [
  {
    id: '1',
    sellerId: '1',
    sellerName: 'John Seller',
    itemType: 'Laptop',
    brand: 'Dell',
    model: 'Latitude 5520',
    condition: 'Fair',
    weight: 2.5,
    price: 15000,
    description: 'Old office laptop, needs battery replacement',
    location: 'Nairobi, Kenya',
    datePosted: '2024-01-15',
    status: 'available'
  },
  {
    id: '2',
    sellerId: '3',
    sellerName: 'Mike Electronics',
    itemType: 'Smartphone',
    brand: 'Samsung',
    model: 'Galaxy S10',
    condition: 'Good',
    weight: 0.3,
    price: 8000,
    description: 'Screen slightly cracked but functional',
    location: 'Kampala, Uganda',
    datePosted: '2024-01-10',
    status: 'pickup_confirmed',
    buyerId: '2',
    buyerName: 'Jane Buyer',
    pickupDate: '2024-01-20'
  },
  {
    id: '3',
    sellerId: '1',
    sellerName: 'John Seller',
    itemType: 'Monitor',
    brand: 'LG',
    model: '24inch LED',
    condition: 'Excellent',
    weight: 4.2,
    price: 12000,
    description: 'Perfect working condition, no dead pixels',
    location: 'Nairobi, Kenya',
    datePosted: '2024-01-12',
    status: 'available'
  }
];

export const EWasteProvider = ({ children }: { children: ReactNode }) => {
  const [listings, setListings] = useState<EWasteListing[]>(mockListings);

  const addListing = (newListing: Omit<EWasteListing, 'id' | 'datePosted' | 'status'>) => {
    const listing: EWasteListing = {
      ...newListing,
      id: Date.now().toString(),
      datePosted: new Date().toISOString().split('T')[0],
      status: 'available'
    };
    setListings(prev => [listing, ...prev]);
  };

  const confirmPickup = (listingId: string, buyerId: string, buyerName: string, pickupDate: string) => {
    setListings(prev => 
      prev.map(listing => 
        listing.id === listingId 
          ? { ...listing, status: 'pickup_confirmed', buyerId, buyerName, pickupDate }
          : listing
      )
    );
  };

  const markAsCollected = (listingId: string) => {
    setListings(prev => 
      prev.map(listing => 
        listing.id === listingId 
          ? { ...listing, status: 'collected' }
          : listing
      )
    );
  };

  return (
    <EWasteContext.Provider value={{ listings, addListing, confirmPickup, markAsCollected }}>
      {children}
    </EWasteContext.Provider>
  );
};

export const useEWaste = () => {
  const context = useContext(EWasteContext);
  if (context === undefined) {
    throw new Error('useEWaste must be used within an EWasteProvider');
  }
  return context;
};