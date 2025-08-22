
"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronsLeft, ChevronsRight, Loader2 } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { useToast } from '@/hooks/use-toast';
import { Breadcrumbs } from './breadcrumbs';

const assessmentSchema = z.object({
  mobility: z.string().min(1, 'Please select a mobility level.'),
  medicalNeeds: z.array(z.string()).optional(),
  dailyActivities: z.array(z.string()).optional(),
  companionship: z.string().min(1, 'Please select a companionship preference.'),
});

type AssessmentValues = z.infer<typeof assessmentSchema>;

const steps = [
  { id: 'mobility', title: 'Mobility Needs', fields: ['mobility'] },
  { id: 'medical', title: 'Medical Requirements', fields: ['medicalNeeds'] },
  { id: 'activities', title: 'Daily Activities', fields: ['dailyActivities'] },
  { id: 'companionship', title: 'Companionship', fields: ['companionship'] },
  { id: 'summary', title: 'Your Summary' },
  { id: 'complete', title: 'Assessment Complete' },
];

const medicalNeedOptions = [
  { id: 'medication', label: 'Medication Reminders & Management' },
  { id: 'wound', label: 'Wound Care' },
  { id: 'monitoring', label: 'Health Monitoring (e.g., blood pressure)' },
  { id: 'injections', label: 'Injections or IV Therapy' },
  { id: 'none', label: 'None of the above' },
];

const dailyActivityOptions = [
  { id: 'bathing', label: 'Bathing and Personal Hygiene' },
  { id: 'dressing', label: 'Dressing and Grooming' },
  { id: 'meal', label: 'Meal Preparation and Feeding' },
  { id: 'housekeeping', label: 'Light Housekeeping and Laundry' },
  { id: 'transportation', label: 'Transportation to Appointments' },
];

