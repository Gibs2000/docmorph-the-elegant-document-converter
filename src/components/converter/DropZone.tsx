import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { UploadCloud, FileText, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
interface DropZoneProps {
  onFileAccepted: (file: File) => void;
}
export function DropZone({ onFileAccepted }: DropZoneProps) {
  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      onFileAccepted(acceptedFiles[0]);
    }
  }, [onFileAccepted]);
  const { getRootProps, getInputProps, isDragActive, isDragReject } = useDropzone({
    onDrop,
    multiple: false,
    accept: {
      'text/plain': ['.txt'],
      'text/markdown': ['.md'],
      'text/html': ['.html'],
      'application/json': ['.json']
    }
  });
  return (
    <div
      {...getRootProps()}
      className={cn(
        "relative group cursor-pointer rounded-2xl border-2 border-dashed transition-all duration-300 min-h-[300px] flex flex-col items-center justify-center p-12 text-center",
        isDragActive ? "border-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/20 scale-[0.98]" : "border-muted-foreground/20 hover:border-indigo-400 hover:bg-muted/50",
        isDragReject && "border-destructive bg-destructive/5"
      )}
    >
      <input {...getInputProps()} />
      <div className="relative mb-6">
        <div className="absolute inset-0 bg-indigo-500/20 blur-2xl rounded-full scale-150 animate-pulse opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className={cn(
          "relative w-20 h-20 rounded-2xl flex items-center justify-center transition-transform duration-500",
          isDragActive ? "scale-110 rotate-12" : "group-hover:-translate-y-2 group-hover:rotate-3"
        )}>
          {isDragReject ? (
            <AlertCircle className="w-12 h-12 text-destructive" />
          ) : (
            <UploadCloud className="w-12 h-12 text-indigo-600" />
          )}
        </div>
      </div>
      <div className="space-y-2 max-w-sm">
        <h3 className="text-xl font-bold tracking-tight">
          {isDragActive ? "Drop to magic happen!" : "Upload your document"}
        </h3>
        <p className="text-muted-foreground">
          Drag and drop your file here, or click to browse. 
          <span className="block mt-1 font-medium text-xs text-indigo-500/70">
            Supports MD, HTML, TXT, JSON
          </span>
        </p>
      </div>
      {isDragReject && (
        <p className="mt-4 text-sm font-medium text-destructive flex items-center gap-2">
          <AlertCircle className="w-4 h-4" /> Unsupported file type
        </p>
      )}
      {/* Aesthetic Corners */}
      <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-indigo-500/20 group-hover:border-indigo-500/50 transition-colors" />
      <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-indigo-500/20 group-hover:border-indigo-500/50 transition-colors" />
      <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-indigo-500/20 group-hover:border-indigo-500/50 transition-colors" />
      <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-indigo-500/20 group-hover:border-indigo-500/50 transition-colors" />
    </div>
  );
}