
"use strict";
var $=function(id){return document.getElementById(id)};
var SEED={users:[{id:1,name:"Asha Verma",email:"asha@example.com",role:"admin"},{id:2,name:"Kiran Patil",email:"kiran@example.com",role:"user"},{id:3,name:"Lena Dsouza",email:"lena@example.com",role:"user"}],
products:[{id:1,title:"Mechanical Keyboard",price:3499,stock:12},{id:2,title:"USB-C Hub",price:1899,stock:30}]};
function load(){try{var d=JSON.parse(localStorage.getItem("p118-db"));if(d&&d.users)return d;}catch(e){}return JSON.parse(JSON.stringify(SEED));}
function save(db){try{localStorage.setItem("p118-db",JSON.stringify(db))}catch(e){}}
var db=load();save(db);
var STATUS={200:"200 OK",201:"201 Created",204:"204 No Content",400:"400 Bad Request",404:"404 Not Found",405:"405 Method Not Allowed"};
function handle(method,rawPath,bodyText){
 var t0=Date.now();
 var parts=rawPath.split("?"),path=parts[0].replace(/\/+$/,"")||"/",query={};
 (parts[1]||"").split("&").forEach(function(kv){if(!kv)return;var p=kv.split("=");query[decodeURIComponent(p[0])]=decodeURIComponent(p[1]||"");});
 var seg=path.split("/").filter(Boolean);
 function res(code,data){return{code:code,data:data,ms:Math.max(1,Date.now()-t0)};}
 if(seg[0]!=="api"||!db[seg[1]])return res(404,{error:"Unknown resource. Try /api/users or /api/products"});
 var coll=db[seg[1]],id=seg[2]?parseInt(seg[2],10):null;
 if(seg[2]&&isNaN(id))return res(400,{error:"id must be a number"});
 var idx=-1;coll.forEach(function(r,i){if(r.id===id)idx=i;});
 var body=null;
 if(["POST","PUT","PATCH"].indexOf(method)>-1){
   try{body=JSON.parse(bodyText||"{}");}catch(e){return res(400,{error:"Invalid JSON body: "+e.message});}
   if(typeof body!=="object"||Array.isArray(body))return res(400,{error:"Body must be a JSON object"});
 }
 if(method==="GET"&&id===null){
   var list=coll.filter(function(r){return Object.keys(query).every(function(k){return String(r[k])===query[k];});});
   return res(200,{data:list,count:list.length});
 }
 if(method==="GET"){return idx<0?res(404,{error:seg[1]+" "+id+" not found"}):res(200,{data:coll[idx]});}
 if(method==="POST"&&id===null){
   if(seg[1]==="users"&&!body.name)return res(400,{error:"Field 'name' is required"});
   if(seg[1]==="products"&&(!body.title||typeof body.price!=="number"))return res(400,{error:"Fields 'title' and numeric 'price' are required"});
   body.id=coll.reduce(function(m,r){return Math.max(m,r.id)},0)+1;
   coll.push(body);save(db);return res(201,{data:body});
 }
 if(method==="PUT"&&id!==null){if(idx<0)return res(404,{error:"not found"});body.id=id;coll[idx]=body;save(db);return res(200,{data:body});}
 if(method==="PATCH"&&id!==null){if(idx<0)return res(404,{error:"not found"});Object.keys(body).forEach(function(k){if(k!=="id")coll[idx][k]=body[k];});save(db);return res(200,{data:coll[idx]});}
 if(method==="DELETE"&&id!==null){if(idx<0)return res(404,{error:"not found"});coll.splice(idx,1);save(db);return res(204,null);}
 return res(405,{error:method+" not allowed on "+path});
}
var log=[];
function send(){
 var method=$("method").value,path=$("path").value.trim();
 if(!path){$("status").textContent="400 Bad Request";$("status").className="status s4";$("out").textContent=JSON.stringify({error:"Path is empty"},null,2);return;}
 var r=handle(method,path,$("body").value);
 $("status").textContent=STATUS[r.code]||r.code;
 $("status").className="status "+(r.code<300?"s2":r.code<500?"s4":"s5");
 $("meta").textContent=method+" "+path+" · "+r.ms+" ms (simulated) · Content-Type: application/json";
 $("out").textContent=r.data===null?"(empty body)":JSON.stringify(r.data,null,2);
 log.unshift(method+" "+path+" -> "+r.code);
 $("log").innerHTML=log.slice(0,12).map(function(l){return "<div>"+l.replace(/</g,"&lt;")+"</div>"}).join("");
}
$("send").onclick=send;
$("reset").onclick=function(){db=JSON.parse(JSON.stringify(SEED));save(db);log=[];$("log").innerHTML="<div>Seed data reset.</div>";send();};
send();
