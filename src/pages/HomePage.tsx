import React from 'react';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Toaster } from '@/components/ui/sonner';
import { SignOutButton } from '@/components/SignOutButton';
import { Authenticated, Unauthenticated } from "convex/react";
import { SignInForm } from "@/components/SignInForm";
import { ConverterWidget } from '@/components/converter/ConverterWidget';
import { Sparkles, ArrowRight } from 'lucide-react';
export default function HomePage() {
  return (
    <div className="min-h-screen bg-background relative overflow-x-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-indigo-500/5 rounded-full blur-3xl animate-pulse" />
      </div>
      <nav className="fixed top-0 w-full z-50 border-b bg-background/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center shadow-lg">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight">DocMorph</span>
          </div>
          <div className="flex items-center gap-4">
            <ThemeToggle className="relative top-0 right-0" />
            <Authenticated>
              <SignOutButton />
            </Authenticated>
          </div>
        </div>
      </nav>
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-24 md:py-32 lg:py-40 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-muted border text-xs font-medium mb-8 animate-fade-in">
            <span className="flex h-2 w-2 rounded-full bg-indigo-500 animate-pulse" />
            The Future of Document Conversion
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold tracking-tight text-balance leading-[1.1] mb-8 animate-slide-up">
            Transform your docs with <br />
            <span className="text-gradient">pure elegance</span>
          </h1>
          <p className="max-w-2xl text-lg md:text-xl text-muted-foreground mb-12 animate-slide-up [animation-delay:200ms]">
            Seamlessly convert between Markdown, HTML, and Text with a click. 
            Beautiful, fast, and secure local processing.
          </p>
          <div className="w-full max-w-2xl animate-scale-in [animation-delay:400ms]">
            <ConverterWidget />
          </div>
        </div>
        <section className="py-24 border-t">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <FeatureCard 
              title="Local Privacy" 
              description="Your files never leave your browser. All text processing happens locally on your machine."
            />
            <FeatureCard 
              title="Markdown Support" 
              description="Full support for GFM Markdown, turning messy HTML into clean, readable source code."
            />
            <FeatureCard 
              title="Instant Download" 
              description="No waiting for server queues. Get your converted files instantly with zero latency."
            />
          </div>
        </section>
      </main>
      <Unauthenticated>
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-background/80 backdrop-blur-sm p-4">
          <div className="w-full max-w-md bg-card p-8 rounded-2xl shadow-2xl border">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold mb-2">Welcome to DocMorph</h2>
              <p className="text-muted-foreground">Sign in to start converting documents</p>
            </div>
            <SignInForm />
          </div>
        </div>
      </Unauthenticated>
      <footer className="py-12 border-t text-center text-muted-foreground text-sm">
        <p>&copy; {new Date().getFullYear()} DocMorph. Built with passion for developers.</p>
      </footer>
      <Toaster richColors closeButton />
    </div>
  );
}
function FeatureCard({ title, description }: { title: string; description: string }) {
  return (
    <div className="space-y-4 p-6 rounded-2xl border bg-card/50 hover:bg-card transition-colors">
      <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
        <ArrowRight className="w-5 h-5 text-primary" />
      </div>
      <h3 className="font-bold text-xl">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">{description}</p>
    </div>
  );
}