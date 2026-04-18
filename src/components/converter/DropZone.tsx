import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { UploadCloud, FileText, AlertCircle, FileSpreadsheet, FileType } from 'lucide-react';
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
      'application/json': ['.json'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
      'application/vnd.openxmlformats-officedocument.presentationml.presentation': ['.pptx'],
      'application/pdf': ['.pdf'],
      'text/csv': ['.csv'],
      'application/vnd.oasis.opendocument.text': ['.odt']
    }
  });
  return (
    <div
      {...getRootProps()}
      className={cn(
        "relative group cursor-pointer rounded-2xl border-2 border-dashed transition-all duration-300 min-h-[320px] flex flex-col items-center justify-center p-12 text-center",
        isDragActive ? "border-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/20 scale-[0.99]" : "border-muted-foreground/20 hover:border-indigo-400 hover:bg-muted/50",
        isDragReject && "border-destructive bg-destructive/5"
      )}
    >
      <input {...getInputProps()} />
      <div className="relative mb-6">
        <div className="absolute inset-0 bg-indigo-500/20 blur-3xl rounded-full scale-150 animate-pulse opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className={cn(
          "relative w-20 h-20 rounded-2xl flex items-center justify-center transition-transform duration-500",
          isDragActive ? "scale-110 rotate-12" : "group-hover:-translate-y-2"
        )}>
          {isDragReject ? (
            <AlertCircle className="w-12 h-12 text-destructive" />
          ) : (
            <div className="flex -space-x-4 opacity-80 group-hover:opacity-100 transition-opacity">
               <FileText className="w-10 h-10 text-indigo-400 -rotate-12" />
               <UploadCloud className="w-12 h-12 text-indigo-600 relative z-10 scale-110" />
               <FileSpreadsheet className="w-10 h-10 text-indigo-400 rotate-12" />
            </div>
          )}
        </div>
      </div>
      <div className="space-y-2 max-w-sm">
        <h3 className="text-xl font-bold tracking-tight">
          {isDragActive ? "Release to Morph" : "Upload Professional Documents"}
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed px-4">
          Drag & drop any <span className="text-indigo-500 font-bold">Office</span>, <span className="text-indigo-500 font-bold">PDF</span>, or <span className="text-indigo-500 font-bold">Text</span> file.
          <span className="block mt-2 font-mono text-[10px] uppercase tracking-widest text-indigo-500/50">
            DOCX • XLSX • PPTX • PDF • CSV • MD
          </span>
        </p>
      </div>
      {isDragReject && (
        <p className="mt-4 text-xs font-bold text-destructive uppercase tracking-widest">
          Unsupported file type
        </p>
      )}
      {/* Decorative Accents */}
      <div className="absolute top-6 left-6 w-2 h-2 rounded-full bg-indigo-500/20 group-hover:bg-indigo-500/40 transition-colors" />
      <div className="absolute bottom-6 right-6 w-2 h-2 rounded-full bg-indigo-500/20 group-hover:bg-indigo-500/40 transition-colors" />
    </div>
  );
}