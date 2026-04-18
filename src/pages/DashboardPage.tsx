import React, { useState } from 'react';
import { Authenticated, Unauthenticated, useQuery, useMutation } from "convex/react";
import { api } from "@convex/_generated/api";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { SignInForm } from "@/components/SignInForm";
import { FileText, Download, Trash2, Search, Clock, Calendar, Database, HardDrive, ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import { format } from "date-fns";
import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
export function DashboardPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const files = useQuery(api.files.listFiles);
  const deleteFile = useMutation(api.files.deleteFile);
  const filteredFiles = files?.filter(f => 
    f.filename.toLowerCase().includes(searchQuery.toLowerCase()) ||
    f.description?.toLowerCase().includes(searchQuery.toLowerCase())
  );
  const handleDelete = async (id: any) => {
    try {
      await deleteFile({ fileId: id });
      toast.success("File removed from history");
    } catch (e) {
      toast.error("Failed to delete file");
    }
  };
  const formatSize = (bytes: number) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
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
              <h2 className="text-3xl font-bold tracking-tight">Access Your History</h2>
              <p className="text-muted-foreground">Sign in to sync and manage all your past conversions in one place.</p>
            </div>
            <div className="w-full max-w-sm bg-card p-8 rounded-2xl border shadow-xl">
              <SignInForm />
            </div>
          </div>
        </Unauthenticated>
        <Authenticated>
          <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-indigo-600 font-bold uppercase tracking-widest text-xs">
                  <Clock className="h-3 w-3" /> Dashboard
                </div>
                <h1 className="text-4xl font-display font-bold">Conversion History</h1>
                <p className="text-muted-foreground">Manage and retrieve your document transformation records.</p>
              </div>
              <div className="relative w-full md:w-80">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Search your documents..." 
                  className="pl-10 h-11 bg-muted/50 border-none rounded-xl"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
            {files === undefined ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <Card key={i} className="border-none shadow-sm">
                    <CardHeader className="space-y-2">
                      <Skeleton className="h-6 w-3/4" />
                      <Skeleton className="h-4 w-1/2" />
                    </CardHeader>
                    <CardContent>
                      <Skeleton className="h-24 w-full rounded-xl" />
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : filteredFiles && filteredFiles.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredFiles.map((file) => (
                  <Card key={file._id} className="group overflow-hidden border-indigo-500/5 hover:border-indigo-500/20 shadow-soft hover:shadow-xl transition-all duration-300 rounded-2xl">
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between gap-2">
                        <div className="space-y-1 overflow-hidden">
                          <CardTitle className="text-lg truncate group-hover:text-indigo-600 transition-colors">{file.filename}</CardTitle>
                          <CardDescription className="flex items-center gap-1.5 font-mono text-[10px] uppercase">
                            <HardDrive className="h-3 w-3" /> {formatSize(file.size)}
                          </CardDescription>
                        </div>
                        <Badge variant="secondary" className="bg-indigo-500/10 text-indigo-600 border-none text-[10px] uppercase">
                          {file.filename.split('.').pop()}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="pb-4">
                      <div className="rounded-xl bg-muted/50 p-4 space-y-3">
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <Calendar className="h-3.5 w-3.5" />
                          {format(file.uploadedAt, "MMM d, yyyy • h:mm a")}
                        </div>
                        <p className="text-sm line-clamp-2 min-h-[2.5rem] italic text-muted-foreground/80">
                          {file.description || "System conversion result."}
                        </p>
                      </div>
                    </CardContent>
                    <CardFooter className="pt-0 flex gap-2">
                      <Button asChild variant="default" className="flex-1 bg-indigo-600 hover:bg-indigo-700 rounded-xl">
                        <a href={file.url || "#"} download={file.filename}>
                          <Download className="mr-2 h-4 w-4" /> Download
                        </a>
                      </Button>
                      <Button 
                        variant="outline" 
                        size="icon" 
                        className="rounded-xl hover:bg-destructive/10 hover:text-destructive hover:border-destructive/20"
                        onClick={() => handleDelete(file._id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-24 text-center space-y-6 bg-muted/20 rounded-3xl border-2 border-dashed border-indigo-500/10">
                <div className="h-16 w-16 bg-muted rounded-full flex items-center justify-center">
                  <FileText className="h-8 w-8 text-muted-foreground" />
                </div>
                <div className="max-w-xs space-y-1">
                  <h3 className="text-xl font-bold">No history yet</h3>
                  <p className="text-sm text-muted-foreground">Start converting documents and they'll appear here automatically.</p>
                </div>
                <Button asChild variant="outline" className="rounded-full px-8">
                  <Link to="/">Go to Converter <ArrowLeft className="ml-2 h-4 w-4 rotate-180" /></Link>
                </Button>
              </div>
            )}
          </div>
        </Authenticated>
      </div>
    </div>
  );
}