






'use strict';
const assert = require('node:assert/strict');
const {valid,hashPassword,checkPassword} = require('./client-password');
(async()=>{
 for(const p of ['Az1!xy','Ab1!23456789012345','Éa1!bc']) assert.equal(valid(p),true,p);
 for(const p of ['Aa1!x','Ab1!234567890123456','abc123!','ABC123!','Abcdef!','Abc1234','Aa1!x\n','123456','']) assert.equal(valid(p),false,p);
 const a=await hashPassword('Exemple!4821'), b=await hashPassword('Exemple!4821');
 assert.notEqual(a.salt,b.salt); assert.notEqual(a.hash,b.hash);
 assert.equal(await checkPassword('Exemple!4821',a),true);
 assert.equal(await checkPassword('Exemple!4822',a),false);
 assert.equal(await checkPassword('Exemple!4821',{...a,hash:'invalid'}),false);
 await assert.rejects(hashPassword('abc'));
 console.log('18 assertions de politique / hachage : OK');
})().catch(e=>{console.error(e);process.exitCode=1;});




