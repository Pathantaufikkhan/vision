
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Menu, Search, User, Heart, ShoppingCart, X, LogOut } from 'lucide-react';

import Logo from '@/components/logo';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetClose,
  SheetTrigger,
} from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { useUser, useAuth } from '@/firebase';

const navLinks = [
  { href: '/products', label: 'Products' },
  { href: '/lens-guide', label: 'Lens Guide' },
  { href: '/eye-care', label: 'Eye Care' },
  { href: '/about', label: 'About Us' },
  { href: '/book-appointment', label: 'Book Appointment' },
];

export default function Header() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, isUserLoading } = useUser();
  const auth = useAuth();

  const handleSignOut = () => {
    if (auth) {
      auth.signOut();
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="mr-4 hidden md:flex">
          <Logo />
        </div>

        {/* Mobile Menu */}
        <div className="md:hidden">
          <Sheet open={isMobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu />
                <span className="sr-only">Open Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
               <SheetHeader className="flex-row justify-between items-center border-b pb-4">
                 <SheetTitle className="sr-only">Mobile Menu</SheetTitle>
                 <Logo />
                 <SheetClose asChild>
                   <Button variant="ghost" size="icon">
                     <X />
                     <span className="sr-only">Close Menu</span>
                   </Button>
                 </SheetClose>
               </SheetHeader>
              <div className="flex flex-col h-full">
                <nav className="flex flex-col gap-4 mt-8">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={cn(
                        'text-lg font-medium',
                        pathname === link.href
                          ? 'text-primary'
                          : 'text-foreground/80 hover:text-foreground'
                      )}
                    >
                      {link.label}
                    </Link>
                  ))}
                  <Link
                    href="/contact"
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-lg font-medium text-foreground/80 hover:text-foreground"
                  >
                    Contact
                  </Link>
                  <Link
                    href="/admin"
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-lg font-medium text-foreground/80 hover:text-foreground"
                  >
                    Admin
                  </Link>
                </nav>
                <div className="mt-auto pt-4">
                  {user ? (
                    <div className="flex flex-col gap-2">
                       <Button asChild className="w-full">
                         <Link href="/dashboard">My Account</Link>
                       </Button>
                       <Button variant="outline" className="w-full" onClick={handleSignOut}>Sign Out</Button>
                    </div>
                  ) : (
                     <div className="flex flex-col gap-2">
                        <Button asChild className="w-full">
                            <Link href="/login">Login</Link>
                        </Button>
                        <Button asChild variant="secondary" className="w-full">
                            <Link href="/signup">Sign Up</Link>
                        </Button>
                    </div>
                  )}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>

        <div className="flex w-full items-center justify-center md:justify-start">
          <div className="md:hidden">
            <Logo />
          </div>
          <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'transition-colors hover:text-primary',
                  pathname === link.href
                    ? 'text-primary'
                    : 'text-foreground/60'
                )}
              >
                {link.label}
              </Link>
            ))}
             <Link
              href="/contact"
              className={cn(
                'transition-colors hover:text-primary',
                pathname.startsWith('/contact')
                  ? 'text-primary'
                  : 'text-foreground/60'
              )}
            >
              Contact
            </Link>
            <Link
              href="/admin"
              className={cn(
                'transition-colors hover:text-primary',
                pathname.startsWith('/admin')
                  ? 'text-primary'
                  : 'text-foreground/60'
              )}
            >
              Admin
            </Link>
          </nav>
        </div>

        <div className="flex items-center justify-end space-x-2">
          <Button variant="ghost" size="icon">
            <Search className="h-5 w-5" />
            <span className="sr-only">Search</span>
          </Button>
          {!isUserLoading && (
            <>
              {user ? (
                <>
                  <Button variant="ghost" size="icon" asChild>
                    <Link href="/dashboard">
                      <User className="h-5 w-5" />
                      <span className="sr-only">My Account</span>
                    </Link>
                  </Button>
                  <Button variant="ghost" size="icon" asChild>
                    <Link href="/dashboard/favorites">
                      <Heart className="h-5 w-5" />
                      <span className="sr-only">Favorites</span>
                    </Link>
                  </Button>
                  <Button variant="ghost" size="icon">
                    <ShoppingCart className="h-5 w-5" />
                    <span className="sr-only">Cart</span>
                  </Button>
                   <Button variant="ghost" size="icon" onClick={handleSignOut}>
                      <LogOut className="h-5 w-5" />
                      <span className="sr-only">Sign Out</span>
                    </Button>
                </>
              ) : (
                <>
                  <Button asChild variant="ghost">
                    <Link href="/login">Login</Link>
                  </Button>
                  <Button asChild>
                    <Link href="/signup">Sign Up</Link>
                  </Button>
                </>
              )}
            </>
          )}
        </div>
      </div>
    </header>
  );
}
