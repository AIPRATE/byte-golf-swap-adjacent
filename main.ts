import f from"fs";let[w]=f.readdirSync("/input");
f.writeFileSync("/output/"+w.slice(0,-2)+"out",(""+f.readFileSync("/input/"+w)).replace(/([^\n])([^\n])/gu,"$2$1").replace(/\n?$/,"\n"))