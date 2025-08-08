import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Check, Star } from "lucide-react";

const Pricing = () => {
  const plans = [
    {
      name: "Basic",
      price: "$49",
      period: "/month",
      description: "Perfect for beginners starting their trading journey",
      features: [
        "Access to 10+ basic courses",
        "Community forum access",
        "Basic market analysis tools",
        "Email support",
        "Mobile app access"
      ],
      popular: false,
      ctaText: "Start Basic"
    },
    {
      name: "Pro",
      price: "$99", 
      period: "/month",
      description: "Most popular choice for serious traders",
      features: [
        "Access to all 50+ courses",
        "Live trading sessions",
        "Advanced market analysis",
        "Priority support",
        "Portfolio tracking tools",
        "1-on-1 mentor sessions",
        "Trading signals"
      ],
      popular: true,
      ctaText: "Go Pro"
    },
    {
      name: "Master",
      price: "$199",
      period: "/month", 
      description: "For professional traders seeking mastery",
      features: [
        "Everything in Pro",
        "Exclusive masterclasses",
        "Direct access to experts",
        "Custom trading strategies",
        "Risk management tools",
        "API access",
        "White-label solutions"
      ],
      popular: false,
      ctaText: "Become Master"
    }
  ];

  return (
    <section id="pricing" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Choose Your <span className="bg-gradient-primary bg-clip-text text-transparent">Trading Path</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Start your journey with any plan and upgrade as you grow. All plans include our satisfaction guarantee.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <Card 
              key={plan.name}
              className={`trading-card p-8 relative ${plan.popular ? 'ring-2 ring-primary scale-105' : ''}`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-semibold flex items-center">
                    <Star size={16} className="mr-1" />
                    Most Popular
                  </div>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className="text-muted-foreground mb-4">{plan.description}</p>
                <div className="flex items-baseline justify-center">
                  <span className="text-4xl font-bold text-primary">{plan.price}</span>
                  <span className="text-muted-foreground ml-1">{plan.period}</span>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-center">
                    <div className="flex-shrink-0 w-5 h-5 bg-primary/10 rounded-full flex items-center justify-center mr-3">
                      <Check size={12} className="text-primary" />
                    </div>
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </div>
                ))}
              </div>

              <Button 
                className={`w-full ${
                  plan.popular 
                    ? 'glow-button bg-gradient-primary hover:shadow-glow' 
                    : 'bg-secondary hover:bg-secondary/80'
                }`}
                size="lg"
                onClick={() => document.getElementById('signup-modal')?.click()}
              >
                {plan.ctaText}
              </Button>

              {plan.popular && (
                <div className="text-center mt-4">
                  <span className="text-xs text-primary font-medium">14-day free trial included</span>
                </div>
              )}
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">
            Need a custom solution for your organization?
          </p>
          <Button 
            variant="outline" 
            className="border-primary/50 hover:border-primary hover:bg-primary/10"
          >
            Contact Sales
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Pricing;