require("dotenv").config();
const express=require("express"),cors=require("cors"),helmet=require("helmet"),rateLimit=require("express-rate-limit"),PDFDocument=require("pdfkit");
const app=express();
app.use(helmet());app.use(cors({origin:process.env.CLIENT_URL||"http://localhost:5173"}));app.use(express.json({limit:"1mb"}));app.use("/api",rateLimit({windowMs:60000,max:30}));
const clean=(v,n=500)=>String(v??"").replace(/[<>]/g,"").slice(0,n), list=v=>Array.isArray(v)?v.slice(0,30):[];
app.get("/api/health",(_req,res)=>res.json({status:"ok",service:"ResumeCraft API"}));
app.post("/api/resume/pdf",(req,res)=>{
 const d=req.body||{},p=d.personal||{};if(!clean(p.name,100).trim())return res.status(400).json({message:"Please enter your name before exporting."});
 const name=clean(p.name,100),filename=(name.replace(/[^a-z0-9-_ ]/gi,"").trim().replace(/\s+/g,"_")||"Resume")+"_Resume.pdf";
 res.setHeader("Content-Type","application/pdf");res.setHeader("Content-Disposition",`attachment; filename="${filename}"`);
 const doc=new PDFDocument({size:"A4",margins:{top:48,bottom:48,left:52,right:52},info:{Title:name+" - Resume",Author:"ResumeCraft"}});doc.pipe(res);
 const theme=["modern","classic","minimal"].includes(d.template)?d.template:"modern",accent=theme==="classic"?"#263B55":theme==="minimal"?"#333333":"#2563eb",w=491;
 const rule=()=>{doc.moveTo(52,doc.y).lineTo(543,doc.y).strokeColor("#d8dee8").lineWidth(.7).stroke();doc.moveDown(.6)};
 const section=t=>{if(doc.y>700)doc.addPage();doc.moveDown(.6).font("Helvetica-Bold").fontSize(11).fillColor(accent).text(t.toUpperCase());doc.moveDown(.25);rule()};
 doc.font("Helvetica-Bold").fontSize(25).fillColor("#172033").text(name,{align:theme==="classic"?"center":"left"});
 if(p.headline)doc.moveDown(.2).font("Helvetica").fontSize(11).fillColor("#4b5563").text(clean(p.headline,140),{align:theme==="classic"?"center":"left"});
 const contact=[p.email,p.phone,p.location,p.website,p.linkedin].map(x=>clean(x,120)).filter(Boolean).join("  |  ");if(contact)doc.moveDown(.5).font("Helvetica").fontSize(8.5).fillColor("#555f70").text(contact,{align:theme==="classic"?"center":"left"});
 if(d.summary){section("Professional Summary");doc.font("Helvetica").fontSize(9.5).fillColor("#263244").text(clean(d.summary,1200),{lineGap:2})}
 const skills=list(d.skills).map(x=>clean(x,50)).filter(Boolean);if(skills.length){section("Skills");doc.font("Helvetica").fontSize(9.5).fillColor("#263244").text(skills.join("  •  "))}
 const exp=list(d.experience);if(exp.length){section("Experience");exp.forEach(e=>{doc.font("Helvetica-Bold").fontSize(10).fillColor("#172033").text([clean(e.role,120),clean(e.company,120)].filter(Boolean).join(" — "));if(e.dates)doc.font("Helvetica").fontSize(9).fillColor("#667085").text(clean(e.dates,80));if(e.description)doc.moveDown(.15).font("Helvetica").fontSize(9).fillColor("#263244").text(clean(e.description,700),{lineGap:2});doc.moveDown(.45)})}
 const edu=list(d.education);if(edu.length){section("Education");edu.forEach(e=>{doc.font("Helvetica-Bold").fontSize(10).fillColor("#172033").text([clean(e.degree,140),clean(e.institute,140)].filter(Boolean).join(" — "));const detail=[clean(e.year,40),clean(e.details,160)].filter(Boolean).join(" | ");if(detail)doc.font("Helvetica").fontSize(9).fillColor("#667085").text(detail);doc.moveDown(.4)})}
 doc.end();
});
app.listen(process.env.PORT||5000,()=>console.log("ResumeCraft API running on port "+(process.env.PORT||5000)));
