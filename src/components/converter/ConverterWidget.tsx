import React, { useState, useCallback, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { DropZone } from './DropZone';
import { processConversion, type ConversionFormat } from '@/lib/conversion-logic';
import { CheckCircle2, Download, RefreshCcw, Settings2, Cloud, Zap, FileText, FileSpreadsheet, FileJson, FileType } from 'lucide-react';
import { toast } from 'sonner';
import confetti from 'canvas-confetti';
import { useMutation, useConvexAuth } from "convex/react";
import { api } from "@convex/_generated/api";
type Step = 'IDLE' | 'OPTIONS' | 'PROCESSING' | 'DONE';
const FORMAT_ICONS: Record<string, React.ReactNode> = {
  docx: <FileText className="w-4 h-4" />,
  pdf: <FileType className="w-4 h-4" />,
  xlsx: <FileSpreadsheet className="w-4 h-4" />,
  csv: <FileSpreadsheet className="w-4 h-4" />,
  markdown: <FileCode className="w-4 h-4" />,
  txt: <FileText className="w-4 h-4" />,
  html: <FileJson className="w-4 h-4" />,
  pptx: <FileType className="w-4 h-4" />,
};
function FileCode(props: any) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
    </svg>
  );
}
export function ConverterWidget() {
  const [step, setStep] = useState<Step>('IDLE');
  const [file, setFile] = useState<File | null>(null);
  const [targetFormat, setTargetFormat] = useState<ConversionFormat>('pdf');
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState('Initializing...');
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const { isAuthenticated } = useConvexAuth();
  const generateUploadUrl = useMutation(api.files.generateUploadUrl);
  const saveFileMetadata = useMutation(api.files.saveFileMetadata);
  // Memory safety: Clean up object URLs
  useEffect(() => {
    return () => {
      if (downloadUrl) URL.revokeObjectURL(downloadUrl);
    };
  }, [downloadUrl]);
  const inputFormat = useMemo(() => {
    if (!file) return '';
    return file.name.split('.').pop()?.toLowerCase() || '';
  }, [file]);
  const availableTargets = useMemo(() => {
    const all: ConversionFormat[] = ['pdf', 'docx', 'txt', 'markdown', 'html', 'xlsx', 'csv', 'pptx'];
    return all.filter(f => f !== inputFormat);
  }, [inputFormat]);
  const handleFileDrop = useCallback((droppedFile: File) => {
    setFile(droppedFile);
    setStep('OPTIONS');
    const ext = droppedFile.name.split('.').pop()?.toLowerCase();
    if (ext === 'docx') setTargetFormat('pdf');
    else if (ext === 'xlsx' || ext === 'csv') setTargetFormat(ext === 'xlsx' ? 'csv' : 'xlsx');
    else setTargetFormat('docx');
  }, []);
  const syncToHistory = async (blob: Blob, originalName: string) => {
    if (!isAuthenticated) return;
    try {
      const uploadUrl = await generateUploadUrl();
      const result = await fetch(uploadUrl, {
        method: "POST",
        headers: { "Content-Type": blob.type },
        body: blob,
      });
      const { storageId } = await result.json();
      const newExt = targetFormat === 'markdown' ? 'md' : targetFormat;
      const newFilename = `${originalName.split('.')[0]}.${newExt}`;
      await saveFileMetadata({
        storageId,
        filename: newFilename,
        mimeType: blob.type,
        size: blob.size,
        description: `Converted ${inputFormat.toUpperCase()} to ${targetFormat.toUpperCase()}`
      });
    } catch (error) {
      console.error("Cloud sync failed:", error);
    }
  };
  const startConversion = async () => {
    if (!file) return;
    // Revoke old URL if existing to save memory
    if (downloadUrl) {
      URL.revokeObjectURL(downloadUrl);
      setDownloadUrl(null);
    }
    setStep('PROCESSING');
    setProgress(10);
    setStatusText(`Reading ${inputFormat.toUpperCase()}...`);
    try {
      const interval = setInterval(() => {
        setProgress(prev => {
          if (prev < 40) setStatusText("Parsing document content...");
          if (prev >= 40 && prev < 70) setStatusText(`Converting to ${targetFormat.toUpperCase()}...`);
          if (prev >= 70) setStatusText("Finalizing document...");
          return Math.min(prev + 2, 95);
        });
      }, 100);
      const resultBlob = await processConversion(file, targetFormat);
      clearInterval(interval);
      setProgress(100);
      setStatusText("Conversion complete!");
      const url = URL.createObjectURL(resultBlob);
      setDownloadUrl(url);
      void syncToHistory(resultBlob, file.name);
      setTimeout(() => {
        setStep('DONE');
        confetti({
          particleCount: 150,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#4F46E5', '#8B5CF6', '#F472B6']
        });
      }, 600);
    } catch (error) {
      setStep('OPTIONS');
      toast.error('Conversion failed. Please try a different format.');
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
    <Card className="shadow-2xl border-indigo-500/10 overflow-hidden bg-card/60 backdrop-blur-xl">
      <CardContent className="p-0">
        <AnimatePresence mode="wait">
          {step === 'IDLE' && (
            <motion.div key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="p-8">
              <DropZone onFileAccepted={handleFileDrop} />
            </motion.div>
          )}
          {step === 'OPTIONS' && file && (
            <motion.div key="options" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="p-8 space-y-6">
              <div className="flex items-center gap-4 p-5 rounded-2xl bg-muted/40 border border-indigo-500/5">
                <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-600">
                  {FORMAT_ICONS[inputFormat] || <Settings2 className="w-6 h-6" />}
                </div>
                <div className="text-left overflow-hidden">
                  <p className="font-bold truncate text-lg">{file.name}</p>
                  <p className="text-xs text-muted-foreground font-mono uppercase">
                    {inputFormat} • {(file.size / 1024).toFixed(1)} KB
                  </p>
                </div>
              </div>
              <div className="space-y-4 text-left">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Select Output Format</label>
                  {isAuthenticated && <div className="flex items-center gap-1 text-[10px] text-indigo-500 font-bold uppercase"><Cloud className="h-3 w-3" /> Auto-Sync Active</div>}
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {availableTargets.map((format) => (
                    <button
                      key={format}
                      onClick={() => setTargetFormat(format)}
                      className={`flex flex-col items-center gap-2 p-3 rounded-xl border-2 transition-all ${
                        targetFormat === format
                        ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950 text-indigo-600'
                        : 'border-transparent bg-muted/50 hover:bg-muted'
                      }`}
                    >
                      {FORMAT_ICONS[format]}
                      <span className="text-[10px] font-bold uppercase">{format}</span>
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex gap-4 pt-4">
                <Button variant="outline" className="flex-1 h-12 rounded-xl font-bold" onClick={reset}>Cancel</Button>
                <Button className="flex-1 h-12 rounded-xl bg-indigo-600 hover:bg-indigo-700 shadow-lg font-bold" onClick={startConversion}>
                  Convert to {targetFormat.toUpperCase()}
                </Button>
              </div>
            </motion.div>
          )}
          {step === 'PROCESSING' && (
            <motion.div key="processing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-16 text-center space-y-8">
              <div className="relative w-24 h-24 mx-auto">
                <motion.div className="absolute inset-0 rounded-full border-4 border-indigo-500/10" />
                <motion.div className="absolute inset-0 rounded-full border-4 border-indigo-600 border-t-transparent" animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }} />
                <div className="absolute inset-0 flex items-center justify-center">
                   <Zap className="h-8 w-8 text-indigo-600 animate-pulse" />
                </div>
              </div>
              <div className="space-y-4">
                <h3 className="text-xl font-bold">{statusText}</h3>
                <div className="max-w-xs mx-auto">
                  <Progress value={progress} className="h-2 bg-indigo-500/10" />
                  <p className="mt-2 text-[10px] font-bold text-indigo-500 uppercase tracking-widest">{Math.round(progress)}%</p>
                </div>
              </div>
            </motion.div>
          )}
          {step === 'DONE' && (
            <motion.div key="done" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="p-12 text-center space-y-8">
              <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto text-green-500 border border-green-500/20">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-bold">Document Ready</h3>
              <div className="flex flex-col gap-3">
                <Button asChild size="lg" className="h-14 rounded-xl bg-indigo-600 hover:bg-indigo-700 shadow-xl font-bold">
                  <a href={downloadUrl || '#'} download={`${file?.name.split('.')[0]}.${targetFormat === 'markdown' ? 'md' : targetFormat}`}>
                    <Download className="mr-2 h-5 w-5" /> Download {targetFormat.toUpperCase()}
                  </a>
                </Button>
                <Button variant="ghost" onClick={reset} className="h-10 rounded-xl font-bold text-muted-foreground">
                  <RefreshCcw className="mr-2 h-4 w-4" /> New Conversion
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </CardContent>
    </Card>
  );
}