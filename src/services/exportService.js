import { exportToPdf } from '../utils/pdfExport';
import { exportToWord } from '../utils/wordExport';

export const exportService = {
  toPDF: (note) => exportToPdf(note),
  toWord: (note) => exportToWord(note),
  toTXT: (note) => {
    const element = document.createElement("a");
    const file = new Blob([`${note.title}\n\n${note.content}`], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `${(note.title || 'note').toLowerCase().replace(/\s+/g, '_')}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  }
};