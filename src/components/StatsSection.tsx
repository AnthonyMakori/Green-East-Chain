import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, Users, Zap, TreePine } from "lucide-react";

const StatsSection = () => {
  const stats = [
    {
      icon: TrendingUp,
      value: "2,450",
      label: "Tons E-Waste Processed",
      description: "Safely recycled this year",
    },
    {
      icon: Users,
      value: "1,200+",
      label: "Active Partners",
      description: "Certified recyclers & disposers",
    },
    {
      icon: Zap,
      value: "45,600",
      label: "Carbon Credits Generated",
      description: "Verified environmental impact",
    },
    {
      icon: TreePine,
      value: "890",
      label: "Trees Equivalent",
      description: "Environmental offset achieved",
    },
  ];

  return (
    <section className="py-20 bg-primary/5">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Making a Real Impact
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Track our collective environmental impact across East Africa through verified metrics and transparent reporting.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <Card key={index} className="text-center shadow-card hover:shadow-primary transition-all duration-300 border-border/50">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <div className="text-3xl font-bold text-primary mb-2">
                    {stat.value}
                  </div>
                  <div className="font-semibold text-foreground mb-1">
                    {stat.label}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {stat.description}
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

export default StatsSection;