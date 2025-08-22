"use client";

import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, Info } from 'lucide-react';
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { cn } from '@/lib/utils';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"


const pricingPlans = [
  {
    id: "essential",
    title: "Essential Care",
    price: 25,
    description: "For those who need basic assistance and companionship.",
    features: [
      "Companionship & Conversation",
      "Meal Preparation",
      "Light Housekeeping",
      "Medication Reminders",
      "Errands & Shopping",
    ],
    buttonLabel: "Choose Essential",
  },
  {
    id: "comprehensive",
    title: "Comprehensive Care",
    price: 35,
    description: "For more involved, non-medical assistance.",
    features: [
      "Includes all Essential Care services",
      "Bathing & Personal Hygiene",
      "Dressing & Grooming Assistance",
      "Mobility Support",
      "Transportation to Appointments",
    ],
    buttonLabel: "Choose Comprehensive",
    popular: true,
  },
  {
    id: "premium",
    title: "Premium Care",
    price: 45,
    description: "For individuals needing specialized or medical care.",
    features: [
      "Includes all Comprehensive Care services",
      "Skilled Nursing Services",
      "Wound Care Management",
      "In-home Therapy (PT, OT)",
      "24/7 Priority Support",
    ],
    buttonLabel: "Choose Premium",
  },
];

const additionalServices = [
  { id: 'overnight', label: 'Overnight Supervision', price: 10, description: "Provides caregiver presence and assistance during the night." },
  { id: 'dementia', label: 'Specialized Dementia/Alzheimer\'s Care', price: 8, description: "Tailored care approach for cognitive impairments, focusing on safety and engagement." },
  { id: 'palliative', label: 'Palliative Care Support', price: 12, description: "Comfort-focused care to improve quality of life for clients with serious illnesses." },
];

export function Pricing() {
  const [hoursPerWeek, setHoursPerWeek] = useState(20);
  const [selectedPlanId, setSelectedPlanId] = useState('comprehensive');
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);

  const selectedPlan = pricingPlans.find(p => p.id === selectedPlanId)!;

  const handleAddonToggle = (addonId: string) => {
    setSelectedAddons(prev => 
      prev.includes(addonId) 
        ? prev.filter(id => id !== addonId)
        : [...prev, addonId]
    );
  };
  
  const weeklyCost = useMemo(() => {
    const baseRate = selectedPlan.price;
    const addonRate = additionalServices
      .filter(addon => selectedAddons.includes(addon.id))
      .reduce((total, addon) => total + addon.price, 0);
    
    return (baseRate + addonRate) * hoursPerWeek;
  }, [hoursPerWeek, selectedPlan, selectedAddons]);


  return (
    <div className="space-y-16">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {pricingPlans.map((plan) => (
          <Card key={plan.title} className={cn(
            "flex flex-col",
            selectedPlanId === plan.id ? "border-primary border-2 shadow-lg" : ""
          )}>
            {plan.popular && (
              <div className="bg-primary text-primary-foreground text-center py-1 font-bold text-sm rounded-t-md">
                Most Popular
              </div>
            )}
            <CardHeader className="items-center">
              <CardTitle className="font-headline text-3xl">{plan.title}</CardTitle>
              <CardDescription>{plan.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow space-y-6">
              <div className="text-center">
                <span className="text-5xl font-bold">${plan.price}</span>
                <span className="text-foreground/70">/hour</span>
              </div>
              <ul className="space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start">
                    <Check className="w-5 h-5 text-green-500 mr-2 shrink-0 mt-1" />
                    <span className="text-foreground/80">{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button 
                className="w-full" 
                size="lg"
                variant={selectedPlanId === plan.id ? 'default' : 'outline'}
                onClick={() => setSelectedPlanId(plan.id)}
              >
                {selectedPlanId === plan.id ? 'Selected' : plan.buttonLabel}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
      
      <div className="text-center">
         <p className="text-foreground/80">* All plans are customizable. <a href="#contact" className="text-primary hover:underline">Contact us</a> for a free consultation to build a plan that's right for you.</p>
      </div>

      <Card className="shadow-xl">
        <CardHeader>
          <CardTitle className="font-headline text-3xl text-center">Estimate Your Weekly Cost</CardTitle>
          <CardDescription className="text-center">Adjust the options below to get a personalized estimate.</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center p-8">
          <div className="space-y-8">
            <div>
              <Label className="text-lg font-semibold">Care Hours Per Week</Label>
              <div className="flex items-center gap-4 mt-2">
                <Slider
                  value={[hoursPerWeek]}
                  onValueChange={(value) => setHoursPerWeek(value[0])}
                  min={1}
                  max={80}
                  step={1}
                />
                <div className="font-bold text-xl text-primary w-24 text-center border rounded-md p-2">
                  {hoursPerWeek} hrs
                </div>
              </div>
            </div>

            <div>
              <Label className="text-lg font-semibold">Base Care Plan</Label>
               <RadioGroup 
                value={selectedPlanId} 
                onValueChange={setSelectedPlanId}
                className="mt-2 grid grid-cols-1 sm:grid-cols-3 gap-2"
              >
                {pricingPlans.map(plan => (
                  <Label key={plan.id} htmlFor={plan.id} className={cn(
                      "p-4 border rounded-md cursor-pointer transition-colors",
                      selectedPlanId === plan.id ? "bg-accent border-primary" : "hover:bg-accent/50"
                  )}>
                    <RadioGroupItem value={plan.id} id={plan.id} className="sr-only" />
                    <span className="font-semibold block">{plan.title}</span>
                    <span className="text-sm text-foreground/80">${plan.price}/hr</span>
                  </Label>
                ))}
              </RadioGroup>
            </div>
            
            <div>
              <Label className="text-lg font-semibold">Additional Services</Label>
              <TooltipProvider>
                <div className="mt-2 space-y-2">
                  {additionalServices.map(addon => (
                     <div key={addon.id} className="flex items-center justify-between p-3 border rounded-md">
                        <div className="flex items-center gap-2">
                          <Checkbox
                            id={addon.id}
                            checked={selectedAddons.includes(addon.id)}
                            onCheckedChange={() => handleAddonToggle(addon.id)}
                          />
                          <Label htmlFor={addon.id} className="font-normal flex items-center gap-2">
                            {addon.label} (+${addon.price}/hr)
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <Info className="w-4 h-4 text-muted-foreground cursor-pointer" />
                              </TooltipTrigger>
                              <TooltipContent>
                                <p>{addon.description}</p>
                              </TooltipContent>
                            </Tooltip>
                          </Label>
                        </div>
                     </div>
                  ))}
                </div>
              </TooltipProvider>
            </div>
          </div>
          <div className="flex items-center justify-center">
            <div className="text-center bg-background rounded-lg p-8 w-full max-w-sm border-2 border-dashed border-primary">
                <p className="text-lg text-foreground/80 mb-2">Estimated Weekly Cost</p>
                <p className="text-6xl font-bold text-primary mb-4">
                  ${weeklyCost.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
                <p className="text-sm text-muted-foreground">This is an estimate. Final pricing may vary.</p>
                <Button size="lg" className="mt-6 w-full">Request a Detailed Quote</Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
