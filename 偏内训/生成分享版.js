/*
 * 生成单文件分享版：把数据 JS 与飞轮图片内嵌进 HTML，方便单独发给同事。
 * 用法：改完 小智AI内训汇报.html / 小智AI内训汇报_数据.js / 图片后，在本目录执行：
 *   node 生成分享版.js
 * 输出：小智AI内训汇报_分享版.html（可单独发送，不依赖同目录其他文件）
 */
const fs = require("fs");
const path = require("path");

const base = __dirname;
const htmlPath = path.join(base, "小智AI内训汇报.html");
const dataPath = path.join(base, "小智AI内训汇报_数据.js");
const imgPath = path.join(base, "小智AI内训汇报_资源", "小智运行飞轮.png");
const outPath = path.join(base, "小智AI内训汇报_分享版.html");

let html = fs.readFileSync(htmlPath, "utf8");
let data = fs.readFileSync(dataPath, "utf8");
const dataUri = "data:image/png;base64," + fs.readFileSync(imgPath).toString("base64");

const imgRel = "小智AI内训汇报_资源/小智运行飞轮.png";
if (data.indexOf(imgRel) < 0) throw new Error("数据文件里没找到飞轮图片路径：" + imgRel);
data = data.split(imgRel).join(dataUri);

const scriptTag = '<script src="小智AI内训汇报_数据.js"></script>';
if (html.indexOf(scriptTag) < 0) throw new Error("HTML 里没找到数据脚本引用");
html = html.replace(scriptTag, "<script>\n" + data.replace(/<\/script/gi, "<\\/script") + "\n</script>");
html = html.replace("<!DOCTYPE html>", "<!DOCTYPE html>\n<!-- 单文件分享版：数据与飞轮图片已内嵌，可单独发送；源文件为 小智AI内训汇报.html + 小智AI内训汇报_数据.js -->");

fs.writeFileSync(outPath, html, "utf8");
console.log("已生成：" + outPath + "（" + (Buffer.byteLength(html, "utf8") / 1024 / 1024).toFixed(2) + " MB）");
