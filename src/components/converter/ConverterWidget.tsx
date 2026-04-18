import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { DropZone } from './DropZone';
import { processConversion, type ConversionFormat } from '@/lib/conversion-logic';
import { CheckCircle2, Download, RefreshCcw, Settings2 } from 'lucide-react';
import { toast } from 'sonner';
import confetti from 'canvas-confetti';
type Step = 'IDLE' | 'OPTIONS' | 'PROCESSING' | 'DONE';
export function ConverterWidget() {
  const [step, setStep] = useState<Step>('IDLE');
  const [file, setFile] = useState<File | null>(null);
  const [targetFormat, setTargetFormat] = useState<ConversionFormat>('markdown');
  const [progress, setProgress] = useState(0);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const handleFileDrop = useCallback((droppedFile: File) => {
    setFile(droppedFile);
    setStep('OPTIONS');
  }, []);
  const startConversion = async () => {
    if (!file) return;
    setStep('PROCESSING');
    setProgress(0);
    // Simulated progress increment
    const interval = setInterval(() => {
      setProgress(prev => Math.min(prev + Math.random() * 30, 90));
    }, 400);
    try {
      const resultBlob = await processConversion(file, targetFormat);
      clearInterval(interval);
      setProgress(100);
      const url = URL.createObjectURL(resultBlob);
      setDownloadUrl(url);
      setTimeout(() => {
        setStep('DONE');
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#4F46E5', '#8B5CF6', '#F472B6']
        });
      }, 500);
    } catch (error) {
      clearInterval(interval);
      setStep('OPTIONS');
      toast.error('Conversion failed. Please try a different file format.');
      console.error(error);
    }
  };
  const reset = () => {
    if (downloadUrl) URL.revokeObjectURL(downloadUrl);
    setFile(null);
    setStep('IDLE');
    setDownloadUrl(null);
    setProgress(0);
  };
  return (
    <Card className="shadow-2xl border-indigo-100 dark:border-indigo-900/30 overflow-hidden bg-card/80 backdrop-blur-sm">
      <CardContent className="p-0">
        <AnimatePresence mode="wait">
          {step === 'IDLE' && (
            <motion.div
              key="idle"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="p-8"
            >
              <DropZone onFileAccepted={handleFileDrop} />
            </motion.div>
          )}
          {step === 'OPTIONS' && file && (
            <motion.div
              key="options"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="p-8 space-y-6"
            >
              <div className="flex items-center gap-4 p-4 rounded-xl bg-muted border">
                <div className="w-12 h-12 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-600">
                  <Settings2 className="w-6 h-6" />
                </div>
                <div className="text-left">
                  <p className="font-bold truncate max-w-[200px]">{file.name}</p>
                  <p className="text-xs text-muted-foreground uppercase">{(file.size / 1024).toFixed(1)} KB</p>
                </div>
              </div>
              <div className="space-y-3 text-left">
                <label className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Target Format</label>
                <div className="grid grid-cols-2 gap-3">
                  {(['markdown', 'html', 'txt', 'pdf'] as const).map((format) => (
                    <button
                      key={format}
                      onClick={() => setTargetFormat(format)}
                      className={`px-4 py-3 rounded-xl border-2 transition-all text-sm font-medium ${
                        targetFormat === format 
                        ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950 text-indigo-600' 
                        : 'border-transparent bg-muted hover:bg-accent'
                      }`}
                    >
                      {format.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex gap-3 pt-4">
                <Button variant="outline" className="flex-1 h-12 rounded-xl" onClick={reset}>Cancel</Button>
                <Button className="flex-1 h-12 rounded-xl bg-indigo-600 hover:bg-indigo-700" onClick={startConversion}>
                  Convert Now
                </Button>
              </div>
            </motion.div>
          )}
          {step === 'PROCESSING' && (
            <motion.div
              key="processing"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-12 text-center space-y-8"
            >
              <div className="relative w-24 h-24 mx-auto">
                <div className="absolute inset-0 rounded-full border-4 border-indigo-100 dark:border-indigo-900" />
                <motion.div 
                  className="absolute inset-0 rounded-full border-4 border-indigo-600 border-t-transparent"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                />
              </div>
              <div className="space-y-4">
                <h3 className="text-2xl font-bold">Processing File...</h3>
                <Progress value={progress} className="h-2 w-64 mx-auto" />
                <p className="text-sm text-muted-foreground animate-pulse">Hang tight, we're working our magic</p>
              </div>
            </motion.div>
          )}
          {step === 'DONE' && (
            <motion.div
              key="done"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-12 text-center space-y-8"
            >
              <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto text-green-600">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <div className="space-y-2">
                <h3 className="text-3xl font-bold">Conversion Ready!</h3>
                <p className="text-muted-foreground">Your {targetFormat.toUpperCase()} file is ready for download.</p>
              </div>
              <div className="flex flex-col gap-3">
                <Button 
                  asChild
                  size="lg" 
                  className="w-full h-14 rounded-xl bg-indigo-600 hover:bg-indigo-700 shadow-lg text-lg"
                >
                  <a href={downloadUrl || '#'} download={`${file?.name.split('.')[0]}.${targetFormat === 'markdown' ? 'md' : targetFormat}`}>
                    <Download className="mr-2 w-5 h-5" /> Download Result
                  </a>
                </Button>
                <Button variant="ghost" onClick={reset} className="text-muted-foreground hover:text-foreground">
                  <RefreshCcw className="mr-2 w-4 h-4" /> Convert Another
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </CardContent>
    </Card>
  );
}