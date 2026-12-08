const {Readable, PassThrough} = require('stream');
const fs = require('fs');
const os = require('os');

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

  it('rejects and leaks no temp files when a chunked stream is cut mid-entry', async () => {
    const tmpFiles = () => fs.readdirSync(os.tmpdir()).filter(f => f.startsWith('tmp-')).length;
    const wb = new ExcelJS.Workbook();
    for (const name of ['A', 'B']) {
      const ws = wb.addWorksheet(name);
      for (let i = 0; i < 3000; i++) ws.addRow([`hello ${name} ${i}`, i]);
    }
    const buf = await wb.xlsx.writeBuffer();
    const before = tmpFiles();

    for (let k = 0; k < 5; k++) {
      const pt = new PassThrough();
      pt.write(buf.slice(0, 2048 + (k * 1500)));
      setTimeout(() => pt.end(), 5);
      const reader = new ExcelJS.stream.xlsx.WorkbookReader(pt);
      let error;
      try {
        // eslint-disable-next-line no-await-in-loop
        for await (const sheet of reader) {
          for await (const row of sheet) {
            expect(row).to.be.ok();
          }
        }
      } catch (e) {
        error = e;
      }
      expect(error).to.be.an('error');
    }
    await new Promise(resolve => setTimeout(resolve, 200));
    expect(tmpFiles()).to.equal(before);
  });
});
