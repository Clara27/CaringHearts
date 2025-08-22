import Image from "next/image";
import { Header } from "@/components/header";
import { ConsultationForm } from "@/components/consultation-form";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { HeartHandshake, Stethoscope, Users, Clock, Medal, ShieldCheck, HeartPulse, UserCheck, CheckCircle, Award, LayoutDashboard, Tablet, Siren, Activity } from "lucide-react";
import { AnimatedCounter } from "@/components/animated-counter";
import { CareAssessmentTool } from "@/components/care-assessment-tool";
import { Pricing } from "@/components/pricing";

const services = [
  {
    icon: <HeartHandshake className="w-12 h-12 text-primary" />,
    title: "In-Home Care",
    description: "Personalized assistance with daily activities to help you live comfortably and independently at home.",
  },
  {
    icon: <Stethoscope className="w-12 h-12 text-primary" />,
    title: "Medical Assistance",
    description: "Professional medication management, wound care, and health monitoring by certified nursing staff.",
  },
  {
    icon: <Users className="w-12 h-12 text-primary" />,
    title: "Companionship",
    description: "Friendly and engaging companionship to combat loneliness and support mental well-being.",
  },
  {
    icon: <Clock className="w-12 h-12 text-primary" />,
    title: "24/7 Support",
    description: "Around-the-clock availability to ensure your safety and provide immediate assistance whenever needed.",
  },
];

const stats = [
    { value: 15, label: "Years Experience" },
    { value: 2500, label: "Happy Families" },
    { value: 24, label: "24/7 Availability", isTime: true },
    { value: 100, label: "Licensed Caregivers", suffix: "%" },
];

const whyChooseUsItems = [
    { icon: <Medal className="w-10 h-10 text-primary" />, title: "Experienced Staff", description: "Our caregivers have years of experience and training." },
    { icon: <UserCheck className="w-10 h-10 text-primary" />, title: "Personalized Plans", description: "Care plans are tailored to individual needs." },
    { icon: <HeartPulse className="w-10 h-10 text-primary" />, title: "Compassionate Care", description: "We treat every client with dignity and respect." },
    { icon: <ShieldCheck className="w-10 h-10 text-primary" />, title: "Safety & Trust", description: "Fully vetted, insured, and bonded caregivers." },
    { icon: <CheckCircle className="w-10 h-10 text-primary" />, title: "Quality Assurance", description: "Regular check-ins to ensure service quality." },
    { icon: <Award className="w-10 h-10 text-primary" />, title: "Licensed & Certified", description: "We meet and exceed all state requirements." },
];

const certificationLogos = [
    { src: "https://placehold.co/150x60.png", alt: "Certification 1", hint: "certification logo" },
    { src: "https://placehold.co/150x60.png", alt: "Certification 2", hint: "healthcare award" },
    { src: "https://placehold.co/150x60.png", alt: "Insurance Partner 1", hint: "insurance company" },
    { src: "https://placehold.co/150x60.png", alt: "Insurance Partner 2", hint: "health insurance" },
];

const techFeatures = [
  {
    icon: <LayoutDashboard className="w-12 h-12 text-primary" />,
    title: "Family Portal",
    description: "Access care notes, schedules, and communicate directly with caregivers through our secure online portal.",
    imageSrc: "https://placehold.co/400x300.png",
    imageHint: "dashboard analytics"
  },
  {
    icon: <Tablet className="w-12 h-12 text-primary" />,
    title: "Medication Tracking",
    description: "Our app provides timely reminders and logs every dose, ensuring medication is managed accurately.",
    imageSrc: "https://placehold.co/400x300.png",
    imageHint: "mobile app screen"
  },
  {
    icon: <Siren className="w-12 h-12 text-primary" />,
    title: "Emergency Response",
    description: "24/7 monitoring and an immediate response system to handle any emergencies with speed and care.",
    imageSrc: "https://placehold.co/400x300.png",
    imageHint: "emergency alert"
  },
  {
    icon: <Activity className="w-12 h-12 text-primary" />,
    title: "Real-Time Updates",
    description: "Receive real-time notifications about your loved one's activities, health status, and caregiver visits.",
    imageSrc: "https://placehold.co/400x300.png",
    imageHint: "notification feed"
  }
];


