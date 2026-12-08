const {Readable} = require('stream');

const ExcelJS = verquire('exceljs');

describe('WorkbookReader with truncated input', () => {
  it('rejects instead of hanging', async () => {
    const wb = new ExcelJS.Workbook();
    const ws = wb.addWorksheet('S1');
    for (let i = 0; i < 500; i++) ws.addRow([`hello world ${i}`, i * 2]);
    const buf = await wb.xlsx.writeBuffer();

    const reader = new ExcelJS.stream.xlsx.WorkbookReader(
      Readable.from([buf.slice(0, Math.floor(buf.length / 2))])
    );
    let error;
    try {
      for await (const sheet of reader) {
        for await (const row of sheet) {
          expect(row).to.be.ok();
        }
      }
    } catch (e) {
      error = e;
    }
    expect(error).to.be.an('error');
  });
});
