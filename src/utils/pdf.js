import html2canvas from 'html2canvas';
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

  const canvas = await html2canvas(element, {
    scale: 3, // ~288 dpi — crisp text
    useCORS: true,
    backgroundColor: '#ffffff',
    logging: false,
    width: PAGE_WIDTH,
    height: PAGE_HEIGHT,
    windowWidth: PAGE_WIDTH,
    windowHeight: PAGE_HEIGHT,
    // The export copy lives off-screen; pull it to the origin inside the clone.
    onclone: (_doc, clonedElement) => {
      clonedElement.style.left = '0px';
      clonedElement.style.top = '0px';
    },
  });

  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });
  pdf.addImage(canvas.toDataURL('image/png'), 'PNG', 0, 0, 210, 297, undefined, 'FAST');
  pdf.save(filename);
}
