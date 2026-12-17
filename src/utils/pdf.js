import { PAGE_HEIGHT, PAGE_WIDTH } from '../config.js';

/** Waits until every <img> inside the element is fully loaded and decoded. */
async function waitForImages(root) {
  const images = Array.from(root.querySelectorAll('img'));
  await Promise.all(
    images.map(async (img) => {
      try {
        if (img.decode) {
          await img.decode();
        } else if (!img.complete) {
          await new Promise((resolve) => {
            img.onload = resolve;
            img.onerror = resolve;
          });
        }
      } catch {
        // If decoding fails we still try to render the rest of the page.
      }
    })
  );
}

const isIOSWebKit = () => {
  const ua = navigator.userAgent;
  const isIOS =
    /iP(hone|ad|od)/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isDesktopSafari = /Safari/.test(ua) && !/Chrome|Chromium|Android/.test(ua);
  return isIOS || isDesktopSafari;
};

async function createCoverPdfBlob(element) {
  if (!element) throw new Error('Cover page is not ready yet.');

  // Load the heavy libraries only when the student actually downloads.
  const [{ toPng }, { jsPDF }] = await Promise.all([
    import('html-to-image'),
    import('jspdf'),
  ]);

  // Fonts and the logo must be ready before taking the picture.
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }
  await waitForImages(element);

  const webkit = isIOSWebKit();

  const options = {
    pixelRatio: webkit ? 2 : 3, // 2x keeps iPhone memory safe and is still sharp
    cacheBust: false, // the logo is embedded, no network request needed
    backgroundColor: '#ffffff',
    width: PAGE_WIDTH,
    height: PAGE_HEIGHT,
    // The export copy lives off-screen; pull it to the origin in the clone.
    style: { left: '0px', top: '0px' },
  };

  // WebKit (every browser on iPhone) often skips images on the first renders.
  // Throwaway renders let it load them; the last one is the real picture.
  if (webkit) {
    await toPng(element, options);
    await toPng(element, options);
    await new Promise((resolve) => setTimeout(resolve, 150));
  }

  const dataUrl = await toPng(element, options);

  const pdf = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });
  pdf.addImage(dataUrl, 'PNG', 0, 0, 210, 297, undefined, 'FAST');
  return pdf.output('blob');
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * Renders the full-size A4 cover element to a sharp, single-page A4 PDF
 * entirely in the browser and triggers the download.
 */
export async function downloadCoverPdf(element, filename) {
  const blob = await createCoverPdfBlob(element);
  downloadBlob(blob, filename);
}

/**
 * Shares the PDF through the device's native share sheet.
 * Returns "downloaded" when file sharing is unavailable.
 */
export async function shareCoverPdf(element, filename) {
  const blob = await createCoverPdfBlob(element);

  if (typeof navigator.share !== 'function') {
    downloadBlob(blob, filename);
    return 'downloaded';
  }

  let file;
  try {
    file = new File([blob], filename, { type: 'application/pdf' });
  } catch {
    downloadBlob(blob, filename);
    return 'downloaded';
  }

  const shareData = {
    files: [file],
    title: 'Assignment Cover Page',
    text: 'Assignment cover page PDF',
  };

  let canShareFiles = true;
  try {
    canShareFiles =
      typeof navigator.canShare !== 'function' || navigator.canShare(shareData);
  } catch {
    canShareFiles = false;
  }

  if (!canShareFiles) {
    downloadBlob(blob, filename);
    return 'downloaded';
  }

  try {
    await navigator.share(shareData);
    return 'shared';
  } catch (error) {
    if (error?.name === 'AbortError') return 'cancelled';
    throw error;
  }
}