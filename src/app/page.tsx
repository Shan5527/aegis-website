import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  Quote,
  ShieldCheck,
  Target,
} from 'lucide-react';

import { courses } from '@/lib/courses';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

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

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[500px] w-full">
        <Image
          src="https://picsum.photos/1920/1080"
          alt="Students learning in a modern classroom"
          data-ai-hint="education technology"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white">
          <div className="container px-4">
            <h1 className="font-headline text-4xl font-extrabold tracking-tight md:text-6xl lg:text-7xl">
              Unlock Your Future with AEGIS Ed-tech
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-neutral-200 md:text-xl">
              Master in-demand tech skills with expert-led courses.
            </p>
            <Button asChild size="lg" className="mt-8 bg-primary text-primary-foreground hover:bg-primary/90">
              <Link href="#courses">
                Explore Courses <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section id="courses" className="w-full py-16 md:py-24 lg:py-32 bg-secondary">
        <div className="container px-4">
          <div className="flex flex-col items-center text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tight md:text-4xl">
              Our Core Courses
            </h2>
            <p className="mt-4 max-w-2xl text-muted-foreground md:text-lg">
              Designed by industry experts to take your skills to the next level.
            </p>
          </div>
          <div className="mt-12">
            <Carousel
              opts={{
                align: 'start',
                loop: true,
              }}
              className="w-full"
            >
              <CarouselContent>
                {courses.map((course) => (
                  <CarouselItem
                    key={course.slug}
                    className="md:basis-1/2 lg:basis-1/3"
                  >
                    <div className="p-1">
                      <Card className="flex h-full flex-col overflow-hidden transition-transform duration-300 hover:scale-105 hover:shadow-xl">
                        <CardHeader className="p-0">
                          <Image
                            src={course.image}
                            alt={course.title}
                            width={600}
                            height={400}
                            className="h-48 w-full object-cover"
                            data-ai-hint={course.slug.replace(/-/g, ' ')}
                          />
                        </CardHeader>
                        <CardContent className="flex-grow p-6">
                          <CardTitle className="font-headline text-xl">
                            {course.title}
                          </CardTitle>
                          <CardDescription className="mt-2 line-clamp-3">
                            {course.description}
                          </CardDescription>
                        </CardContent>
                        <CardFooter className="p-6 pt-0">
                          <Button asChild className="w-full bg-primary text-primary-foreground">
                            <Link href={`/courses/${course.slug}`}>
                              Learn More <BookOpen className="ml-2 h-4 w-4" />
                            </Link>
                          </Button>
                        </CardFooter>
                      </Card>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="hidden sm:flex" />
              <CarouselNext className="hidden sm:flex" />
            </Carousel>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 md:py-24">
        <div className="container px-4">
          <div className="grid gap-12 md:grid-cols-2 md:items-center">
            <div className="order-2 md:order-1">
              <span className="font-semibold text-accent">Our Mission</span>
              <h2 className="mt-2 font-headline text-3xl font-bold tracking-tight md:text-4xl">
                Accessible, High-Quality Tech Education
              </h2>
              <p className="mt-4 text-muted-foreground md:text-lg">
                At AEGIS Ed-tech, our mission is to make high-quality
                technology education accessible to everyone. We believe that
                with the right skills, you can build a brighter, more secure
                future for yourself. Our courses are designed by industry
                experts to be practical, engaging, and directly applicable to
                the modern job market.
              </p>
              <Button asChild variant="outline" size="lg" className="mt-6">
                <Link href="/about">
                  Learn About Us
                </Link>
              </Button>
            </div>
            <div className="order-1 md:order-2 space-y-6">
                <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/20 text-primary">
                        <Target className="h-6 w-6" />
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold">Practical & Engaging</h3>
                        <p className="text-muted-foreground">Courses designed for real-world application.</p>
                    </div>
                </div>
                 <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/20 text-primary">
                        <ShieldCheck className="h-6 w-6" />
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold">Expert-Led</h3>
                        <p className="text-muted-foreground">Learn from professionals at the top of their fields.</p>
                    </div>
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="container px-4">
          <h2 className="text-center font-headline text-3xl font-bold tracking-tight md:text-4xl">
            What Our Students Say
          </h2>
          <div className="mx-auto mt-12 grid max-w-5xl gap-8 md:grid-cols-2">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="flex flex-col">
                <CardContent className="flex-grow p-6">
                  <Quote className="h-8 w-8 text-primary" />
                  <p className="mt-4 text-lg italic text-foreground">
                    "{testimonial.quote}"
                  </p>
                </CardContent>
                <CardFooter className="flex items-center gap-4 p-6">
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
    </div>
  );
}
