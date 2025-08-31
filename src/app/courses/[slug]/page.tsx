import { notFound } from 'next/navigation';
import Image from 'next/image';
import { CheckCircle, ListOrdered, Target } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { courses, getCourseBySlug } from '@/lib/courses';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export async function generateStaticParams() {
  return courses.map((course) => ({
    slug: course.slug,
  }));
}

export default function CoursePage({ params }: { params: { slug: string } }) {
  const course = getCourseBySlug(params.slug);

  if (!course) {
    notFound();
  }

  return (
    <>
      <section className="relative py-20 md:py-32 bg-secondary">
        <div className="container px-4 z-10 relative">
          <h1 className="font-headline text-4xl font-extrabold tracking-tight md:text-5xl max-w-3xl">
            {course.title}
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-3xl">
            {course.description}
          </p>
          <Button asChild size="lg" className="mt-8">
            <Link href="/contact">
              Enroll Now
            </Link>
          </Button>
        </div>
      </section>

      <div className="container py-16 md:py-24 px-4">
        <div className="grid lg:grid-cols-3 lg:gap-12">
          <div className="lg:col-span-2">
            <Card className="overflow-hidden">
              <CardHeader className="flex-row items-center gap-4 bg-muted/50 p-6">
                <ListOrdered className="h-8 w-8 text-primary" />
                <CardTitle className="text-2xl font-headline">Curriculum</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <Accordion type="single" collapsible defaultValue="item-0">
                  {course.curriculum.map((item, index) => (
                    <AccordionItem value={`item-${index}`} key={index} className="border-x-0 border-t-0 px-6">
                      <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                        <div className="flex items-center gap-4">
                            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/20 text-sm font-bold text-primary">{item.module}</span>
                            {item.title}
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className="pl-12 text-base text-muted-foreground">
                        {item.content || 'Details for this module will be provided during the course.'}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>
          </div>
          <aside className="lg:col-span-1 space-y-8 mt-12 lg:mt-0">
            <Card>
                <CardHeader className="flex-row items-center gap-4 bg-muted/50">
                    <Target className="h-6 w-6 text-primary" />
                    <CardTitle className="text-xl font-headline">Learning Outcomes</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                    <ul className="space-y-3">
                    {course.learningOutcomes.map((outcome, index) => (
                        <li key={index} className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-green-500 mt-1 shrink-0" />
                        <span className="text-muted-foreground">{outcome}</span>
                        </li>
                    ))}
                    </ul>
                </CardContent>
            </Card>
             <div className="relative rounded-lg overflow-hidden">
                <Image
                    src={course.image}
                    alt={course.title}
                    width={600}
                    height={400}
                    className="h-64 w-full object-cover"
                    data-ai-hint={course.slug.replace(/-/g, ' ')}
                />
                <div className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center p-6 text-center text-white">
                    <h3 className="text-2xl font-bold">Ready to Start?</h3>
                    <p className="mt-2 text-sm">Join the thousands of students building their future with AEGIS.</p>
                    <Button asChild variant="default" className="mt-4 bg-primary text-primary-foreground hover:bg-primary/90">
                        <Link href="/contact">Get in Touch</Link>
                    </Button>
                </div>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
