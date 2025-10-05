import React from 'react';
import { ToolCategory } from './types';

const TOOL_CATEGORIES: ToolCategory[] = [
  {
    title: 'Organize & Manage',
    tools: [
      {
        id: 'merge-pdf',
        title: 'Merge PDF',
        description: 'Combine PDFs in the order you want with the easiest PDF merger available.',
        color: 'text-red-500',
        icon: (
          <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M20 12H34V16H20V12Z" fill="currentColor" fillOpacity="0.4"/>
            <path d="M20 48H34V52H20V48Z" fill="currentColor" fillOpacity="0.4"/>
            <path d="M41 24L49 30L41 36" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M16 8H36V20H16V8Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M16 44H36V56H16V44Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M44 22H54V42H44V22Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        ),
      },
      {
        id: 'split-pdf',
        title: 'Split PDF',
        description: 'Separate one page or a whole set for easy conversion into independent PDF files.',
        color: 'text-orange-500',
        icon: (
          <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M23 32L15 26L23 20" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M40 22H50V42H40V22Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M40 12H50V16H40V12Z" fill="currentColor" fillOpacity="0.4"/>
            <path d="M40 48H50V52H40V48Z" fill="currentColor" fillOpacity="0.4"/>
            <path d="M10 22H30V42H10V22Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M40 44H50V56H40V44Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        ),
      },
      {
        id: 'remove-pages',
        title: 'Remove Pages',
        description: 'Delete one or multiple pages from your PDF and get a new file with the remaining pages.',
        color: 'text-amber-500',
        icon: (
          <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M24 10H40V14H24V10Z" fill="currentColor" fillOpacity="0.4"/>
            <path d="M16 8H48V56H16V8Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M26 38L38 26" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
            <path d="M26 26L38 38" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
          </svg>
        ),
      },
      {
        id: 'extract-pages',
        title: 'Extract Pages',
        description: 'Extract specific pages from your PDF to create a new, separate PDF document.',
        color: 'text-yellow-500',
        icon: (
          <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M16 28H28V36H16V28Z" fill="currentColor" fillOpacity="0.4"/>
            <path d="M10 8H38V56H10V8Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M38 32L48 32" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M43 27L48 32L43 37" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M48 24H54V40H48V24Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        ),
      },
      {
        id: 'organize-pdf',
        title: 'Organize PDF',
        description: 'Sort, add and remove PDF pages. Drag and drop the page thumbnails and sort them.',
        color: 'text-lime-500',
        icon: (
          <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M18 16H36V20H18V16Z" fill="currentColor" fillOpacity="0.4"/>
            <path d="M18 28H36V32H18V28Z" fill="currentColor" fillOpacity="0.4"/>
            <path d="M18 40H36V44H18V40Z" fill="currentColor" fillOpacity="0.4"/>
            <path d="M12 8H42V56H12V8Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M48 20L52 24L48 28" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M48 44L52 40L48 36" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        ),
      },
       {
        id: 'scan-to-pdf',
        title: 'Scan to PDF',
        description: 'Turn your scanned documents into PDF files that are easy to manage and share.',
        color: 'text-green-500',
        icon: (
          <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 14H52V44H12V14Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M18 50H46" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M22 22H42V26H22V22Z" fill="currentColor" fillOpacity="0.4"/>
            <path d="M22 32H36V36H22V32Z" fill="currentColor" fillOpacity="0.4"/>
            <path d="M8 10L12 14" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M56 10L52 14" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        ),
      },
    ],
  },
  {
    title: 'Optimize & Repair',
    tools: [
      {
        id: 'compress-pdf',
        title: 'Compress PDF',
        description: 'Reduce the file size of your PDF while optimizing for maximal PDF quality.',
        color: 'text-emerald-500',
        icon: (
          <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M24 10H40V14H24V10Z" fill="currentColor" fillOpacity="0.4"/>
            <path d="M16 8H48V56H16V8Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M38 24L32 30L26 24" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M26 40L32 34L38 40" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M16 32L10 32" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M54 32L48 32" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        ),
      },
      {
        id: 'optimize-pdf',
        title: 'Optimize PDF',
        description: 'Optimize your PDF files for web, printing, or specific devices.',
        color: 'text-teal-500',
        icon: (
          <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M24 10H40V14H24V10Z" fill="currentColor" fillOpacity="0.4"/>
            <path d="M16 8H48V56H16V8Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M26 28L32 22L38 28V36L32 42L26 36V28Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M32 22V16" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M32 48V42" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        ),
      },
      {
        id: 'repair-pdf',
        title: 'Repair PDF',
        description: 'Repair a damaged PDF and recover data from corrupt PDF. Fix your PDF files.',
        color: 'text-cyan-500',
        icon: (
          <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M24 10H40V14H24V10Z" fill="currentColor" fillOpacity="0.4"/>
            <path d="M16 8H48V56H16V8Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M40 24C40 20.6863 36.4183 18 32 18C27.5817 18 24 20.6863 24 24" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M28 42H36" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M32 36V48" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M24 24L26 42H38L40 24" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        ),
      },
      {
        id: 'ocr-pdf',
        title: 'OCR PDF',
        description: 'Convert scanned PDFs to searchable and selectable text documents.',
        color: 'text-sky-500',
        icon: (
          <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M22 22H36V26H22V22Z" fill="currentColor" fillOpacity="0.4"/>
            <path d="M22 32H42V36H22V32Z" fill="currentColor" fillOpacity="0.4"/>
            <path d="M12 8H42V56H12V8Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <circle cx="44" cy="44" r="8" stroke="currentColor" strokeWidth="3"/>
            <path d="M50 50L54 54" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
          </svg>
        ),
      },
    ],
  },
  {
    title: 'Convert to PDF',
    tools: [
      { id: 'jpg-to-pdf', title: 'JPG to PDF', description: 'Convert JPG images to PDF in seconds. Easily adjust orientation and margins.', color: 'text-blue-500',
        icon: (
          <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10 12H34V42H10V12Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <circle cx="16" cy="18" r="2" fill="currentColor" fillOpacity="0.4"/>
            <path d="M10 34L16 26L22 32L26 28L34 38" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.4"/>
            <path d="M36 27L46 27" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M41 22L46 27L41 32" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M46 16H56V48H46V16Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M51 22V24" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
            <path d="M51 28V34" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
          </svg>
        ),
      },
      { id: 'word-to-pdf', title: 'WORD to PDF', description: 'Make DOC and DOCX files easy to read by converting them to PDF.', color: 'text-indigo-500',
        icon: (
          <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10 12H34V52H10V12Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M16 20L22 36L28 20" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.4"/>
            <path d="M36 32L46 32" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M41 27L46 32L41 37" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M46 16H56V48H46V16Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M51 22V24" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
            <path d="M51 28V34" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
          </svg>
        ),
      },
      { id: 'powerpoint-to-pdf', title: 'POWERPOINT to PDF', description: 'Make PPT and PPTX slideshows easy to view by converting them to PDF.', color: 'text-violet-500',
        icon: (
          <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10 12H34V52H10V12Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M16 20H24V28H16" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.4"/>
            <path d="M24 24H30" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.4"/>
            <path d="M16 34H30V38H16V34Z" fill="currentColor" fillOpacity="0.4"/>
            <path d="M36 32L46 32" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M41 27L46 32L41 37" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M46 16H56V48H46V16Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M51 22V24" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
            <path d="M51 28V34" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
          </svg>
        ),
      },
      { id: 'excel-to-pdf', title: 'EXCEL to PDF', description: 'Make EXCEL spreadsheets easy to read by converting them to PDF.', color: 'text-purple-500',
        icon: (
          <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10 12H34V52H10V12Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M10 22H34" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.4"/>
            <path d="M10 32H34" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.4"/>
            <path d="M10 42H34" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.4"/>
            <path d="M18 12V52" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.4"/>
            <path d="M26 12V52" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.4"/>
            <path d="M36 32L46 32" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M41 27L46 32L41 37" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M46 16H56V48H46V16Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M51 22V24" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
            <path d="M51 28V34" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
          </svg>
        ),
      },
      { id: 'html-to-pdf', title: 'HTML to PDF', description: 'Convert webpages in HTML to PDF. Copy and paste the URL of the page you want.', color: 'text-fuchsia-500',
        icon: (
          <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="22" cy="32" r="12" stroke="currentColor" strokeWidth="3"/>
            <path d="M22 20V44" stroke="currentColor" strokeWidth="3" strokeOpacity="0.4"/>
            <path d="M14 24H30" stroke="currentColor" strokeWidth="3" strokeOpacity="0.4"/>
            <path d="M14 40H30" stroke="currentColor" strokeWidth="3" strokeOpacity="0.4"/>
            <path d="M36 32L46 32" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M41 27L46 32L41 37" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M46 16H56V48H46V16Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M51 22V24" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
            <path d="M51 28V34" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
          </svg>
        ),
      },
    ]
  },
  {
    title: 'Convert from PDF',
    tools: [
      { id: 'pdf-to-jpg', title: 'PDF to JPG', description: 'Convert each PDF page into a JPG or extract all images contained in a PDF.', color: 'text-blue-500',
        icon: (
          <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10 16H20V48H10V16Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M15 22V24" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
            <path d="M15 28V34" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
            <path d="M22 27L32 27" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M27 22L32 27L27 32" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M34 12H58V42H34V12Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <circle cx="40" cy="18" r="2" fill="currentColor" fillOpacity="0.4"/>
            <path d="M34 34L40 26L46 32L50 28L58 38" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.4"/>
          </svg>
        ),
      },
      { id: 'pdf-to-word', title: 'PDF to WORD', description: 'Easily convert your PDF files into easy to edit DOC and DOCX documents.', color: 'text-indigo-500',
        icon: (
          <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10 16H20V48H10V16Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M15 22V24" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
            <path d="M15 28V34" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
            <path d="M22 32L32 32" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M27 27L32 32L27 37" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M34 12H58V52H34V12Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M40 20L46 36L52 20" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.4"/>
          </svg>
        ),
      },
      { id: 'pdf-to-powerpoint', title: 'PDF to POWERPOINT', description: 'Turn your PDF files into easy to edit PPT and PPTX slideshows.', color: 'text-violet-500',
        icon: (
          <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10 16H20V48H10V16Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M15 22V24" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
            <path d="M15 28V34" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
            <path d="M22 32L32 32" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M27 27L32 32L27 37" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M34 12H58V52H34V12Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M40 20H48V28H40" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.4"/>
            <path d="M48 24H54" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.4"/>
            <path d="M40 34H54V38H40V34Z" fill="currentColor" fillOpacity="0.4"/>
          </svg>
        ),
      },
      { id: 'pdf-to-excel', title: 'PDF to EXCEL', description: 'Pull data straight from PDFs into EXCEL spreadsheets in a few seconds.', color: 'text-purple-500',
        icon: (
          <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10 16H20V48H10V16Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M15 22V24" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
            <path d="M15 28V34" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
            <path d="M22 32L32 32" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M27 27L32 32L27 37" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M34 12H58V52H34V12Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M34 22H58" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.4"/>
            <path d="M34 32H58" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.4"/>
            <path d="M34 42H58" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.4"/>
            <path d="M42 12V52" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.4"/>
            <path d="M50 12V52" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.4"/>
          </svg>
        ),
      },
      { id: 'pdf-to-pdfa', title: 'PDF to PDF/A', description: 'Transform your PDF to PDF/A, the ISO-standardized version of PDF for long-term archiving.', color: 'text-fuchsia-500',
        icon: (
          <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10 16H20V48H10V16Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M15 22V24" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
            <path d="M15 28V34" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
            <path d="M22 32L32 32" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M27 27L32 32L27 37" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M34 16H44V48H34V16Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M39 22V24" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
            <path d="M39 28V34" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
            <path d="M48 20L52 28L56 20" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.4"/>
            <path d="M50 24H54" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.4"/>
          </svg>
        ),
      },
    ]
  },
  {
    title: 'Edit & Sign',
    tools: [
      { id: 'edit-pdf', title: 'Edit PDF', description: 'Add text, images, shapes or freehand annotations to a PDF document.', color: 'text-pink-500',
        icon: (
          <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M24 10H40V14H24V10Z" fill="currentColor" fillOpacity="0.4"/>
            <path d="M16 8H48V56H16V8Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M24 42L40 26L44 30L28 46H24V42Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        ),
      },
      { id: 'rotate-pdf', title: 'Rotate PDF', description: 'Rotate your PDFs the way you need them. You can even rotate multiple PDFs at once.', color: 'text-rose-500',
        icon: (
          <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M24 10H40V14H24V10Z" fill="currentColor" fillOpacity="0.4"/>
            <path d="M16 8H48V56H16V8Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M40 32C40 36.4183 36.4183 40 32 40C27.5817 40 24 36.4183 24 32C24 27.5817 27.5817 24 32 24" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M32 24L32 18L38 24" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        ),
      },
      { id: 'add-page-numbers', title: 'Add Page Numbers', description: 'Add page numbers into PDFs with ease. Choose your positions, dimensions, typography.', color: 'text-red-500',
        icon: (
          <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M24 10H40V14H24V10Z" fill="currentColor" fillOpacity="0.4"/>
            <path d="M16 8H48V40H16V8Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M24 52H28L32 46V40" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M40 40H36V52H40V46C40 43.3333 42 42 44 42C46 42 48 43.3333 48 46V52" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.4"/>
          </svg>
        ),
      },
      { id: 'add-watermark', title: 'Add Watermark', description: 'Stamp an image or text over your PDF in seconds. Choose the typography, transparency and position.', color: 'text-orange-500',
        icon: (
          <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M24 10H40V14H24V10Z" fill="currentColor" fillOpacity="0.4"/>
            <path d="M16 8H48V56H16V8Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M24 24L32 40L40 24" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.4"/>
            <path d="M28 32H36" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.4"/>
          </svg>
        ),
      },
      { id: 'crop-pdf', title: 'Crop PDF', description: 'Crop PDF pages by defining a rectangular area, or change the page size.', color: 'text-amber-500',
        icon: (
          <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M20 20H44V44H20V20Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.4" strokeDasharray="4 4"/>
            <path d="M14 20H20" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M44 20H50" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M20 14V20" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M44 14V20" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M14 44H20" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M44 44H50" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M20 44V50" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M44 44V50" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        ),
      },
      { id: 'sign-pdf', title: 'Sign PDF', description: 'Sign yourself or request electronic signatures from others.', color: 'text-yellow-500',
        icon: (
          <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M24 10H40V14H24V10Z" fill="currentColor" fillOpacity="0.4"/>
            <path d="M16 8H48V56H16V8Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M24 44C24 44 30 38 36 38C42 38 44 40 44 40" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M38 24L44 30" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        ),
      },
    ]
  },
  {
    title: 'Security & Advanced',
    tools: [
      { id: 'unlock-pdf', title: 'Unlock PDF', description: 'Remove PDF password security, giving you the freedom to use your PDFs as you want.', color: 'text-lime-500',
        icon: (
          <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M24 10H40V14H24V10Z" fill="currentColor" fillOpacity="0.4"/>
            <path d="M16 8H48V56H16V8Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M24 28H40V46H24V28Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M36 28V24C36 21.7909 34.2091 20 32 20V20C29.7909 20 28 21.7909 28 24V28" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <circle cx="32" cy="37" r="2" stroke="currentColor" strokeWidth="3"/>
          </svg>
        ),
      },
      { id: 'protect-pdf', title: 'Protect PDF', description: 'Protect PDF files with a password. Encrypt PDF documents to prevent unauthorized access.', color: 'text-green-500',
        icon: (
          <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M24 10H40V14H24V10Z" fill="currentColor" fillOpacity="0.4"/>
            <path d="M16 8H48V56H16V8Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M24 28H40V46H24V28Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M36 28V24C36 21.7909 34.2091 20 32 20V20C29.7909 20 28 21.7909 28 24V24" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <circle cx="32" cy="37" r="2" stroke="currentColor" strokeWidth="3"/>
          </svg>
        ),
      },
      { id: 'redact-pdf', title: 'Redact PDF', description: 'Permanently remove sensitive information from your PDF files.', color: 'text-emerald-500',
        icon: (
          <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M22 22H42V26H22V22Z" fill="currentColor" fillOpacity="1"/>
            <path d="M22 32H32V36H22V32Z" fill="currentColor" fillOpacity="0.4"/>
            <path d="M22 42H38V46H22V42Z" fill="currentColor" fillOpacity="0.4"/>
            <path d="M12 8H52V56H12V8Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        ),
      },
      { id: 'compare-pdf', title: 'Compare PDF', description: 'Visually compare two PDF files side-by-side to find differences.', color: 'text-teal-500',
        icon: (
          <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M18 10H32V14H18V10Z" fill="currentColor" fillOpacity="0.4"/>
            <path d="M10 8H34V38H10V8Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M40 28H54V32H40V28Z" fill="currentColor" fillOpacity="0.4"/>
            <path d="M32 26H56V56H32V26Z" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M18 20L26 28" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.4"/>
            <path d="M40 38L48 46" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.4"/>
          </svg>
        ),
      },
    ]
  },
];


export { TOOL_CATEGORIES };