import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import logo from '../assets/logo2.png';

const loadImage = (url) => {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.src = url;
        img.onload = () => resolve(img);
        img.onerror = (err) => reject(err);
    });
};

export const generateFinanceReport = async (transactions, month, year, summary) => {
    const doc = new jsPDF();
    const farmName = JSON.parse(localStorage.getItem('user'))?.farmName || 'Cattle Farm';
    const reportTitle = 'Monthly Financial Report';
    const period = `${month}/${year}`;

    // Watermark Logo
    try {
        const imgData = await loadImage(logo);
        const pageWidth = doc.internal.pageSize.getWidth();
        const pageHeight = doc.internal.pageSize.getHeight();

        // Watermark dimensions (50% of page width)
        const imgWidth = pageWidth * 0.5;
        const imgHeight = (imgData.height * imgWidth) / imgData.width;

        const x = (pageWidth - imgWidth) / 2;
        const y = (pageHeight - imgHeight) / 2;

        // Try to set transparency
        try {
            if (doc.GState) {
                // Opacity 0.15 for better visibility
                doc.setGState(new doc.GState({ opacity: 0.15 }));
            }
        } catch (e) {
            // If GState fails, we continue without transparency (or could try extremely light gray overlay if needed)
            console.warn('GState transparency not supported, watermark will be opaque');
        }

        doc.addImage(imgData, 'PNG', x, y, imgWidth, imgHeight);

        // Reset transparency
        try {
            if (doc.GState) {
                doc.setGState(new doc.GState({ opacity: 1.0 }));
            }
        } catch (e) {
            console.warn('GState reset failed');
        }

    } catch (e) {
        console.warn('Watermark load failed', e);
    }

    // Header Text (Left Aligned)
    const textX = 14;

    doc.setFontSize(22);
    doc.setTextColor(40, 40, 40);
    doc.text(farmName, textX, 20);

    doc.setFontSize(16);
    doc.text(reportTitle, textX, 30);

    doc.setFontSize(12);
    doc.setTextColor(100);
    doc.text(`Period: ${period}`, textX, 38);
    doc.text(`Generated on: ${new Date().toLocaleDateString()}`, textX, 44);

    // Summary Section
    const startY = 55;
    doc.setDrawColor(200);
    doc.line(14, 48, 196, 48); // Divider

    doc.setFontSize(14);
    doc.setTextColor(0);
    doc.text('Summary', 14, startY);

    doc.setFontSize(12);
    doc.setTextColor(46, 125, 50); // Green
    doc.text(`Total Income: $${summary.totalIncome.toLocaleString()}`, 20, startY + 10);

    doc.setTextColor(198, 40, 40); // Red
    doc.text(`Total Expense: $${summary.totalExpense.toLocaleString()}`, 20, startY + 18);

    const profitColor = summary.netProfit >= 0 ? [25, 118, 210] : [245, 124, 0];
    doc.setTextColor(profitColor[0], profitColor[1], profitColor[2]);
    doc.text(`Net Profit: $${summary.netProfit.toLocaleString()}`, 20, startY + 26);

    // Transactions Table
    autoTable(doc, {
        startY: startY + 35,
        head: [['Date', 'Type', 'Category', 'Description', 'Amount']],
        body: transactions.map(t => [
            new Date(t.date).toLocaleDateString(),
            t.type,
            t.category,
            t.description || '-',
            `$${t.amount.toLocaleString()}`
        ]),
        theme: 'grid',
        headStyles: { fillColor: [66, 66, 66] },
        // Make body transparent by disabling fill color
        bodyStyles: { fillColor: false, fontSize: 10 },
        alternateRowStyles: { fillColor: false },
        columnStyles: {
            4: { halign: 'right', fontStyle: 'bold' } // Amount column
        },
        didParseCell: function (data) {
            if (data.section === 'body' && data.column.index === 4) {
                // Color amounts based on type (Income/Expense)
                if (data.row.raw[1] === 'Expense') {
                    data.cell.styles.textColor = [198, 40, 40];
                } else {
                    data.cell.styles.textColor = [46, 125, 50];
                }
            }
        }
    });

    // Footer
    const pageCount = doc.internal.getNumberOfPages();
    for (var i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        doc.setFontSize(10);
        doc.setTextColor(150);
        doc.text(`Page ${i} of ${pageCount}`, 196, 285, { align: 'right' });
    }

    doc.save(`Finance_Report_${year}_${month}.pdf`);
};
