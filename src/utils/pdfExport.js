export const exportToPdf = (note) => {
  if (!note) return;
  const printWindow = window.open('', '_blank');
  if (!printWindow) return;

  const updatedAtStr = note.updatedAt && !isNaN(new Date(note.updatedAt).getTime())
    ? new Date(note.updatedAt).toLocaleString()
    : 'N/A';

  const htmlContent = `
    <!DOCTYPE html>
    <html>
      <head>
        <title>${note.title || 'Untitled Note'}</title>
        <style>
          body {
            font-family: Arial, sans-serif;
            padding: 40px;
            color: #333;
            line-height: 1.6;
          }
          h1 {
            border-bottom: 2px solid #0052cc;
            padding-bottom: 10px;
            color: #0052cc;
          }
          .meta {
            font-size: 12px;
            color: #666;
            margin-bottom: 20px;
          }
          .content {
            white-space: pre-wrap;
            font-size: 14px;
          }
        </style>
      </head>
      <body>
        <h1>${note.title || 'Untitled Note'}</h1>
        <div class="meta">
          <strong>Folder:</strong> ${note.folder || 'General'} | 
          <strong>Last Updated:</strong> ${updatedAtStr}
          ${note.tags && note.tags.length > 0 ? `<br><strong>Tags:</strong> ${note.tags.join(', ')}` : ''}
        </div>
        <div class="content">${note.content || ''}</div>
        <script>
          window.onload = function() {
            window.print();
            window.close();
          };
        </script>
      </body>
    </html>
  `;

  printWindow.document.write(htmlContent);
  printWindow.document.close();
};
