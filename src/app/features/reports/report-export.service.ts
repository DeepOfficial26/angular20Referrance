import { Injectable, inject } from '@angular/core';
import jsPDF from 'jspdf';
import ExcelJS from 'exceljs';

export interface ReportRow {
  [key: string]: string | number;
}

@Injectable({ providedIn: 'root' })
export class ReportExportService {
  exportPdf(title: string, columns: string[], rows: ReportRow[]): void {
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text(title, 14, 20);
    doc.setFontSize(10);
    let y = 30;
    rows.slice(0, 30).forEach((row) => {
      const line = columns.map((c) => String(row[c] ?? '')).join(' | ');
      doc.text(line.substring(0, 90), 14, y);
      y += 7;
    });
    doc.save(`${title.toLowerCase().replace(/\s+/g, '-')}.pdf`);
  }

  async exportExcel(title: string, columns: string[], rows: ReportRow[]): Promise<void> {
    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet(title);
    sheet.addRow(columns);
    rows.forEach((row) => sheet.addRow(columns.map((c) => row[c])));
    const buffer = await workbook.xlsx.writeBuffer();
    this.downloadBlob(
      new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }),
      `${title}.xlsx`,
    );
  }

  exportCsv(title: string, columns: string[], rows: ReportRow[]): void {
    const header = columns.join(',');
    const body = rows.map((row) => columns.map((c) => `"${row[c] ?? ''}"`).join(',')).join('\n');
    this.downloadBlob(new Blob([`${header}\n${body}`], { type: 'text/csv' }), `${title}.csv`);
  }

  private downloadBlob(blob: Blob, filename: string): void {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }
}
