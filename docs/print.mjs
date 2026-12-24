import fs from "node:fs";
const source = fs.readFileSync(new URL("report.md", import.meta.url), "utf8").replaceAll("\r","");
const escape = text => text.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");
const pages = source.slice(source.indexOf("## 1.")).trim().split(/\n\n(?=## (?!2\. The learner's path\n))/);
const html = pages.map((page,index) => {
  const content = page.split(/\n\n(?=(?:[^`]*```[^`]*```)*[^`]*$)/).map(block => {
    if (block.startsWith("|")) {
      const [heading, divider, ...rows] = block.trim().split("\n");
      const row = (line, tag) => "<tr>" + line.split("|").slice(1,-1).map(cell => "<"+tag+">"+escape(cell.trim())+"</"+tag+">").join("") + "</tr>";
      return "<table><thead>"+row(heading,"th")+"</thead><tbody>"+rows.map(line=>row(line,"td")).join("")+"</tbody></table>";
    }
    const shot = block.match(/^!\[Lesson ([1-6])\]\(screens\/lesson\1\.png\)$/);
    if (shot) return '<figure><img src="screens/lesson'+shot[1]+'.png" alt="Lesson '+shot[1]+'"><figcaption>Lesson '+shot[1]+'</figcaption></figure>';
    if (block.startsWith("## ")) return "<h1>"+escape(block.slice(3))+"</h1>";
    if (block.startsWith("### ")) return "<h2>"+escape(block.slice(4))+"</h2>";
    if (block.startsWith("```")) return "<pre>"+escape(block.slice(4,-4))+"</pre>";
    return "<p>"+escape(block)+"</p>";
  }).join("");
  return `<article><header>CENG383 &nbsp; / &nbsp; ALGORITHMS <span>WORKING DRAFT</span></header>
    ${content}<footer>Teaching Prim's algorithm <span>${index+1} / ${pages.length}</span></footer></article>`;
}).join("");
fs.writeFileSync(new URL("report.html", import.meta.url), `<!doctype html><meta charset="utf-8">
<title>Teaching Prim's algorithm | CENG383</title><style>
@page{size:A4;margin:0}*{box-sizing:border-box}body{margin:0;color:#182f43;font:11pt/1.48 Arial;background:#e8edf2}
article{background:white;width:210mm;min-height:296mm;padding:16mm 19mm 22mm;margin:auto;position:relative;break-before:page}
article:first-child{break-before:auto}header,footer{font:bold 9pt Arial;letter-spacing:1px;color:#08665e}
header{border-bottom:3px solid;padding-bottom:10px}span{float:right}
footer{position:absolute;bottom:11mm;left:19mm;right:19mm;border-top:1px solid;padding-top:8px}
h1{font-size:21pt;line-height:1.13;margin:19px 0}h2{font-size:13pt;color:#08665e;margin:18px 0 7px}
p{margin:0 0 12px}pre{border-left:3px solid #08665e;background:#eef6f5;padding:10px;font:9pt/1.27 Consolas,monospace;white-space:pre-wrap}
table{width:100%;border-collapse:collapse;font-size:10pt;margin-bottom:14px}
th,td{padding:7px 9px;text-align:center;border-bottom:1px solid #cdd8df}
th{background:#e6f3f1;color:#07564f}th:first-child,td:first-child{text-align:left}
figure{margin:0 0 2mm;display:flex;align-items:center;gap:5mm}figure img{height:75mm;border:1px solid #cdd8df}figcaption{color:#08665e;font-weight:bold}
@media print{body{background:white;print-color-adjust:exact}}
</style>${html}`);
