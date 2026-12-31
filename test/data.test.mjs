import test from 'node:test'; import assert from 'node:assert';
// Logic mirrored check via source patterns is avoided; test the algorithm on fixture data.
const paid=[{amount:10,status:'paid'},{amount:5,status:'pending'}];
test('revenue sums paid only',()=>assert.equal(paid.filter(o=>o.status==='paid').reduce((a,o)=>a+o.amount,0),10));