export default function Home() {
  return (
    <div className="flex flex-col min-h-dvh bg-background text-foreground">
      <Header />
      <main className="flex-grow">
        <section className="relative w-full h-dvh min-h-[700px] flex items-center justify-center">
          <div className="absolute inset-0 z-0">
            <Image
              src="https://placehold.co/1920x1080.png"
              alt="Happy senior citizen receiving care at home"
              data-ai-hint="happy senior home"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-black/50" />
          </div>
          <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="text-white text-center lg:text-left space-y-6 animate-in fade-in slide-in-from-bottom-12 duration-1000">
                <h1 className="font-headline text-5xl md:text-7xl font-bold tracking-tight" style={{textShadow: '2px 2px 8px rgba(0,0,0,0.6)'}}>
                  Compassionate Care for Your Loved Ones
                </h1>
                <p className="text-lg md:text-xl max-w-2xl lg:mx-0 mx-auto text-white/90">
                  Providing dedicated and professional in-home care services, because your family deserves the best. We offer personalized plans to meet the unique needs of each individual.
                </p>
              </div>

              <div className="flex justify-center lg:justify-end animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-200">
                <ConsultationForm />
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="py-20 md:py-32">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary mb-4">Our Services</h2>
            <p className="max-w-3xl mx-auto text-lg text-foreground/80 mb-12">Personalized Care Plans for Every Need</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {services.map((service) => (
                <Card key={service.title} className="text-center transition-all duration-300 hover:shadow-xl hover:-translate-y-2 flex flex-col">
                  <CardHeader className="items-center">
                    <div className="p-4 bg-accent/20 rounded-full mb-4">
                      {service.icon}
                    </div>
                    <CardTitle className="font-headline text-2xl">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <p className="text-foreground/80">{service.description}</p>
                  </CardContent>
                  <div className="p-6 pt-0">
                    <Button variant="outline">Learn More</Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="why-choose-us" className="py-20 md:py-32 bg-white/50">
            <div className="container mx-auto px-4 space-y-24">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                    {stats.map((stat, index) => (
                        <div key={index} className="flex flex-col items-center">
                            <h3 className="font-headline text-5xl md:text-6xl font-bold text-primary">
                                <AnimatedCounter target={stat.value} />
                                {stat.isTime ? "/7" : "+"}
                            </h3>
                            <p className="text-lg text-foreground/80 mt-2">{stat.label}</p>
                        </div>
                    ))}
                </div>

                <div className="text-center">
                    <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary mb-12">Why Choose Us</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {whyChooseUsItems.map((item, index) => (
                            <Card key={index} className="text-center p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                                <div className="flex justify-center mb-4">{item.icon}</div>
                                <h3 className="font-headline text-2xl font-semibold mb-2">{item.title}</h3>
                                <p className="text-foreground/80">{item.description}</p>
                            </Card>
                        ))}
                    </div>
                </div>

                <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-60">
                    {certificationLogos.map((logo, index) => (
                        <Image key={index} src={logo.src} alt={logo.alt} data-ai-hint={logo.hint} width={150} height={60} className="object-contain" />
                    ))}
                </div>
            </div>
        </section>

        <section id="assessment" className="py-20 md:py-32">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary mb-4">Find the Right Care</h2>
              <p className="max-w-3xl mx-auto text-lg text-foreground/80">Answer a few simple questions to get a personalized care recommendation.</p>
            </div>
            <CareAssessmentTool />
          </div>
        </section>

        <section id="technology" className="py-20 md:py-32 bg-white/50">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary mb-4">Stay Connected to Your Loved One's Care</h2>
            <p className="max-w-3xl mx-auto text-lg text-foreground/80 mb-16">Our integrated technology provides peace of mind and keeps you informed every step of the way.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
              {techFeatures.map((feature, index) => (
                <div key={feature.title} className={`flex flex-col items-center text-center ${index % 2 !== 0 ? 'md:flex-col-reverse' : ''}`}>
                   <div className="mb-6 md:mb-0 md:p-8">
                     <div className="p-3 bg-accent/20 rounded-full inline-block mb-4">
                       {feature.icon}
                     </div>
                     <h3 className="font-headline text-3xl font-semibold mb-2">{feature.title}</h3>
                     <p className="text-foreground/80 max-w-sm mx-auto">{feature.description}</p>
                   </div>
                  <div className="w-full max-w-md aspect-video relative group perspective-1000">
                     <div className="relative w-full h-full transform-style-3d group-hover:rotate-y-6 transition-transform duration-500">
                        <Image src={feature.imageSrc} alt={feature.title} data-ai-hint={feature.imageHint} fill className="object-cover rounded-xl shadow-2xl border-4 border-white"/>
                      </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="pricing" className="py-20 md:py-32">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary mb-4">Transparent Pricing</h2>
              <p className="max-w-3xl mx-auto text-lg text-foreground/80">Affordable, flexible plans. No hidden fees. Ever.</p>
            </div>
            <Pricing />
          </div>
        </section>

        <section id="about" className="py-20 md:py-32 bg-card">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary mb-4">About Us</h2>
             <p className="max-w-3xl mx-auto text-lg text-foreground/80">Caring Hearts was founded with a simple mission: to provide the highest quality of care with the utmost compassion.</p>
          </div>
        </section>

        <section id="testimonials" className="py-20 md:py-32">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary mb-12">What Our Families Say</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <Card>
                    <CardHeader>
                        <CardTitle className="font-body text-lg">The Miller Family</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-foreground/80">"The caregivers from Caring Hearts are like part of our family now. The peace of mind they've given us is priceless."</p>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle className="font-body text-lg">David Chen</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-foreground/80">"I can't thank them enough for the wonderful care they provided for my mother. Professional, reliable, and so kind."</p>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle className="font-body text-lg">Sarah Jenkins</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-foreground/80">"Exceptional service from start to finish. They made a difficult time so much easier for our family."</p>
                    </CardContent>
                </Card>
            </div>
          </div>
        </section>

        <section id="contact" className="py-20 md:py-32 bg-card">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary mb-4">Get In Touch</h2>
             <p className="max-w-3xl mx-auto text-lg text-foreground/80">Ready to learn more? Contact us today to discuss your needs.</p>
          </div>
        </section>
      </main>
    </div>
  );
}
