import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Laptop, Smartphone, Printer, Monitor, HardDrive, Cpu } from "lucide-react";

const AcceptedItems = () => {
  const itemCategories = [
    {
      icon: Laptop,
      title: "Computers & Laptops",
      items: ["Desktop computers", "Laptops", "Servers", "Workstations"],
      carbonValue: "High",
    },
    {
      icon: Smartphone,
      title: "Mobile Devices",
      items: ["Smartphones", "Tablets", "Smart watches", "E-readers"],
      carbonValue: "Medium",
    },
    {
      icon: Monitor,
      title: "Displays",
      items: ["LCD monitors", "LED TVs", "CRT displays", "Projectors"],
      carbonValue: "High",
    },
    {
      icon: Printer,
      title: "Office Equipment",
      items: ["Printers", "Scanners", "Copiers", "Fax machines"],
      carbonValue: "Medium",
    },
    {
      icon: HardDrive,
      title: "Storage Devices",
      items: ["Hard drives", "USB drives", "Memory cards", "Optical discs"],
      carbonValue: "Low",
    },
    {
      icon: Cpu,
      title: "Components",
      items: ["Motherboards", "Graphics cards", "Power supplies", "Cables"],
      carbonValue: "Medium",
    },
  ];

  const getCarbonBadgeColor = (value: string) => {
    switch (value) {
      case "High":
        return "bg-primary text-primary-foreground";
      case "Medium":
        return "bg-action text-action-foreground";
      case "Low":
        return "bg-accent text-accent-foreground";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <section className="py-20 bg-gradient-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Accepted E-Waste Items
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We accept a wide range of electronic devices and components. Each item type has different carbon credit values based on NEMA-approved calculations.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {itemCategories.map((category, index) => {
            const IconComponent = category.icon;
            return (
              <Card key={index} className="shadow-card hover:shadow-primary transition-all duration-300 border-border/50">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <IconComponent className="w-5 h-5 text-primary" />
                      </div>
                      <CardTitle className="text-lg">{category.title}</CardTitle>
                    </div>
                    <Badge className={getCarbonBadgeColor(category.carbonValue)}>
                      {category.carbonValue} Impact
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {category.items.map((item, itemIndex) => (
                      <div key={itemIndex} className="flex items-center text-sm text-muted-foreground">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3"></div>
                        {item}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AcceptedItems;