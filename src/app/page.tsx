"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Clapperboard } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { UserRole } from "@/lib/types";

export default function AuthPage() {
  const router = useRouter();
  const { login, signup } = useAuth();
  const { toast } = useToast();

  const [loginUsername, setLoginUsername] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [signupName, setSignupName] = useState("");
  const [signupUsername, setSignupUsername] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [role, setRole] = useState<UserRole>("consumer");

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    const user = login(loginUsername, loginPassword);
    if (user) {
      toast({ title: "Login Successful", description: `Welcome back, ${user.name || user.username}!` });
      router.push(user.role === "creator" ? "/upload" : "/reels");
    } else {
      toast({
        variant: "destructive",
        title: "Login Failed",
        description: "Invalid username or password.",
      });
    }
  };

  const handleSignup = (e: FormEvent) => {
    e.preventDefault();
    if (!signupUsername || !signupPassword) {
      toast({
        variant: "destructive",
        title: "Signup Failed",
        description: "Username and password are required.",
      });
      return;
    }
    const user = signup(signupName, signupUsername, signupPassword, role);
    if (user) {
      toast({ title: "Signup Successful", description: `Welcome, ${user.name || user.username}!` });
      router.push(user.role === "creator" ? "/upload" : "/reels");
    } else {
      toast({
        variant: "destructive",
        title: "Signup Failed",
        description: "Username already exists.",
      });
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="w-full max-w-md">
        <div className="flex justify-center items-center gap-2 mb-6">
          <Clapperboard className="w-8 h-8 text-primary" />
          <h1 className="text-3xl font-headline font-bold text-foreground">ReelLife</h1>
        </div>
        <Tabs defaultValue="login" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="login">Login</TabsTrigger>
            <TabsTrigger value="signup">Sign Up</TabsTrigger>
          </TabsList>
          <TabsContent value="login">
            <Card>
              <form onSubmit={handleLogin}>
                <CardHeader>
                  <CardTitle className="font-headline">Login</CardTitle>
                  <CardDescription>
                    Enter your credentials to access your account.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="login-username">Username</Label>
                    <Input id="login-username" value={loginUsername} onChange={(e) => setLoginUsername(e.target.value)} required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="login-password">Password</Label>
                    <Input id="login-password" type="password" value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)} required />
                  </div>
                </CardContent>
                <CardFooter>
                  <Button type="submit" className="w-full">Login</Button>
                </CardFooter>
              </form>
            </Card>
          </TabsContent>
          <TabsContent value="signup">
            <Card>
              <form onSubmit={handleSignup}>
                <CardHeader>
                  <CardTitle className="font-headline">Sign Up</CardTitle>
                  <CardDescription>
                    Create an account to start your ReelLife journey.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="signup-name">Name (Optional)</Label>
                    <Input id="signup-name" value={signupName} onChange={(e) => setSignupName(e.target.value)} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="signup-username">Username</Label>
                    <Input id="signup-username" value={signupUsername} onChange={(e) => setSignupUsername(e.target.value)} required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="signup-password">Password</Label>
                    <Input id="signup-password" type="password" value={signupPassword} onChange={(e) => setSignupPassword(e.target.value)} required />
                  </div>
                  <div className="space-y-2">
                    <Label>I am a...</Label>
                    <RadioGroup
                      defaultValue="consumer"
                      className="flex space-x-4"
                      value={role}
                      onValueChange={(value) => setRole(value as UserRole)}
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="consumer" id="r1" />
                        <Label htmlFor="r1">Consumer</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="creator" id="r2" />
                        <Label htmlFor="r2">Creator</Label>
                      </div>
                    </RadioGroup>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button type="submit" className="w-full">Sign Up</Button>
                </CardFooter>
              </form>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
