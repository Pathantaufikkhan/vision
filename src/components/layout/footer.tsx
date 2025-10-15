import Link from 'next/link';
import { Twitter, Facebook, Instagram, Linkedin } from 'lucide-react';
import Logo from '@/components/logo';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const footerNavs = [
  {
    label: 'Company',
    items: [
      { href: '/about', name: 'About Us' },
      { href: '/eye-care', name: 'Eye Care' },
      { href: '/contact', name: 'Contact' },
      { href: '/admin/prescriptions', name: 'Admin' },
    ],
  },
  {
    label: 'Shop',
    items: [
      { href: '/products', name: 'All Products' },
      { href: '/products?category=frames', name: 'Frames' },
      { href: '/products?category=sunglasses', name: 'Sunglasses' },
      { href: '/lens-guide', name: 'Lens Guide' },
    ],
  },
  {
    label: 'Support',
    items: [
      { href: '/faq', name: 'FAQ' },
      { href: '/dashboard', name: 'My Account' },
      { href: '/feedback', name: 'Feedback' },
    ],
  },
];

const socialLinks = [
  { icon: Twitter, href: '#', name: 'Twitter' },
  { icon: Facebook, href: '#', name: 'Facebook' },
  { icon: Instagram, href: '#', name: 'Instagram' },
  { icon: Linkedin, href: '#', name: 'LinkedIn' },
];

export default function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <Logo />
            <p className="mt-4 text-sm max-w-xs">
              Your trusted partner for premium eyewear and expert eye care since 1985.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 lg:col-span-2">
            {footerNavs.map((nav) => (
              <div key={nav.label}>
                <h3 className="font-headline text-lg font-bold text-accent">{nav.label}</h3>
                <ul className="mt-4 space-y-2">
                  {nav.items.map((item) => (
                    <li key={item.name}>
                      <Link href={item.href} className="text-sm hover:text-primary transition-colors">
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="lg:col-span-1">
             <h3 className="font-headline text-lg font-bold text-accent">Stay in the Loop</h3>
             <p className="mt-2 text-sm">Get the latest on new arrivals, offers, and eye health tips.</p>
             <form className="mt-4 flex gap-2">
                <Input type="email" placeholder="Enter your email" className="bg-background"/>
                <Button type="submit">Subscribe</Button>
             </form>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Kwality Optical. All rights reserved.
          </p>
          <div className="flex items-center space-x-4 mt-4 md:mt-0">
            {socialLinks.map((social) => (
              <Link key={social.name} href={social.href} className="text-muted-foreground hover:text-primary">
                <social.icon className="h-5 w-5" />
                 <span className="sr-only">{social.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
