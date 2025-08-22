
"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  ChevronRight,
  Home,
  ChevronDown,
  Clock,
  Search,
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type BreadcrumbItem = {
  label: string;
  href: string;
  isCurrent?: boolean;
};

type BreadcrumbsProps = {
  items?: BreadcrumbItem[];
  userType?: 'family' | 'caregiver';
  isProgressIndicator?: boolean;
  isSearchResult?: boolean;
  searchQuery?: string;
};

const familyPaths = [
  { label: 'Home', href: '/' },
  { label: 'Dashboard', href: '/family/dashboard' },
  { label: 'Current Page', href: '#', isCurrent: true },
];

const caregiverPaths = [
  { label: 'Home', href: '/' },
  { label: 'Caregiver Portal', href: '/caregiver/portal' },
  { label: 'Current Page', href: '#', isCurrent: true },
];

const recentlyVisitedPaths = [
  { label: 'Services', href: '#services' },
  { label: 'Our Team', href: '#team' },
  { label: 'Pricing', href: '#pricing' },
];

export function Breadcrumbs({
  items,
  userType,
  isProgressIndicator = false,
  isSearchResult = false,
  searchQuery,
}: BreadcrumbsProps) {
  const [derivedItems, setDerivedItems] = useState<BreadcrumbItem[]>([]);

  useEffect(() => {
    if (items) {
      setDerivedItems(items);
    } else if (isSearchResult) {
      setDerivedItems([
        { label: 'Home', href: '/' },
        {
          label: `Search Results for "${searchQuery}"`,
          href: `/search?q=${searchQuery}`,
          isCurrent: true,
        },
      ]);
    } else if (userType === 'family') {
      setDerivedItems(familyPaths);
    } else if (userType === 'caregiver') {
      setDerivedItems(caregiverPaths);
    } else {
      setDerivedItems([{ label: 'Home', href: '/', isCurrent: true }]);
    }
  }, [items, userType, isSearchResult, searchQuery]);

  const renderItem = (item: BreadcrumbItem, index: number) => {
    const isLast = index === derivedItems.length - 1;
    const isCurrent = item.isCurrent || isLast;

    const linkClasses = cn(
      'flex items-center gap-2 rounded-md transition-colors min-h-[44px] px-3',
      'focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
      isCurrent
        ? 'font-semibold text-foreground'
        : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
    );

    const progressClasses = cn(
        'w-full h-1 rounded-full',
        isCurrent ? 'bg-primary' : 'bg-muted'
    )

    if (isProgressIndicator) {
      return (
         <div key={index} className="flex flex-col items-center gap-2 flex-1">
             <div 
                className={cn(
                    'h-8 w-8 rounded-full flex items-center justify-center border-2',
                    isCurrent ? 'bg-primary border-primary text-primary-foreground' : 'bg-muted border-border',
                    !isCurrent && index < derivedItems.findIndex(i => i.isCurrent) ? 'bg-primary/50 border-primary/50' : ''
                )}
                aria-label={`Step ${index + 1}: ${item.label}`}
             >
                {index + 1}
             </div>
            <span className="text-xs text-center text-muted-foreground">{item.label}</span>
         </div>
      )
    }

    if (isCurrent) {
      return (
        <DropdownMenu key={index}>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className={cn(linkClasses, 'font-semibold text-foreground')}
              aria-current="page"
            >
              {isSearchResult ? (
                <Search className="h-4 w-4" />
              ) : (
                <Home className="h-4 w-4" />
              )}
              <span>{item.label}</span>
              <ChevronDown className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start">
            <DropdownMenuItem disabled>Recently Visited</DropdownMenuItem>
            {recentlyVisitedPaths.map((path) => (
              <DropdownMenuItem key={path.href} asChild>
                <Link href={path.href} className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  {path.label}
                </Link>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      );
    }

    return (
      <Link href={item.href} legacyBehavior>
        <a className={linkClasses} key={index}>
          {index === 0 && <Home className="h-4 w-4" />}
          <span>{item.label}</span>
        </a>
      </Link>
    );
  };

  if (isProgressIndicator) {
    return (
        <nav aria-label="Progress">
            <ol className="flex items-center justify-between">
                {derivedItems.map((item, index) => (
                    <React.Fragment key={index}>
                        {renderItem(item, index)}
                        {index < derivedItems.length - 1 && (
                             <div className={cn("flex-1 h-1 mx-2 rounded-full", derivedItems[index+1].isCurrent || index+1 < derivedItems.findIndex(i => i.isCurrent) ? 'bg-primary' : 'bg-border')} />
                        )}
                    </React.Fragment>
                ))}
            </ol>
        </nav>
    )
  }

  return (
    <nav
      aria-label="Breadcrumb"
      className="bg-card border-b text-sm p-2"
    >
      <ol className="container mx-auto flex items-center gap-1">
        {derivedItems.map((item, index) => (
          <li key={index} className="flex items-center gap-1">
            {renderItem(item, index)}
            {!isLast(index) && (
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
            )}
          </li>
        ))}
      </ol>
    </nav>
  );

  function isLast(index: number) {
      return index === derivedItems.length - 1;
  }
}
