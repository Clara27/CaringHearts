import Image from "next/image";
import { Header } from "@/components/header";
import { ConsultationForm } from "@/components/consultation-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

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
            <p className="max-w-3xl mx-auto text-lg text-foreground/80">We offer a wide range of services to ensure your loved ones are safe, happy, and healthy in the comfort of their own home.</p>
          </div>
        </section>

        <section id="about" className="py-20 md:py-32 bg-white/50">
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

        <section id="contact" className="py-20 md:py-32 bg-white/50">
          <div className="container mx-auto px-4 text-center">
            <h2 className="font-headline text-4xl md:text-5xl font-bold text-primary mb-4">Get In Touch</h2>
             <p className="max-w-3xl mx-auto text-lg text-foreground/80">Ready to learn more? Contact us today to discuss your needs.</p>
          </div>
        </section>
      </main>
    </div>
  );
}
