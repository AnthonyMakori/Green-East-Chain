import { Recycle, Mail, Phone, MapPin, Shield } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                <Recycle className="w-5 h-5 text-accent-foreground" />
              </div>
              <span className="text-xl font-bold">E-CycleLink</span>
            </div>
            <p className="text-primary-foreground/80 mb-4 max-w-md">
              Transforming East Africa's e-waste management through technology, compliance, and verified carbon credit generation.
            </p>
            <div className="flex items-center space-x-2 text-sm text-primary-foreground/70">
              <Shield className="w-4 h-4" />
              <span>NEMA Certified & Compliant</span>
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-primary-foreground/80">
              <li><a href="#about" className="hover:text-accent transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-accent transition-colors">Services</a></li>
              <li><a href="#impact" className="hover:text-accent transition-colors">Environmental Impact</a></li>
              <li><a href="#compliance" className="hover:text-accent transition-colors">Compliance</a></li>
              <li><a href="#reports" className="hover:text-accent transition-colors">Reports</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Contact Info</h3>
            <div className="space-y-3 text-primary-foreground/80">
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4" />
                <span className="text-sm">info@ecyclelink.co.ke</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4" />
                <span className="text-sm">+254 700 123 456</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4" />
                <span className="text-sm">Nairobi, Kenya</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-primary-foreground/60">
          <p>&copy; 2024 E-CycleLink. All rights reserved. Powering sustainable e-waste management across East Africa.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;