import React from 'react';
import { Link } from 'react-router-dom';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Toaster } from '@/components/ui/sonner';
import { SignOutButton } from '@/components/SignOutButton';
import { Authenticated, Unauthenticated } from "convex/react";
import { SignInForm } from "@/components/SignInForm";
import { ConverterWidget } from '@/components/converter/ConverterWidget';
import { Sparkles, ShieldCheck, Zap, Cloud, FileCode, FileSpreadsheet, Lock, FileText } from 'lucide-react';
import { Dialog, DialogContent, DialogTrigger, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
export default function HomePage() {
  return (
    <div className="min-h-screen bg-background relative overflow-x-hidden">
      {/* Background Orbs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none -z-10 overflow-hidden">
        <div className="absolute top-[-5%] left-[-10%] w-[50%] h-[50%] bg-indigo-600/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[20%] right-[-10%] w-[40%] h-[40%] bg-purple-600/10 rounded-full blur-[120px] animate-pulse" />
      </div>
      <nav className="fixed top-0 w-full z-50 border-b bg-background/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 pl-8 md:pl-10">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center shadow-indigo-500/20 shadow-xl">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="font-display font-bold text-xl tracking-tight hidden sm:block">All Document Converter</span>
          </div>
          <div className="flex items-center gap-3">
            <ThemeToggle className="relative top-0 right-0" />
            <Unauthenticated>
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="ghost" size="sm" className="font-bold">Sign In</Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[400px] p-0 overflow-hidden border border-border bg-card shadow-2xl rounded-2xl">
                  <div className="p-8">
                    <div className="text-center mb-6">
                      <DialogTitle className="text-2xl font-bold mb-1">Sign In</DialogTitle>
                      <DialogDescription className="text-sm text-muted-foreground">Securely access your conversion history</DialogDescription>
                    </div>
                    <SignInForm />
                  </div>
                </DialogContent>
              </Dialog>
              <Dialog>
                <DialogTrigger asChild>
                  <Button size="sm" className="bg-indigo-600 hover:bg-indigo-700 rounded-full px-5 font-bold shadow-lg shadow-indigo-600/20">Start Converting</Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[400px] p-0 overflow-hidden border border-border bg-card shadow-2xl rounded-2xl">
                  <div className="p-8">
                    <div className="text-center mb-6">
                      <DialogTitle className="text-2xl font-bold mb-1">Create Account</DialogTitle>
                      <DialogDescription className="text-sm text-muted-foreground">Unlock history sync and pro tools</DialogDescription>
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
        <div className="pt-28 pb-12 md:pt-40 md:pb-24 flex flex-col items-center text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-[10px] uppercase tracking-[0.2em] font-black text-indigo-600 mb-10 animate-fade-in shadow-sm">
            <span className="flex h-2 w-2 rounded-full bg-indigo-500 animate-pulse" />
            Universal Conversion Engine v2.0
          </div>
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-display font-bold tracking-tighter text-balance leading-[0.9] mb-10 animate-slide-up">
            All Document <br />
            <span className="text-gradient">Converter.</span>
          </h1>
          <p className="max-w-3xl text-lg md:text-2xl text-muted-foreground mb-16 animate-slide-up [animation-delay:200ms] leading-relaxed font-medium">
            Professional-grade conversion for <span className="text-foreground font-bold">DOCX, PDF, XLSX</span> and more.
            All processing happens in your browser—your data never touches our servers.
          </p>
          <div className="w-full max-w-3xl animate-scale-in [animation-delay:400ms] mb-24 relative">
             <div className="absolute inset-0 bg-indigo-600/5 blur-[100px] -z-10 rounded-full" />
             <ConverterWidget />
             <div className="mt-8 flex flex-wrap justify-center gap-8 opacity-40 grayscale hover:grayscale-0 transition-all duration-700">
               <FileCode className="h-6 w-6" />
               <FileSpreadsheet className="h-6 w-6" />
               <FileText className="h-6 w-6" />
               <Sparkles className="h-6 w-6" />
             </div>
          </div>
        </div>
        <section className="py-24 border-t border-indigo-500/10 relative">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <FeatureCard
              icon={<Lock className="w-5 h-5" />}
              title="Absolute Privacy"
              description="Built with industry standards. Binary data like DOCX or XLSX is parsed entirely via client-side libraries. 100% Local Processing."
            />
            <FeatureCard
              icon={<Zap className="w-5 h-5" />}
              title="Instant Results"
              description="No upload queues. No processing delays. Native performance ensures large documents are converted in milliseconds using your device's power."
            />
            <FeatureCard
              icon={<Cloud className="w-5 h-5" />}
              title="History Sync"
              description="Connect your account to securely store conversion results in your private vault. Access your converted documents from any device."
            />
          </div>
        </section>
        <section className="py-24 mb-12 rounded-[3rem] bg-indigo-600 overflow-hidden relative">
          <div className="absolute inset-0 opacity-20 pointer-events-none">
             <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />
          </div>
          <div className="relative z-10 text-center px-6">
            <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6">Ready to convert your documents?</h2>
            <p className="text-indigo-100 text-lg mb-10 max-w-2xl mx-auto opacity-80">Join thousands of users converting files with military-grade privacy and speed.</p>
            <Unauthenticated>
              <Dialog>
                <DialogTrigger asChild>
                  <Button size="lg" className="bg-white text-indigo-600 hover:bg-indigo-50 rounded-full px-10 font-black text-lg shadow-2xl">Convert Now</Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[400px] p-0 overflow-hidden border border-border bg-card shadow-2xl rounded-2xl">
                  <div className="p-8">
                    <div className="text-center mb-6">
                      <DialogTitle className="text-2xl font-bold mb-1">Sign In or Create Account</DialogTitle>
                      <DialogDescription className="text-sm text-muted-foreground">Access your conversion history and start converting documents securely</DialogDescription>
                    </div>
                    <SignInForm />
                  </div>
                </DialogContent>
              </Dialog>
            </Unauthenticated>
            <Authenticated>
              <Button asChild size="lg" className="bg-white text-indigo-600 hover:bg-indigo-50 rounded-full px-10 font-black text-lg shadow-2xl">
                <Link to="/dashboard">View History</Link>
              </Button>
            </Authenticated>
          </div>
        </section>
      </main>
      <footer className="py-16 border-t border-indigo-500/10 text-center">
        <div className="flex justify-center gap-6 mb-8 text-muted-foreground">
          <span className="hover:text-indigo-600 cursor-pointer transition-colors font-bold text-xs uppercase tracking-widest">Privacy</span>
          <span className="hover:text-indigo-600 cursor-pointer transition-colors font-bold text-xs uppercase tracking-widest">Terms</span>
          <span className="hover:text-indigo-600 cursor-pointer transition-colors font-bold text-xs uppercase tracking-widest">Security</span>
        </div>
        <p className="text-muted-foreground/50 text-[10px] uppercase font-bold tracking-[0.3em]">&copy; {new Date().getFullYear()} All Document Converter • Professional Edition</p>
      </footer>
      <Toaster richColors closeButton position="bottom-right" />
    </div>
  );
}
function FeatureCard({ title, description, icon }: { title: string; description: string; icon: React.ReactNode }) {
  return (
    <div className="group space-y-5 p-10 rounded-[2rem] border bg-card/40 hover:bg-card hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
      <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-500">
        {icon}
      </div>
      <h3 className="font-bold text-2xl tracking-tight">{title}</h3>
      <p className="text-muted-foreground leading-relaxed font-medium">{description}</p>
    </div>
  );
}