import { Check, Zap } from "lucide-react";

const tiers = [
  {
    name: "Basic",
    price: "Free",
    description: "Access to introductory web development courses.",
    features: ["5 Courses", "Community Forum", "Public Profile", "Mobile Access"],
    buttonText: "Current Plan",
    highlight: false,
  },
  {
    name: "Pro Student",
    price: "$19",
    description: "Full access to the complete library and certifications.",
    features: ["Unlimited Courses", "Mentor Support", "Course Certificates", "Priority Help", "Offline Viewing"],
    buttonText: "Upgrade Now",
    highlight: true,
  },
  {
    name: "Institution",
    price: "Custom",
    description: "Bulk access for schools and learning centers.",
    features: ["All Pro Features", "Admin Dashboard", "Student Analytics", "Custom Branding"],
    buttonText: "Contact Sales",
    highlight: false,
  },
];

export default function Plans() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-foreground">Membership Plans</h1>
        <p className="text-muted-foreground mt-2">Choose the right path for your learning journey.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {tiers.map((tier) => (
          <div 
            key={tier.name}
            className={`relative p-8 rounded-2xl border transition-all flex flex-col ${
              tier.highlight 
                ? "bg-card border-primary shadow-lg scale-105 z-10" 
                : "bg-card border-border shadow-sm hover:border-muted-foreground/30"
            }`}
          >
            {tier.highlight && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                <Zap className="w-3 h-3" /> MOST POPULAR
              </div>
            )}

            <div className="mb-8">
              <h3 className="text-xl font-bold text-foreground">{tier.name}</h3>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-4xl font-black">{tier.price}</span>
                {tier.price !== "Custom" && tier.price !== "Free" && <span className="text-muted-foreground">/mo</span>}
              </div>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{tier.description}</p>
            </div>

            <ul className="space-y-4 mb-8 flex-1">
              {tier.features.map((feature) => (
                <li key={feature} className="flex items-center gap-3 text-sm">
                  <Check className={`w-4 h-4 ${tier.highlight ? "text-primary" : "text-secondary"}`} />
                  <span className="text-foreground/80">{feature}</span>
                </li>
              ))}
            </ul>

            <button className={`w-full py-3 rounded-xl font-bold text-sm transition-all ${
              tier.highlight 
                ? "bg-primary text-primary-foreground hover:opacity-90 shadow-md" 
                : "bg-secondary/10 text-secondary border border-secondary/20 hover:bg-secondary/20"
            }`}>
              {tier.buttonText}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}