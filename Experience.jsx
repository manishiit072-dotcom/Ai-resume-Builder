import React, { useContext } from 'react'
import { Button } from '@/components/ui/button'
import { Download } from 'lucide-react'
import { ResumeInfoContext } from '@/context/ResumeInfoContext'

const PDFExport = ({ resumeId, fileName = "resume" }) => {
  const { resumeInfo } = useContext(ResumeInfoContext)

  const downloadPDF = () => {
    const printContent = document.getElementById('print-area')
    if (!printContent) {
      console.error('Print area not found')
      return
    }

    // Store original body content
    const originalContents = document.body.innerHTML
    const originalTitle = document.title

    // Create a clean print version
    const printWindow = document.createElement('div')
    printWindow.innerHTML = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>${fileName}</title>
          <style>
            body { 
              margin: 0; 
              padding: 20px; 
              font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
              background: white !important;
            }
            * { 
              box-sizing: border-box; 
            }
            .shadow-lg, .shadow-xl { 
              box-shadow: none !important; 
            }
            .border-t-20, .border-t-[20px] { 
              border-top: none !important; 
            }
            .bg-gray-50 {
              background: white !important;
            }
            .print\\:bg-white {
              background: white !important;
            }
            .print\\:shadow-none {
              box-shadow: none !important;
            }
            @media print {
              body { margin: 0; padding: 0; }
              * { -webkit-print-color-adjust: exact; color-adjust: exact; }
            }
          </style>
        </head>
        <body>
          ${printContent.innerHTML}
        </body>
      </html>
    `

    // Replace body content with only the resume
    document.body.innerHTML = printContent.innerHTML
    document.title = fileName

    // Add print styles
    const printStyles = document.createElement('style')
    printStyles.innerHTML = `
      body { 
        margin: 0 !important; 
        padding: 20px !important; 
        background: white !important;
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif !important;
      }
      * { 
        box-sizing: border-box !important; 
        -webkit-print-color-adjust: exact !important;
        color-adjust: exact !important;
      }
      .shadow-lg, .shadow-xl { 
        box-shadow: none !important; 
      }
      .border-t-20, .border-t-\\[20px\\] { 
        border-top: none !important; 
      }
      .bg-gray-50 {
        background: white !important;
      }
      @media print {
        body { margin: 0 !important; padding: 0 !important; }
        .print\\:bg-white { background: white !important; }
        .print\\:shadow-none { box-shadow: none !important; }
      }
    `
    document.head.appendChild(printStyles)

    // Print
    window.print()

    // Restore original content after print dialog closes
    setTimeout(() => {
      document.body.innerHTML = originalContents
      document.title = originalTitle
      // Re-attach event listeners by reloading the page
      window.location.reload()
    }, 1000)
  }

  return (
    <Button onClick={downloadPDF} className="flex items-center gap-2">
      <Download className="h-4 w-4" />
      Download PDF
    </Button>
  )
}

export default PDFExport
