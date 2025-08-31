import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Quote, Target, Users } from 'lucide-react';

const testimonials = [
    {
      name: 'Alex R.',
      quote:
        'AEGIS transformed my career path. The Python course was incredibly hands-on, and I landed my dream job just a few months after graduating.',
      avatar: 'https://i.pravatar.cc/150?u=alex',
    },
    {
      name: 'Maya S.',
      quote:
        "The Cloud Computing course was a game-changer. The instructor's expertise was unmatched, and the practical labs made complex topics easy to understand.",
      avatar: 'https://i.pravatar.cc/150?u=maya',
    },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-secondary py-16 md:py-24">
        <div className="container px-4 text-center">
          <h1 className="font-headline text-4xl font-extrabold tracking-tight md:text-5xl">
            About AEGIS Ed-tech
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            Our story, our mission, and the people making it happen.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container px-4">
          <div className="grid items-center gap-12 md:grid-cols-2">
            <div>
              <Image
                src="https://picsum.photos/800/600"
                alt="Team collaborating"
                data-ai-hint="team collaboration"
                width={800}
                height={600}
                className="rounded-lg shadow-lg"
              />
            </div>
            <div className="space-y-4">
                <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                    <Target className="mr-2 inline-block h-4 w-4" />
                    Our Mission
                </div>
              <h2 className="font-headline text-3xl font-bold tracking-tight md:text-4xl">
                Making Tech Education Accessible
              </h2>
              <p className="text-lg text-muted-foreground">
                At AEGIS Ed-tech, our mission is to make high-quality
                technology education accessible to everyone. We believe that
                with the right skills, you can build a brighter, more secure
                future for yourself. Our courses are designed by industry
                experts to be practical, engaging, and directly applicable to
                the modern job market.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
         <div className="container px-4">
          <h2 className="text-center font-headline text-3xl font-bold tracking-tight md:text-4xl">
            What Our Students Say
          </h2>
          <div className="mx-auto mt-12 grid max-w-5xl gap-8 md:grid-cols-1 lg:grid-cols-2">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="flex flex-col">
                <CardContent className="flex-grow p-6">
                  <Quote className="h-8 w-8 text-primary" />
                  <p className="mt-4 text-lg italic text-foreground">
                    "{testimonial.quote}"
                  </p>
                </CardContent>
                <CardFooter className="flex items-center gap-4 p-6 bg-secondary">
                  <Avatar>
                    <AvatarImage src={testimonial.avatar} />
                    <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                  </div>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
