import React from 'react';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Toaster } from '@/components/ui/sonner';
import { SignOutButton } from '@/components/SignOutButton';
import { Authenticated, Unauthenticated } from "convex/react";
import { SignInForm } from "@/components/SignInForm";
import { ConverterWidget } from '@/components/converter/ConverterWidget';
import { Sparkles, ArrowRight, ShieldCheck, Zap, Cloud } from 'lucide-react';
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
export default function HomePage() {
  return (
    <div className="min-h-screen bg-background relative overflow-x-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none opacity-50">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-500/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/10 rounded-full blur-[120px] animate-pulse" />
      </div>
      <nav className="fixed top-0 w-full z-50 border-b bg-background/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center shadow-lg">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight hidden sm:block">DocMorph</span>
          </div>
          <div className="flex items-center gap-3">
            <ThemeToggle className="relative top-0 right-0" />
            <Unauthenticated>
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" size="sm" className="rounded-full px-5">Sign In</Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[400px] p-0 overflow-hidden border-none bg-transparent shadow-none">
                  <div className="bg-card p-8 rounded-2xl border shadow-2xl">
                    <div className="text-center mb-6">
                      <h2 className="text-2xl font-bold mb-1">Welcome Back</h2>
                      <p className="text-sm text-muted-foreground">Sign in to sync your conversion history</p>
                    </div>
                    <SignInForm />
                  </div>
                </DialogContent>
              </Dialog>
            </Unauthenticated>
            <Authenticated>
              <SignOutButton />
            </Authenticated>
          </div>
        </div>
      </nav>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="pt-24 pb-12 md:pt-36 md:pb-20 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/5 border border-indigo-500/10 text-[10px] uppercase tracking-widest font-bold text-indigo-600 mb-8 animate-fade-in">
            <span className="flex h-1.5 w-1.5 rounded-full bg-indigo-500 animate-ping" />
            Browser-Native Conversion
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold tracking-tight text-balance leading-[1.05] mb-8 animate-slide-up">
            Convert docs with <br />
            <span className="text-gradient">effortless style</span>
          </h1>
          <p className="max-w-2xl text-lg md:text-xl text-muted-foreground mb-12 animate-slide-up [animation-delay:200ms] leading-relaxed">
            Experience the ultimate document transformer. Convert Markdown, HTML, and Text 
            instantly without your data ever leaving your browser.
          </p>
          <div className="w-full max-w-2xl animate-scale-in [animation-delay:400ms] mb-20">
            <ConverterWidget />
          </div>
          <Unauthenticated>
            <div className="max-w-xl p-6 rounded-2xl bg-indigo-600/5 border border-indigo-600/10 flex flex-col md:flex-row items-center gap-6 animate-fade-in [animation-delay:600ms]">
              <div className="text-left flex-1">
                <h3 className="font-bold text-lg mb-1">Unlock History Sync</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">Create a free account to save your conversion history and access them from any device.</p>
              </div>
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="bg-indigo-600 hover:bg-indigo-700 rounded-full px-6">Get Started</Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[400px] p-0 overflow-hidden border-none bg-transparent shadow-none">
                  <div className="bg-card p-8 rounded-2xl border shadow-2xl">
                    <div className="text-center mb-6">
                      <h2 className="text-2xl font-bold mb-1">Create Account</h2>
                      <p className="text-sm text-muted-foreground">Join DocMorph for pro features</p>
                    </div>
                    <SignInForm />
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </Unauthenticated>
        </div>
        <section className="py-24 border-t border-indigo-500/10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <FeatureCard
              icon={<ShieldCheck className="w-5 h-5" />}
              title="Private by Design"
              description="Your files are processed locally via Web APIs. We never see your content, ensuring enterprise-grade privacy."
            />
            <FeatureCard
              icon={<Zap className="w-5 h-5" />}
              title="Lightning Performance"
              description="Built on a high-performance Rust-inspired engine that converts documents in milliseconds, not minutes."
            />
            <FeatureCard
              icon={<Cloud className="w-5 h-5" />}
              title="Cloud History"
              description="Sign in to automatically sync conversion metadata. Re-download past work anytime from your dashboard."
            />
          </div>
        </section>
      </main>
      <footer className="py-12 border-t border-indigo-500/10 text-center text-muted-foreground text-sm">
        <p>&copy; {new Date().getFullYear()} DocMorph. Redefining document utilities.</p>
      </footer>
      <Toaster richColors closeButton position="bottom-right" />
    </div>
  );
}
function FeatureCard({ title, description, icon }: { title: string; description: string; icon: React.ReactNode }) {
  return (
    <div className="group space-y-4 p-8 rounded-2xl border bg-card/30 hover:bg-card hover:shadow-xl transition-all duration-300">
      <div className="h-12 w-12 rounded-xl bg-indigo-500/5 flex items-center justify-center text-indigo-600 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h3 className="font-bold text-xl">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">{description}</p>
    </div>
  );
}