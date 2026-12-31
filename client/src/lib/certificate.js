import { jsPDF } from 'jspdf';
import QRCode from 'qrcode';

export async function downloadPublicationCertificate(paper) {
  const verifyUrl = `${window.location.origin}/verify/${paper.paperId}`;
  const qrDataUrl = await QRCode.toDataURL(verifyUrl, {
    width: 240,
    margin: 1,
    color: { dark: '#0F172A', light: '#FFFFFF' },
  });

  const doc = new jsPDF({
    orientation: 'landscape',
    unit: 'mm',
    format: 'a4',
  });

  const w = doc.internal.pageSize.getWidth();
  const h = doc.internal.pageSize.getHeight();

  doc.setFillColor(250, 249, 246);
  doc.rect(0, 0, w, h, 'F');

  doc.setDrawColor(15, 23, 42);
  doc.setLineWidth(2.4);
  doc.rect(10, 10, w - 20, h - 20);

  doc.setDrawColor(180, 83, 9);
  doc.setLineWidth(0.9);
  doc.rect(14, 14, w - 28, h - 28);

  doc.setFillColor(15, 23, 42);
  doc.rect(14, 14, w - 28, 22, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('times', 'bold');
  doc.setFontSize(17);
  doc.text('NEXORESHA INTERNATIONAL JOURNAL OF MULTIDISCIPLINARY RESEARCH', w / 2, 24.5, { align: 'center' });

  doc.setTextColor(251, 191, 36);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.text('PEER-REVIEWED  |  OPEN ACCESS  |  ISSN: 2583-9412  |  WWW.NIJMR.ORG', w / 2, 31.5, { align: 'center' });

  doc.setTextColor(180, 83, 9);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text(
    paper.status === 'Published' ? 'CERTIFICATE OF PUBLICATION' : 'CERTIFICATE OF ACCEPTANCE',
    w / 2,
    52,
    { align: 'center' }
  );

  doc.setDrawColor(180, 83, 9);
  doc.setLineWidth(0.6);
  doc.line(w / 2 - 42, 55.5, w / 2 + 42, 55.5);

  doc.setTextColor(51, 65, 85);
  doc.setFont('times', 'italic');
  doc.setFontSize(13);
  doc.text('This is to proudly certify that the research paper entitled', w / 2, 68, { align: 'center' });

  doc.setTextColor(15, 23, 42);
  doc.setFont('times', 'bold');
  doc.setFontSize(18);
  const titleLines = doc.splitTextToSize(`"${paper.title}"`, w - 64);
  doc.text(titleLines, w / 2, 80, { align: 'center' });

  const afterTitleY = 80 + titleLines.length * 8 + 8;

  doc.setTextColor(51, 65, 85);
  doc.setFont('times', 'italic');
  doc.setFontSize(13);
  doc.text('authored by', w / 2, afterTitleY, { align: 'center' });

  const authorNames = (paper.authors || []).map((a) => a.name).join(', ');
  doc.setTextColor(180, 83, 9);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(15);
  const authorLines = doc.splitTextToSize(authorNames, w - 70);
  doc.text(authorLines, w / 2, afterTitleY + 10, { align: 'center' });

  const detailsY = afterTitleY + authorLines.length * 7 + 12;
  const issueText = paper.volume && paper.issue
    ? `Volume ${paper.volume}, Issue ${paper.issue}`
    : 'Forthcoming Issue';
  const issuedDate = new Date(paper.updatedAt || paper.createdAt || Date.now()).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  doc.setTextColor(51, 65, 85);
  doc.setFont('times', 'normal');
  doc.setFontSize(12);
  doc.text(
    `has been rigorously peer-reviewed and ${paper.status.toLowerCase()} in ${issueText} (${paper.category}).`,
    w / 2,
    detailsY,
    { align: 'center' }
  );

  doc.setFillColor(241, 245, 249);
  doc.setDrawColor(203, 213, 225);
  doc.roundedRect(28, h - 54, 108, 28, 2, 2, 'FD');

  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.text(`Paper ID: ${paper.paperId}`, 34, h - 45);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(71, 85, 105);
  doc.text(`Issue: ${issueText}`, 34, h - 38.5);
  doc.text(`Date Issued: ${issuedDate}`, 34, h - 32);

  doc.setDrawColor(15, 23, 42);
  doc.setLineWidth(0.5);
  doc.line(w - 134, h - 36, w - 76, h - 36);
  doc.setTextColor(15, 23, 42);
  doc.setFont('times', 'bold');
  doc.setFontSize(11);
  doc.text('Dr. Rajeshwar Sharma', w - 105, h - 30.5, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(71, 85, 105);
  doc.text('Editor-in-Chief, NIJMR', w - 105, h - 25.5, { align: 'center' });

  doc.addImage(qrDataUrl, 'PNG', w - 58, h - 57, 30, 30);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(71, 85, 105);
  doc.text('Scan to Verify', w - 43, h - 23.5, { align: 'center' });

  doc.save(`${paper.paperId}-NIJMR-Certificate.pdf`);
}
