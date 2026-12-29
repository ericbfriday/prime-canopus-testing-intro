var expect = require('chai').expect;

var url = 'http://localhost:3000/addOne/45';

describe('test main server file app.js', function () {
    // before()
    // after()
    describe('get addOne route', function () {
        it('should add one to number passed as a url param', async function () {
            var response = await fetch(url);
            var body = await response.text();

            expect(JSON.parse(body).result).to.equal(46);
            expect(response.status).to.equal(200);
        });
    });
});
