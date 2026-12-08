const {v4} = require('../../../lib/utils/uuid');

describe('utils/uuid', () => {
  it('generates RFC 4122 v4 ids', () => {
    const a = v4();
    expect(a).to.match(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
    expect(v4()).to.not.equal(a);
  });
});
