import { exportToPdf } from '../utils/pdfExport';
import { exportToWord } from '../utils/wordExport';

export const exportService = {
  toPDF: (note) => {
    if (!note) return;
    exportToPdf(note);
  },
  toWord: (note) => {
    if (!note) return;
    exportToWord(note);
  },
  toTXT: (note) => {
    if (!note) return;
    const title = note.title || 'Untitled Note';
    const content = note.content || '';
    const element = document.createElement("a");
    const file = new Blob([`${title}\n\n${content}`], { type: 'text/plain;charset=utf-8' });
    element.href = URL.createObjectURL(file);
    element.download = `${title.toLowerCase().replace(/\s+/g, '_')}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    URL.revokeObjectURL(element.href);
  }
};
