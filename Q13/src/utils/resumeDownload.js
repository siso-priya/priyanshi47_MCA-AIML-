import { portfolioData } from '../data/portfolioData';

/**
 * Wraps a long string into lines of at most `maxChars` characters.
 */
function wrapText(text, maxChars = 84) {
  const words = text.split(' ');
  const lines = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length > maxChars) {
      if (current) lines.push(current);
      current = word;
    } else {
      current = candidate;
    }
  }
  if (current) lines.push(current);
  return lines;
}

/**
 * Escapes special PDF literal string characters.
 */
function escapePdfText(str) {
  return str
    .replace(/[^\x20-\x7E]/g, '-')
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

/**
 * Builds a clean single-page A4 PDF containing Priyanshi Sisodia's resume
 * and triggers an immediate file download in the browser.
 */
export function downloadResumePdf() {
  const { personal, experience, skills, certifications, education } = portfolioData;

  const commands = [];
  let y = 790;
  const left = 48;

  const addLine = (text, { font = 'F1', size = 10, gap = 14, indent = 0 } = {}) => {
    if (y < 42) return;
    const safe = escapePdfText(text);
    commands.push(`BT /${font} ${size} Tf ${left + indent} ${y} Td (${safe}) Tj ET`);
    y -= gap;
  };

  const addSectionHeader = (title) => {
    y -= 6;
    addLine(title, { font: 'F2', size: 11, gap: 6 });
    commands.push(`0.15 0.35 0.65 RG 0.8 w ${left} ${y + 2} m 547 ${y + 2} l S`);
    y -= 12;
  };

  // Header
  addLine(personal.name.toUpperCase(), { font: 'F2', size: 17, gap: 18 });
  addLine(personal.location.toUpperCase(), { font: 'F1', size: 9.5, gap: 13 });
  addLine(`${personal.email}  |  ${personal.phone}`, { font: 'F1', size: 9.5, gap: 13 });
  addLine(`LinkedIn: ${personal.linkedinDisplay}`, { font: 'F1', size: 9.5, gap: 14 });

  // Summary
  addSectionHeader('SUMMARY');
  for (const line of wrapText(personal.summary, 88)) {
    addLine(line, { font: 'F1', size: 9.5, gap: 12.5 });
  }

  // Experience
  addSectionHeader('PROJECTS / EXPERIENCE');
  for (const exp of experience) {
    addLine(`${exp.role.toUpperCase()} at ${exp.company}`, { font: 'F2', size: 10, gap: 13 });
    for (const bullet of exp.highlights) {
      const wrapped = wrapText(`- ${bullet}`, 84);
      wrapped.forEach((line, idx) => {
        addLine(line, { font: 'F1', size: 9.5, gap: 12, indent: idx === 0 ? 10 : 18 });
      });
    }
  }

  // Skills
  addSectionHeader('SKILLS');
  addLine('Technical Skills:', { font: 'F2', size: 9.5, gap: 12 });
  for (const group of skills.technical) {
    const lineText = `- ${group.category}: ${group.items.join(', ')}`;
    for (const line of wrapText(lineText, 82)) {
      addLine(line, { font: 'F1', size: 9.2, gap: 11.5, indent: 10 });
    }
  }
  y -= 2;
  addLine('Professional Skills:', { font: 'F2', size: 9.5, gap: 12 });
  const profLine = `- ${skills.professional.map((p) => p.name).join(', ')}`;
  for (const line of wrapText(profLine, 82)) {
    addLine(line, { font: 'F1', size: 9.2, gap: 11.5, indent: 10 });
  }

  // Extra / Co-curricular
  addSectionHeader('EXTRA / CO-CURRICULAR ACTIVITIES');
  for (const cert of certifications) {
    const lineText = `- ${cert.title} (${cert.issuer})`;
    for (const line of wrapText(lineText, 84)) {
      addLine(line, { font: 'F1', size: 9.2, gap: 11.5, indent: 8 });
    }
  }

  // Education
  addSectionHeader('EDUCATION');
  for (const edu of education) {
    const lineText = `${edu.degree} | ${edu.institution} (${edu.score}) - ${edu.period}`;
    for (const line of wrapText(lineText, 86)) {
      addLine(line, { font: 'F1', size: 9.3, gap: 12 });
    }
  }

  // Declaration
  addSectionHeader('DECLARATION');
  for (const line of wrapText(personal.declaration, 88)) {
    addLine(line, { font: 'F1', size: 9.2, gap: 12 });
  }

  const streamContent = commands.join('\n');
  const encoder = new TextEncoder();
  const streamBytes = encoder.encode(streamContent).length;

  const objects = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n',
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
    `6 0 obj\n<< /Length ${streamBytes} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
  ];

  let pdf = '%PDF-1.4\n';
  const offsets = [0];

  for (const obj of objects) {
    offsets.push(encoder.encode(pdf).length);
    pdf += obj;
  }

  const xrefOffset = encoder.encode(pdf).length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  const blob = new Blob([pdf], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Priyanshi_Sisodia_Resume.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
