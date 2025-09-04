import Image from 'next/image';
import { Target } from 'lucide-react';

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
    </>
  );
}
