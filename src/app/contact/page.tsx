import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Instagram, Mail, Phone } from 'lucide-react';
import Link from 'next/link';

const contactMethods = [
  {
    icon: Mail,
    title: 'Email Us',
    value: 'contact@aegisedtech.com',
    href: 'mailto:contact@aegisedtech.com',
    cta: 'Send an Email',
  },
  {
    icon: Phone,
    title: 'Call Us',
    value: '(999) 555-0123',
    href: 'tel:999-555-0123',
    cta: 'Call Now',
  },
  {
    icon: Instagram,
    title: 'Follow Us',
    value: '@aegisedtech',
    href: 'https://instagram.com/aegisedtech',
    cta: 'Visit Profile',
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="bg-secondary py-16 md:py-24">
        <div className="container px-4 text-center">
          <h1 className="font-headline text-4xl font-extrabold tracking-tight md:text-5xl">
            Get in Touch
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            We're here to help you on your learning journey. Contact us anytime.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container px-4">
          <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-3">
            {contactMethods.map((method) => (
              <Card key={method.title} className="flex flex-col text-center transition-shadow hover:shadow-lg">
                <CardHeader>
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <method.icon className="h-8 w-8" />
                  </div>
                  <CardTitle className="mt-4">{method.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-lg font-medium text-muted-foreground">{method.value}</p>
                </CardContent>
                <div className="p-6">
                  <Button asChild className="w-full">
                    <Link href={method.href} target={method.href.startsWith('http') ? '_blank' : undefined}>
                      {method.cta}
                    </Link>
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
