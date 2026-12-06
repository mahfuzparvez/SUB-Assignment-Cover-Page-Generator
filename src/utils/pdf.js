import { toPng } from 'html-to-image';
import { jsPDF } from 'jspdf';
import { PAGE_HEIGHT, PAGE_WIDTH } from '../config.js';

/**
 * Renders the full-size A4 cover element to a sharp, single-page A4 PDF
 * entirely in the browser and triggers the download.
 */
export async function downloadCoverPdf(element, filename) {
  if (!element) throw new Error('Cover page is not ready yet.');

  // Make sure web fonts are loaded so the PDF matches the preview.
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }

  const dataUrl = await toPng(element, {
    pixelRatio: 3, // crisp text
    cacheBust: true,
    backgroundColor: '#ffffff',
    width: PAGE_WIDTH,
    height: PAGE_HEIGHT,
    // The export copy lives off-screen; pull it to the origin in the clone.
    style: { left: '0px', top: '0px' },
  });

  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });
  pdf.addImage(dataUrl, 'PNG', 0, 0, 210, 297, undefined, 'FAST');
  pdf.save(filename);
}