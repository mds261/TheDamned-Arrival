import test from 'node:test';
import assert from 'node:assert/strict';
import { outlook } from '../src/link.js';

const c = (type, port, ip = '203.0.113.7') => `candidate:1 1 udp 1677729535 ${ip} ${port} typ ${type} raddr 0.0.0.0 rport 0`;

test('the kind of network is read from its candidates', () => {
  assert.equal(outlook([]), 'shut');
  assert.equal(outlook([c('host', 5000, 'abc.local')]), 'shut');
  assert.equal(outlook([c('host', 5000, 'abc.local'), c('srflx', 5000)]), 'fine');
  assert.equal(outlook([c('srflx', 5000), c('srflx', 6000)]), 'strict');
  assert.equal(outlook(['a=' + c('srflx', 5000), c('srflx', 5000)]), 'fine');
  assert.equal(outlook([c('srflx', 5000, '2001:db8::1'), c('srflx', 6000, '2001:db8::1')]), 'fine');
  assert.equal(outlook([c('srflx', 5000), c('srflx', 6000), c('relay', 7000)]), 'fine');
});
