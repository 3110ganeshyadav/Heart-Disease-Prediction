import {classify} from './model.mjs';
"use strict";
const form = document.querySelector("#heart-form"), result = document.querySelector("#result"), err = document.querySelector("#error");
function clearError(){err.hidden=true;err.textContent="";}
function showError(message){err.hidden=false;err.textContent=message;}
function node(tag, text, cls){const el=document.createElement(tag);if(text!==undefined)el.textContent=text;if(cls)el.className=cls;return el;}
function bar(score){const row=node("div",undefined,"bar-row"), track=node("div",undefined,"bar-track"), fill=node("div",undefined,"bar-fill");fill.style.width=(score.value*100)+"%";track.append(fill);row.append(node("span",score.label),track,node("strong",(score.value*100).toFixed(1)+"%"));return row;}
function render(data){
 result.className="prediction";result.replaceChildren();const box=node("div",undefined,"result-box");
 box.append(node("p","Predicted dataset class","result-heading"),node("p",data.label===1?"Class 1 · Positive":"Class 0 · Negative","big-result"),node("small","In this dataset, class 1 means disease present and class 0 means absent."));
 result.append(box,node("h3","Model class scores","subhead"),...data.scores.map(bar),node("p",data.disclaimer,"hint"));
 const btn=node("button","Download JSON report","secondary");btn.type="button";btn.onclick=()=>{const blob=new Blob([JSON.stringify({project:"HeartCare AI",prediction:data},null,2)],{type:"application/json"});const url=URL.createObjectURL(blob),a=node("a");a.href=url;a.download="heartcare-model-result.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};result.append(btn);
}

const empty=result.innerHTML, resultPanel=document.querySelector('.result-panel');
function resetResult(){
 result.className='empty-state';result.innerHTML=empty;err.hidden=true;err.textContent='';
}
function reveal(){
 if(matchMedia('(max-width:850px)').matches)resultPanel.scrollIntoView({block:'start'});
}
function fail(message){resetResult();err.hidden=false;err.textContent=message;reveal();}

function run(show=true){
  clearError();
  try{render(classify(Object.fromEntries(new FormData(form))));if(show)reveal();}
  catch(e){fail(e.message);}
}
form.addEventListener('submit',e=>{e.preventDefault();run()});
form.addEventListener('reset',()=>{resetResult();requestAnimationFrame(()=>run(false))});
form.addEventListener('input',()=>{if(result.className!=='empty-state')resetResult()});
run(false);