export function CareAssessmentTool() {
  const [currentStep, setCurrentStep] = useState(0);
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<AssessmentValues>({
    resolver: zodResolver(assessmentSchema),
    defaultValues: {
      mobility: '',
      medicalNeeds: [],
      dailyActivities: [],
      companionship: '',
    },
  });

  const { trigger, getValues } = form;

  const next = async () => {
    const fields = steps[currentStep].fields;
    const output = await trigger(fields as any, { shouldFocus: true });
    if (!output) return;

    if (currentStep < steps.length - 1) {
      setCurrentStep(step => step + 1);
    }
  };

  const prev = () => {
    if (currentStep > 0) {
      setCurrentStep(step => step + 1);
    }
  };

  const onSubmit = async (data: AssessmentValues) => {
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    console.log('Assessment Submitted:', data);
    setIsSubmitting(false);
    toast({
      title: 'Assessment Complete!',
      description: "We've received your plan. We'll be in touch with your custom recommendations soon.",
    });
    setCurrentStep(step => step + 1); // Move to a final "Thank You" screen
  };

  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: 'Care Assessment', href: '/#assessment' },
    ...steps.slice(0, currentStep + 1).map((step, index) => ({
      label: step.title,
      href: `/assessment#step-${index + 1}`,
      isCurrent: index === currentStep,
    })),
  ];


  return (
    <Card className="w-full max-w-3xl mx-auto shadow-2xl">
      <CardHeader>
        <Breadcrumbs items={breadcrumbItems} isProgressIndicator />
        <CardTitle className="text-center text-3xl font-headline pt-4">{steps[currentStep].title}</CardTitle>
      </CardHeader>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent className="min-h-[300px] flex items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
                className="w-full"
              >
                {currentStep === 0 && (
                  <FormField
                    control={form.control}
                    name="mobility"
                    render={({ field }) => (
                      <FormItem className="space-y-4">
                        <FormLabel className="text-lg font-semibold">How would you describe your or your loved one's mobility?</FormLabel>
                        <FormControl>
                          <RadioGroup
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                            className="grid grid-cols-1 md:grid-cols-2 gap-4"
                          >
                            <FormItem className="flex items-center space-x-3 space-y-0 p-4 border rounded-md has-[:checked]:bg-accent">
                              <FormControl><RadioGroupItem value="independent" /></FormControl>
                              <FormLabel className="font-normal text-base">Fully Independent</FormLabel>
                            </FormItem>
                            <FormItem className="flex items-center space-x-3 space-y-0 p-4 border rounded-md has-[:checked]:bg-accent">
                              <FormControl><RadioGroupItem value="assistance" /></FormControl>
                              <FormLabel className="font-normal text-base">Needs some assistance (e.g., walker, cane)</FormLabel>
                            </FormItem>
                            <FormItem className="flex items-center space-x-3 space-y-0 p-4 border rounded-md has-[:checked]:bg-accent">
                              <FormControl><RadioGroupItem value="wheelchair" /></FormControl>
                              <FormLabel className="font-normal text-base">Wheelchair-bound</FormLabel>
                            </FormItem>
                             <FormItem className="flex items-center space-x-3 space-y-0 p-4 border rounded-md has-[:checked]:bg-accent">
                              <FormControl><RadioGroupItem value="bed-bound" /></FormControl>
                              <FormLabel className="font-normal text-base">Bed-bound</FormLabel>
                            </FormItem>
                          </RadioGroup>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                )}
                {currentStep === 1 && (
                  <FormField
                    control={form.control}
                    name="medicalNeeds"
                    render={() => (
                      <FormItem>
                        <div className="mb-4">
                          <FormLabel className="text-lg font-semibold">Are there any specific medical needs? (Select all that apply)</FormLabel>
                        </div>
                        {medicalNeedOptions.map((item) => (
                          <FormField
                            key={item.id}
                            control={form.control}
                            name="medicalNeeds"
                            render={({ field }) => {
                              return (
                                <FormItem key={item.id} className="flex flex-row items-start space-x-3 space-y-0 py-2">
                                  <FormControl>
                                    <Checkbox
                                      checked={field.value?.includes(item.id)}
                                      onCheckedChange={(checked) => {
                                        return checked
                                          ? field.onChange([...(field.value ?? []), item.id])
                                          : field.onChange(field.value?.filter((value) => value !== item.id));
                                      }}
                                    />
                                  </FormControl>
                                  <FormLabel className="font-normal text-base">{item.label}</FormLabel>
                                </FormItem>
                              );
                            }}
                          />
                        ))}
                      </FormItem>
                    )}
                  />
                )}

                {currentStep === 2 && (
                   <FormField
                    control={form.control}
                    name="dailyActivities"
                    render={() => (
                      <FormItem>
                        <div className="mb-4">
                          <FormLabel className="text-lg font-semibold">Which daily activities require assistance? (Select all that apply)</FormLabel>
                        </div>
                        {dailyActivityOptions.map((item) => (
                          <FormField
                            key={item.id}
                            control={form.control}
                            name="dailyActivities"
                            render={({ field }) => {
                              return (
                                <FormItem key={item.id} className="flex flex-row items-start space-x-3 space-y-0 py-2">
                                  <FormControl>
                                    <Checkbox
                                      checked={field.value?.includes(item.id)}
                                      onCheckedChange={(checked) => {
                                        return checked
                                          ? field.onChange([...(field.value ?? []), item.id])
                                          : field.onChange(field.value?.filter((value) => value !== item.id));
                                      }}
                                    />
                                  </FormControl>
                                  <FormLabel className="font-normal text-base">{item.label}</FormLabel>
                                </FormItem>
                              );
                            }}
                          />
                        ))}
                      </FormItem>
                    )}
                  />
                )}
                
                {currentStep === 3 && (
                  <FormField
                    control={form.control}
                    name="companionship"
                    render={({ field }) => (
                      <FormItem className="space-y-4">
                        <FormLabel className="text-lg font-semibold">What level of companionship is desired?</FormLabel>
                        <FormControl>
                          <RadioGroup
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                            className="flex flex-col space-y-2"
                          >
                            <FormItem className="flex items-center space-x-3 space-y-0 p-4 border rounded-md has-[:checked]:bg-accent">
                              <FormControl><RadioGroupItem value="live-in" /></FormControl>
                              <FormLabel className="font-normal text-base">Live-in or 24/7 companionship</FormLabel>
                            </FormItem>
                            <FormItem className="flex items-center space-x-3 space-y-0 p-4 border rounded-md has-[:checked]:bg-accent">
                              <FormControl><RadioGroupItem value="daily" /></FormControl>
                              <FormLabel className="font-normal text-base">Several hours daily</FormLabel>
                            </FormItem>
                             <FormItem className="flex items-center space-x-3 space-y-0 p-4 border rounded-md has-[:checked]:bg-accent">
                              <FormControl><RadioGroupItem value="few-times-week" /></FormControl>
                              <FormLabel className="font-normal text-base">A few times a week</FormLabel>
                            </FormItem>
                             <FormItem className="flex items-center space-x-3 space-y-0 p-4 border rounded-md has-[:checked]:bg-accent">
                              <FormControl><RadioGroupItem value="as-needed" /></FormControl>
                              <FormLabel className="font-normal text-base">Just for specific activities or outings</FormLabel>
                            </FormItem>
                          </RadioGroup>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                )}

                {currentStep === 4 && (
                  <div className="text-center space-y-6">
                     <h3 className="text-2xl font-bold font-headline">Ready for your plan?</h3>
                     <p className="text-foreground/80">Click the button below to get your personalized care recommendations based on your answers.</p>
                  </div>
                )}
                 {currentStep === 5 && (
                  <div className="text-center space-y-6">
                     <Check className="w-20 h-20 text-green-500 mx-auto bg-green-100 rounded-full p-4" />
                     <h3 className="text-2xl font-bold font-headline">Thank You!</h3>
                     <p className="text-foreground/80 max-w-md mx-auto">Your personalized care plan is being generated. Our team will contact you shortly to discuss the next steps.</p>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </CardContent>

          <CardFooter className="pt-6">
            <div className="w-full flex justify-between">
              <div>
                <Button
                  type="button"
                  onClick={prev}
                  disabled={currentStep === 0 || currentStep === steps.length - 1}
                  variant="outline"
                >
                  <ChevronsLeft /> Back
                </Button>
              </div>

              <div>
                {currentStep < steps.length - 2 ? (
                  <Button type="button" onClick={next}>
                    Next <ChevronsRight />
                  </Button>
                ) : currentStep === steps.length - 2 ? (
                  <Button type="submit" disabled={isSubmitting} size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                    {isSubmitting && <Loader2 className="animate-spin" />}
                    {isSubmitting ? 'Generating...' : 'Get Your Custom Care Plan'}
                  </Button>
                ) : null}
              </div>
            </div>
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
