import React, { useState, useMemo } from 'react';
import { Authenticated, Unauthenticated, useQuery, useMutation } from "convex/react";
import { api } from "@convex/_generated/api";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { SignInForm } from "@/components/SignInForm";
import { FileText, Download, Trash2, Search, Clock, Calendar, Database, HardDrive, ArrowRight, ArrowLeft, Filter } from "lucide-react";
import { toast } from "sonner";
import { format } from "date-fns";
import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
export function DashboardPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState<string>("all");
  const files = useQuery(api.files.listFiles);
  const deleteFile = useMutation(api.files.deleteFile);
  const filteredFiles = useMemo(() => {
    return files?.filter(f => {
      const matchesSearch = f.filename.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          f.description?.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesType = filterType === "all" || f.filename.toLowerCase().endsWith(filterType);
      return matchesSearch && matchesType;
    });
  }, [files, searchQuery, filterType]);
  const handleDelete = async (id: any) => {
    const promise = deleteFile({ fileId: id });
    toast.promise(promise, {
      loading: 'Deleting...',
      success: 'File removed from history',
      error: 'Failed to delete file'
    });
  };
  const formatSize = (bytes: number) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="py-8 md:py-10 lg:py-12">
        <Unauthenticated>
          <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-8">
            <div className="h-20 w-20 bg-muted rounded-full flex items-center justify-center">
              <Database className="h-10 w-10 text-muted-foreground" />
            </div>
            <div className="max-w-md space-y-2">
              <h2 className="text-3xl font-bold tracking-tight">Conversion History</h2>
              <p className="text-muted-foreground">Sign in to securely store and retrieve your conversion history across devices with All Document Converter.</p>
            </div>
            <div className="w-full max-w-sm bg-card p-8 rounded-2xl border shadow-xl">
              <SignInForm />
            </div>
          </div>
        </Unauthenticated>
        <Authenticated>
          <div className="space-y-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-indigo-600 font-bold uppercase tracking-widest text-[10px]">
                  <Clock className="h-3 w-3" /> Management
                </div>
                <h1 className="text-4xl font-display font-bold">Document History</h1>
                <p className="text-muted-foreground">Your cloud-synced conversion results and history.</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
                <div className="relative flex-1 sm:w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search history..."
                    className="pl-10 h-10 bg-muted/50 border-none rounded-xl text-sm"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <div className="relative">
                  <Filter className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <select
                    className="pl-10 h-10 w-full sm:w-40 bg-muted/50 border-none rounded-xl text-xs font-bold uppercase appearance-none pr-8"
                    value={filterType}
                    onChange={(e) => setFilterType(e.target.value)}
                  >
                    <option value="all">All Types</option>
                    <option value="pdf">PDF</option>
                    <option value="docx">DOCX</option>
                    <option value="xlsx">XLSX</option>
                    <option value="md">Markdown</option>
                    <option value="txt">Text</option>
                  </select>
                </div>
              </div>
            </div>
            {files === undefined ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {[1, 2, 3].map((i) => (
                  <Skeleton key={i} className="h-64 w-full rounded-2xl" />
                ))}
              </div>
            ) : filteredFiles && filteredFiles.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredFiles.map((file) => (
                  <Card key={file._id} className="group flex flex-col border-indigo-500/5 hover:border-indigo-500/20 shadow-soft hover:shadow-xl transition-all duration-300 rounded-2xl overflow-hidden bg-card/50 backdrop-blur-sm">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between gap-2">
                        <div className="space-y-1.5 overflow-hidden">
                          <CardTitle className="text-lg truncate font-bold">{file.filename}</CardTitle>
                          <div className="flex items-center gap-2">
                            <Badge variant="outline" className="font-mono text-[9px] uppercase border-indigo-500/20 text-indigo-600 bg-indigo-500/5">
                              {file.filename.split('.').pop()}
                            </Badge>
                            <span className="text-[10px] text-muted-foreground font-mono">{formatSize(file.size)}</span>
                          </div>
                        </div>
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500/5 text-indigo-600 group-hover:scale-110 transition-transform">
                          <FileText className="h-5 w-5" />
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="flex-1 pb-4">
                       <div className="text-xs text-muted-foreground bg-muted/30 p-3 rounded-xl border border-indigo-500/5">
                         <div className="flex items-center gap-2 mb-2">
                            <ArrowRight className="h-3 w-3 text-indigo-500" />
                            <span className="font-bold uppercase tracking-tight text-[10px]">{file.description}</span>
                         </div>
                         <div className="flex items-center gap-1.5 opacity-60">
                           <Calendar className="h-3 w-3" />
                           {format(file.uploadedAt, "MMM d, yyyy • h:mm a")}
                         </div>
                       </div>
                    </CardContent>
                    <CardFooter className="pt-0 flex gap-2 p-4 bg-muted/10">
                      <Button asChild className="flex-1 bg-indigo-600 hover:bg-indigo-700 rounded-xl font-bold shadow-lg">
                        <a href={file.url || "#"} download={file.filename}>
                          <Download className="mr-2 h-4 w-4" /> Download
                        </a>
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="rounded-xl hover:bg-destructive/10 hover:text-destructive text-muted-foreground"
                        onClick={() => handleDelete(file._id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-32 text-center space-y-6 bg-muted/20 rounded-3xl border-2 border-dashed border-indigo-500/10">
                <div className="h-20 w-20 bg-indigo-500/5 rounded-full flex items-center justify-center text-indigo-600/50">
                  <HardDrive className="h-10 w-10" />
                </div>
                <div className="max-w-xs space-y-2">
                  <h3 className="text-xl font-bold">No history found</h3>
                  <p className="text-sm text-muted-foreground">Any files you convert while signed in will appear in this private vault.</p>
                </div>
                <Button asChild variant="outline" className="rounded-full px-8 font-bold border-indigo-600/20 text-indigo-600">
                  <Link to="/">Convert Now <ArrowLeft className="ml-2 h-4 w-4 rotate-180" /></Link>
                </Button>
              </div>
            )}
          </div>
        </Authenticated>
      </div>
    </div>
  );
}