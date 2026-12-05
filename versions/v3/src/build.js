const fs=require('fs');const {art,HOT}=require('./building.js');
let t=fs.readFileSync(__dirname+'/template.html','utf8');
t=t.replace('%%MARK%%',fs.readFileSync(__dirname+'/mark.svg','utf8').trim()).replace('%%ICONS%%',fs.readFileSync(__dirname+'/icons.svg','utf8').trim()).replace('%%ART%%',art).replace('%%HOT%%',JSON.stringify(HOT));
fs.writeFileSync(__dirname+'/../index.html',t);console.log(t.split('\n').length,'lines',t.length,'bytes');
