
"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import Image from 'next/image';

import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { courses } from '@/lib/courses';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/#courses', label: 'Courses' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export function Header() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

    const isLinkActive = (href: string) => {
    if (!isClient) return false;

    const currentPath = pathname;
    const currentHash = window.location.hash;
    
    //This is a special case to highlight the 'Courses' navlink when the user is on a course detail page.
    if (href === '/#courses' && currentPath.startsWith('/courses/')) {
        return true;
    }

    if (href.includes('#')) {
      // It's a hash link, check if on the homepage and hash matches
      return currentPath === '/' && currentHash === href.substring(href.indexOf('#'));
    }
    
    // For regular links, just check the pathname
    // and for the homepage, make sure there's no hash
    if (href === '/') {
        return currentPath === '/' && !currentHash;
    }
    
    return currentPath.startsWith(href);
  }


  const NavLink = ({ href, label }: { href: string; label: string }) => (
    <Link
      href={href}
      className={cn(
        'text-sm font-medium transition-colors hover:text-primary',
        isLinkActive(href) ? 'text-primary' : 'text-foreground/60'
      )}
      onClick={() => setMobileMenuOpen(false)}
    >
      {label}
    </Link>
  );

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2 px-2">
          <Image src="/idx/Aegis.jpg" alt="AEGIS Logo" width={100} height={50} className="h-12 w-auto object-contain" />
        </Link>
        <nav className="hidden items-center space-x-6 md:flex">
          {navLinks.map((link) => (
            <NavLink key={link.href} {...link} />
          ))}
        </nav>
        <div className="flex flex-1 items-center justify-end">
          <div className="md:hidden">
            <Sheet open={isMobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <div className="flex h-full flex-col">
                  <div className="flex items-center justify-between border-b pb-4">
                     <Link href="/" className="flex items-center space-x-2" onClick={() => setMobileMenuOpen(false)}>
                        <Image src="/idx/Aegis.jpg" alt="AEGIS Logo" width={100} height={50} className="max-h-10 w-auto" />
                    </Link>
                    <Button variant="ghost" size="icon" onClick={() => setMobileMenuOpen(false)}>
                        <X className="h-6 w-6" />
                         <span className="sr-only">Close menu</span>
                    </Button>
                  </div>
                  <nav className="mt-8 flex flex-col space-y-6">
                    {navLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className={cn(
                          'text-lg font-medium transition-colors hover:text-primary',
                          isLinkActive(link.href) ? 'text-primary' : 'text-foreground'
                        )}
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {link.label}
                      </Link>
                    ))}
                    <div className="border-t pt-6">
                        <h3 className="mb-4 text-base font-medium">All Courses</h3>
                         {courses.map(course => (
                              <Link key={course.slug} href={`/courses/${course.slug}`} className="block py-2 text-muted-foreground hover:text-primary" onClick={() => setMobileMenuOpen(false)}>
                                {course.title}
                              </Link>
                         ))}
                    </div>
                  </nav>
                </div>
              </SheetContent>
            </Sheet>
          </div>
          <Button asChild className="hidden md:flex">
            <Link href="/contact">Get Started</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
