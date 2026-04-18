import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { DropZone } from './DropZone';
import { processConversion, type ConversionFormat } from '@/lib/conversion-logic';
import { CheckCircle2, Download, RefreshCcw, Settings2, Cloud } from 'lucide-react';
import { toast } from 'sonner';
import confetti from 'canvas-confetti';
import { useMutation, useConvexAuth } from "convex/react";
import { api } from "@convex/_generated/api";
type Step = 'IDLE' | 'OPTIONS' | 'PROCESSING' | 'DONE';
export function ConverterWidget() {
  const [step, setStep] = useState<Step>('IDLE');
  const [file, setFile] = useState<File | null>(null);
  const [targetFormat, setTargetFormat] = useState<ConversionFormat>('markdown');
  const [progress, setProgress] = useState(0);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [isSyncing, setIsSyncing] = useState(false);
  const { isAuthenticated } = useConvexAuth();
  const generateUploadUrl = useMutation(api.files.generateUploadUrl);
  const saveFileMetadata = useMutation(api.files.saveFileMetadata);
  const handleFileDrop = useCallback((droppedFile: File) => {
    setFile(droppedFile);
    setStep('OPTIONS');
  }, []);
  const syncToHistory = async (blob: Blob, originalName: string) => {
    if (!isAuthenticated) return;
    setIsSyncing(true);
    try {
      const uploadUrl = await generateUploadUrl();
      const result = await fetch(uploadUrl, {
        method: "POST",
        headers: { "Content-Type": blob.type },
        body: blob,
      });
      const { storageId } = await result.json();
      const newFilename = `${originalName.split('.')[0]}.${targetFormat === 'markdown' ? 'md' : targetFormat}`;
      await saveFileMetadata({
        storageId,
        filename: newFilename,
        mimeType: blob.type,
        size: blob.size,
        description: `Converted to ${targetFormat.toUpperCase()}`
      });
      toast.success("Saved to history", { icon: <Cloud className="h-4 w-4" /> });
    } catch (error) {
      console.error("Failed to sync conversion to cloud:", error);
      // Don't toast error for optional background sync to avoid annoying user
    } finally {
      setIsSyncing(false);
    }
  };
  const startConversion = async () => {
    if (!file) return;
    setStep('PROCESSING');
    setProgress(0);
    const interval = setInterval(() => {
      setProgress(prev => Math.min(prev + Math.random() * 30, 90));
    }, 300);
    try {
      const resultBlob = await processConversion(file, targetFormat);
      clearInterval(interval);
      setProgress(100);
      const url = URL.createObjectURL(resultBlob);
      setDownloadUrl(url);
      // Start background sync if possible
      void syncToHistory(resultBlob, file.name);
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
    setIsSyncing(false);
  };
  return (
    <Card className="shadow-2xl border-indigo-500/10 overflow-hidden bg-card/60 backdrop-blur-xl">
      <CardContent className="p-0">
        <AnimatePresence mode="wait">
          {step === 'IDLE' && (
            <motion.div
              key="idle"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="p-8"
            >
              <DropZone onFileAccepted={handleFileDrop} />
            </motion.div>
          )}
          {step === 'OPTIONS' && file && (
            <motion.div
              key="options"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="p-8 space-y-6"
            >
              <div className="flex items-center gap-4 p-5 rounded-2xl bg-muted/40 border border-indigo-500/5">
                <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-600">
                  <Settings2 className="w-6 h-6" />
                </div>
                <div className="text-left overflow-hidden">
                  <p className="font-bold truncate text-lg">{file.name}</p>
                  <p className="text-xs text-muted-foreground font-mono uppercase">{(file.size / 1024).toFixed(1)} KB • {file.type || 'RAW'}</p>
                </div>
              </div>
              <div className="space-y-4 text-left">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Select Output Format</label>
                  {isAuthenticated && (
                    <div className="flex items-center gap-1.5 text-[10px] font-bold text-indigo-500 uppercase tracking-tighter">
                      <Cloud className="h-3 w-3" /> Auto-Sync Enabled
                    </div>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {(['markdown', 'html', 'txt', 'pdf'] as const).map((format) => (
                    <button
                      key={format}
                      onClick={() => setTargetFormat(format)}
                      className={`px-4 py-4 rounded-xl border-2 transition-all text-sm font-bold tracking-tight shadow-sm ${
                        targetFormat === format
                        ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950 text-indigo-600 ring-2 ring-indigo-500/10'
                        : 'border-transparent bg-muted/50 hover:bg-muted'
                      }`}
                    >
                      {format.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex gap-4 pt-4">
                <Button variant="outline" className="flex-1 h-14 rounded-2xl font-bold border-indigo-500/10" onClick={reset}>Cancel</Button>
                <Button className="flex-1 h-14 rounded-2xl bg-indigo-600 hover:bg-indigo-700 shadow-lg font-bold text-lg transition-transform active:scale-[0.98]" onClick={startConversion}>
                  Convert
                </Button>
              </div>
            </motion.div>
          )}
          {step === 'PROCESSING' && (
            <motion.div
              key="processing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="p-16 text-center space-y-10"
            >
              <div className="relative w-28 h-28 mx-auto">
                <motion.div
                  className="absolute inset-0 rounded-full border-[6px] border-indigo-500/10"
                />
                <motion.div
                  className="absolute inset-0 rounded-full border-[6px] border-indigo-600 border-t-transparent"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                   <Zap className="h-10 w-10 text-indigo-600 animate-pulse" />
                </div>
              </div>
              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-bold mb-2">Morphing Document</h3>
                  <p className="text-sm text-muted-foreground">Synthesizing {targetFormat.toUpperCase()} structure...</p>
                </div>
                <div className="max-w-xs mx-auto space-y-2">
                  <Progress value={progress} className="h-2.5 bg-indigo-500/5" />
                  <p className="text-[10px] font-bold text-indigo-500 uppercase tracking-widest">{Math.round(progress)}% Complete</p>
                </div>
              </div>
            </motion.div>
          )}
          {step === 'DONE' && (
            <motion.div
              key="done"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-12 text-center space-y-10"
            >
              <div className="w-24 h-24 bg-green-500/10 rounded-full flex items-center justify-center mx-auto text-green-500 border border-green-500/20">
                <CheckCircle2 className="w-12 h-12" />
              </div>
              <div>
                <h3 className="text-3xl font-bold mb-2">Perfectly Morphed</h3>
                <p className="text-muted-foreground font-medium">Your new {targetFormat.toUpperCase()} document is ready.</p>
              </div>
              <div className="flex flex-col gap-4">
                <Button
                  asChild
                  size="lg"
                  className="w-full h-16 rounded-2xl bg-indigo-600 hover:bg-indigo-700 shadow-xl text-xl font-bold group"
                >
                  <a href={downloadUrl || '#'} download={`${file?.name.split('.')[0]}.${targetFormat === 'markdown' ? 'md' : targetFormat}`}>
                    <Download className="mr-3 w-6 h-6 group-hover:animate-bounce" /> Download File
                  </a>
                </Button>
                <div className="flex gap-3">
                  <Button variant="ghost" onClick={reset} className="flex-1 h-12 rounded-xl text-muted-foreground hover:text-foreground font-bold">
                    <RefreshCcw className="mr-2 w-4 h-4" /> Convert Another
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </CardContent>
    </Card>
  );
}