"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Clapperboard, Home, Upload, User as UserIcon, LogOut, Video } from "lucide-react";

import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { User } from "@/lib/types";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";

const creatorLinks = [
  { href: "/upload", label: "Upload", icon: Upload },
  { href: "/profile", label: "Profile", icon: UserIcon },
];

const consumerLinks = [
  { href: "/reels", label: "Reels", icon: Video },
  { href: "/profile", label: "Profile", icon: UserIcon },
];

export default function AppSidebar({ user }: { user: User }) {
  const { logout } = useAuth();
  const pathname = usePathname();

  const links = user.role === "creator" ? creatorLinks : consumerLinks;

  const NavLink = ({ href, label, icon: Icon }: typeof links[0]) => (
    <Link href={href} passHref>
      <Button
        variant={pathname === href ? "secondary" : "ghost"}
        className="w-full justify-start text-base"
      >
        <Icon className="mr-3 h-5 w-5" />
        <span className="font-headline">{label}</span>
      </Button>
    </Link>
  );

  return (
    <>
      <aside className="fixed top-0 left-0 z-40 hidden h-screen w-64 flex-col border-r bg-card lg:flex">
        <div className="flex h-16 items-center border-b px-6">
          <Link href={user.role === 'creator' ? '/upload' : '/reels'} className="flex items-center gap-2 font-semibold">
            <Clapperboard className="h-7 w-7 text-primary" />
            <span className="text-xl font-headline">ReelLife</span>
          </Link>
        </div>
        <div className="flex flex-1 flex-col overflow-y-auto">
          <nav className="flex-1 space-y-2 p-4">
            {links.map((link) => (
              <NavLink key={link.href} {...link} />
            ))}
          </nav>
          <div className="mt-auto space-y-4 p-4">
            <div className="p-2 rounded-lg border">
                <div className="flex items-center gap-3">
                    <Avatar>
                        <AvatarImage src={user.avatar} alt={user.name} />
                        <AvatarFallback>{(user.name || user.username).charAt(0).toUpperCase()}</AvatarFallback>
                    </Avatar>
                    <div>
                        <p className="font-semibold font-headline">{user.name || user.username}</p>
                        <p className="text-sm text-muted-foreground capitalize">@{user.username}</p>
                    </div>
                </div>
            </div>
            <Button variant="ghost" className="w-full justify-start text-base" onClick={logout}>
              <LogOut className="mr-3 h-5 w-5" />
              <span className="font-headline">Sign Out</span>
            </Button>
          </div>
        </div>
      </aside>
    </>
  );
}
