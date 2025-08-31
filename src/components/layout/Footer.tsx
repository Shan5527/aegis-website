import Link from 'next/link';
import { Instagram, Mail, Phone } from 'lucide-react';
import Image from 'next/image';

export function Footer() {
  return (
    <footer className="border-t bg-secondary">
      <div className="container py-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <Image src="/idx/Aegis.jpg" alt="AEGIS Logo" width={100} height={50} className="h-auto w-24" />
            </Link>
            <p className="text-sm text-muted-foreground">
              Empowering the next generation of tech leaders.
            </p>
          </div>
          <div className="space-y-2">
            <h4 className="font-semibold">Quick Links</h4>
            <ul className="space-y-1">
              <li><Link href="/" className="text-sm text-muted-foreground hover:text-primary">Home</Link></li>
              <li><Link href="/#courses" className="text-sm text-muted-foreground hover:text-primary">Courses</Link></li>
              <li><Link href="/about" className="text-sm text-muted-foreground hover:text-primary">About Us</Link></li>
              <li><Link href="/contact" className="text-sm text-muted-foreground hover:text-primary">Contact</Link></li>
            </ul>
          </div>
          <div className="space-y-2">
            <h4 className="font-semibold">Contact Us</h4>
            <ul className="space-y-2">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <a href="mailto:aegisgroups5@gmail.com" className="text-sm text-muted-foreground hover:text-primary">
                  aegisgroups5@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-muted-foreground" />
                 <a href="tel:9995550123" className="text-sm text-muted-foreground hover:text-primary">
                  (999) 555-0123
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Instagram className="h-4 w-4 text-muted-foreground" />
                <a href="https://instagram.com/_aegis_team" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-primary">
                  @_aegis_team
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t pt-6 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} AEGIS Ed-tech. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
