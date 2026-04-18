import { marked } from 'marked';
import TurndownService from 'turndown';
import mammoth from 'mammoth';
import { Document, Packer, Paragraph, TextRun } from 'docx';
import * as XLSX from 'xlsx';
import { jsPDF } from 'jspdf';
import pptxgen from 'pptxgenjs';
export type ConversionFormat = 'markdown' | 'html' | 'txt' | 'pdf' | 'docx' | 'xlsx' | 'csv' | 'pptx';
/**
 * Enhanced document conversion engine handling text and binary formats locally.
 */
export async function processConversion(file: File, target: ConversionFormat): Promise<Blob> {
  const fileName = file.name.toLowerCase();
  const extension = fileName.split('.').pop();
  // Helper to extract text from various formats
  async function getPlainText(): Promise<string> {
    if (extension === 'docx') {
      const arrayBuffer = await file.arrayBuffer();
      const result = await mammoth.extractRawText({ arrayBuffer });
      return result.value;
    }
    if (extension === 'xlsx' || extension === 'csv') {
      const arrayBuffer = await file.arrayBuffer();
      const workbook = XLSX.read(arrayBuffer, { type: 'array' });
      const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
      return XLSX.utils.sheet_to_csv(firstSheet);
    }
    return await file.text();
  }
  // Conversion Logic Switch
  switch (target) {
    case 'html': {
      if (extension === 'docx') {
        const arrayBuffer = await file.arrayBuffer();
        const result = await mammoth.convertToHtml({ arrayBuffer });
        return new Blob([result.value], { type: 'text/html' });
      }
      const text = await getPlainText();
      const html = extension === 'md' ? await marked.parse(text) : `<pre>${text}</pre>`;
      return new Blob([html], { type: 'text/html' });
    }
    case 'docx': {
      const text = await getPlainText();
      const doc = new Document({
        sections: [{
          properties: {},
          children: text.split('\n').map(line => new Paragraph({
            children: [new TextRun(line)],
          })),
        }],
      });
      const buffer = await Packer.toBlob(doc);
      return buffer;
    }
    case 'pdf': {
      const text = await getPlainText();
      const doc = new jsPDF({
        orientation: 'p',
        unit: 'mm',
        format: 'a4',
      });
      const margin = 15;
      const pageWidth = doc.internal.pageSize.getWidth();
      const pageHeight = doc.internal.pageSize.getHeight();
      const maxWidth = pageWidth - margin * 2;
      const lines = doc.splitTextToSize(text, maxWidth);
      let cursorY = margin;
      const lineHeight = 7;
      lines.forEach((line: string) => {
        if (cursorY + lineHeight > pageHeight - margin) {
          doc.addPage();
          cursorY = margin;
        }
        doc.text(line, margin, cursorY);
        cursorY += lineHeight;
      });
      return doc.output('blob');
    }
    case 'xlsx': {
      const text = await getPlainText();
      const rows = text.split('\n').map(row => row.split(','));
      const worksheet = XLSX.utils.aoa_to_sheet(rows);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");
      const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
      return new Blob([excelBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
    }
    case 'csv': {
      const text = await getPlainText();
      return new Blob([text], { type: 'text/csv' });
    }
    case 'pptx': {
      const text = await getPlainText();
      const pres = new pptxgen();
      const lines = text.split('\n').filter(l => l.trim());
      // Create slides for every 10 lines
      for (let i = 0; i < lines.length; i += 10) {
        const slide = pres.addSlide();
        slide.addText(lines.slice(i, i + 10).join('\n'), { x: 1, y: 1, w: 8, h: 4, fontSize: 18 });
      }
      const buffer = await pres.write({ outputType: 'blob' }) as Blob;
      return buffer;
    }
    case 'markdown': {
      if (extension === 'html') {
        const turndownService = new TurndownService();
        const html = await file.text();
        return new Blob([turndownService.turndown(html)], { type: 'text/markdown' });
      }
      const text = await getPlainText();
      return new Blob([text], { type: 'text/markdown' });
    }
    case 'txt':
    default: {
      const text = await getPlainText();
      return new Blob([text], { type: 'text/plain' });
    }
  }
}