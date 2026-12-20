"use strict";
const form = document.querySelector("#heart-form"), result = document.querySelector("#result"), err = document.querySelector("#error");
function clearError(){err.hidden=true;err.textContent="";}
function showError(message){err.hidden=false;err.textContent=message;}
function node(tag, text, cls){const el=document.createElement(tag);if(text!==undefined)el.textContent=text;if(cls)el.className=cls;return el;}
function bar(score){const row=node("div",undefined,"bar-row"), track=node("div",undefined,"bar-track"), fill=node("div",undefined,"bar-fill");fill.style.width=(score.value*100)+"%";track.append(fill);row.append(node("span",score.label),track,node("strong",(score.value*100).toFixed(1)+"%"));return row;}
function render(data){
 result.className="prediction";result.replaceChildren();const box=node("div",undefined,"result-box");
 box.append(node("p","Predicted dataset class","result-heading"),node("p",data.label===1?"Class 1 · Positive":"Class 0 · Negative","big-result"),node("small","Original target encoding: 1 = disease present; 0 = disease absent."));
 result.append(box,node("h3","Model class scores","subhead"),...data.scores.map(bar),node("p",data.disclaimer,"hint"));
 const btn=node("button","Download prediction report","secondary");btn.type="button";btn.onclick=()=>{const blob=new Blob([JSON.stringify({project:"HeartCare AI",prediction:data},null,2)],{type:"application/json"});const url=URL.createObjectURL(blob),a=node("a");a.href=url;a.download="heartcare-model-result.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};result.append(btn);
}
form.addEventListener("submit",async e=>{e.preventDefault();clearError();let button=form.querySelector("button[type=submit]");button.disabled=true;button.textContent="Running model…";result.className="empty-state";result.textContent="Running classification…";try{const payload=Object.fromEntries(new FormData(form));const response=await fetch("/predict",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});const data=await response.json();if(!response.ok)throw Error(data.error);render(data);}catch(e){result.textContent="No result";showError(e.message||"Request failed.");}finally{button.disabled=false;button.textContent="Run classification";}});
form.addEventListener("reset",()=>{clearError();result.className="empty-state";result.replaceChildren(node("div","♥","empty-icon"),node("h3","Ready when you are"),node("p","Run classification on the restored example."));});
