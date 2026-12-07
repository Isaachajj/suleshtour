import { formatBookingReceiptMessage } from './bookingReceiptUtils.js';

const wrapLine = (context, line, maxWidth) => {
  if (!line) return [''];
  const words = line.trim().split(/\s+/);
  const wrapped = [];
  let current = '';

  words.forEach((word) => {
    const next = current ? `${current} ${word}` : word;
    if (current && context.measureText(next).width > maxWidth) {
      wrapped.push(current);
      current = word;
    } else {
      current = next;
    }
  });
  if (current) wrapped.push(current);
  return wrapped;
};

export const createBookingReceiptImage = (receipt, language = 'en') => {
  const width = 1080;
  const margin = 36;
  const cardWidth = width - margin * 2;
  const contentWidth = cardWidth - 96;
  const messageLines = formatBookingReceiptMessage(receipt, language).split('\n');
  const measureCanvas = document.createElement('canvas');
  const measureContext = measureCanvas.getContext('2d');
  measureContext.font = '17px "Courier New", monospace';
  const lines = messageLines.flatMap((line) => wrapLine(measureContext, line, contentWidth));
  const lineHeight = 28;
  const headerHeight = 190;
  const footerSpace = 52;
  const height = margin * 2 + headerHeight + 36 + lines.length * lineHeight + footerSpace;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d');

  context.fillStyle = '#eef2ef';
  context.fillRect(0, 0, width, height);
  context.fillStyle = '#ffffff';
  context.fillRect(margin, margin, cardWidth, height - margin * 2);
  context.fillStyle = '#1b4d3e';
  context.fillRect(margin, margin, cardWidth, headerHeight);
  context.fillStyle = '#f5b91b';
  context.fillRect(margin, margin, cardWidth, 7);

  context.textBaseline = 'top';
  context.fillStyle = '#f5b91b';
  context.font = '700 15px Arial, sans-serif';
  context.fillText('SULESH TOURS & SAFARIS', margin + 48, margin + 35);
  context.fillStyle = '#ffffff';
  context.font = '700 32px Arial, sans-serif';
  context.fillText('BOOKING RECEIPT', margin + 48, margin + 61);
  context.fillStyle = '#f8d785';
  context.font = '600 16px Arial, sans-serif';
  context.fillText('PENDING CONFIRMATION', margin + 48, margin + 111);
  context.fillStyle = 'rgba(255,255,255,0.82)';
  context.font = '15px Arial, sans-serif';
  context.fillText(`REFERENCE  ${receipt.reference}`, margin + 48, margin + 145);
  context.textAlign = 'right';
  context.fillText(`REQUESTED ON  ${receipt.bookingDate}`, margin + cardWidth - 48, margin + 145);
  context.textAlign = 'left';

  let y = margin + headerHeight + 36;
  lines.forEach((line) => {
    const trimmedLine = line.trim();
    if (!trimmedLine) {
      y += 11;
      return;
    }

    if (/^[━─═_]{5,}$/.test(trimmedLine)) {
      context.fillStyle = '#d9e5de';
      context.fillRect(margin + 48, y + 12, contentWidth, 1);
    } else if (/DETAILS|DATEN|DETTAGLI|DÉTAILS|ДЕТАЛИ|KONTAKTDATEN|GUEST/i.test(trimmedLine)) {
      context.fillStyle = '#1b4d3e';
      context.font = '700 17px Arial, sans-serif';
      context.fillText(trimmedLine, margin + 48, y);
    } else if (/PENDING|ANFRAGE|RICHIESTA|DEMANDE|ЗАПРОС/i.test(trimmedLine)) {
      context.fillStyle = '#a15b00';
      context.font = '700 17px Arial, sans-serif';
      context.fillText(trimmedLine, margin + 48, y);
    } else {
      context.fillStyle = '#26352f';
      context.font = '17px "Courier New", monospace';
      context.fillText(line, margin + 48, y);
    }
    y += lineHeight;
  });

  const bytes = Uint8Array.from(atob(canvas.toDataURL('image/png').split(',')[1]), (character) => character.charCodeAt(0));
  return new File([bytes], `booking-receipt-${receipt.reference}.png`, { type: 'image/png' });
};
