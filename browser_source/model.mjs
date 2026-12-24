const coeffs=[0.0006416585367763892, -1.714708137869783, 0.8470566698586944, -0.018159356018239644, -0.008867199834001582, -0.16452911407007476, 0.26239117957972397, 0.02887959415280863, -0.8358682635099165, -0.679894215434319, 0.5358760690814456, -0.8140538195605027, -1.072173894915051];
const intercept=3.7262033276786624;
const schema=[["age", "Age (years)", 29, 77, 1, 52, null], ["sex", "Sex code", 0, 1, 1, 1, [0, 1]], ["cp", "Chest pain type code", 0, 3, 1, 0, [0, 1, 2, 3]], ["trestbps", "Resting blood pressure", 94, 200, 1, 125, null], ["chol", "Cholesterol", 126, 564, 1, 212, null], ["fbs", "Fasting blood sugar code", 0, 1, 1, 0, [0, 1]], ["restecg", "Resting ECG code", 0, 2, 1, 1, [0, 1, 2]], ["thalach", "Maximum heart rate", 71, 202, 1, 168, null], ["exang", "Exercise-induced angina code", 0, 1, 1, 0, [0, 1]], ["oldpeak", "Oldpeak (ST depression)", 0, 6.2, 0.1, 1.0, null], ["slope", "ST slope code", 0, 2, 1, 2, [0, 1, 2]], ["ca", "CA code", 0, 4, 1, 2, [0, 1, 2, 3, 4]], ["thal", "Thal code", 0, 3, 1, 3, [0, 1, 2, 3]]];
export function classify(input) {
  let sum=intercept;
  for(let i=0;i<schema.length;i++){
    const [key,title,low,high,step,,options]=schema[i],v=Number(input[key]);
    if(input[key]==null||String(input[key]).trim()===''||!Number.isFinite(v)||v<low||v>high||
       (step===1&&!Number.isInteger(v))||(options&&!options.includes(v))) throw Error('Check '+title+' ('+low+'–'+high+').');
    sum+=v*coeffs[i];
  }
  const p=1/(1+Math.exp(-sum));
  return {label:sum>0?1:0,scores:[{label:'Class 0',value:1-p},{label:'Class 1',value:p}],disclaimer:'These scores describe the dataset classes. They cannot estimate personal medical risk.'};
}
