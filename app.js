import {simulate} from './model.js';
import {setup, metrics, fmt, plane, css, series} from './lab.js';

setup({
  id:'ecology', interval:65,
  controls:[['seed','Random seed',1,100000,1,312],['regrowth','Resource growth / tick',.006,.08,.001,.024],
    ['mutation','Mutation amplitude',0,1,.02,.36],['stress','Drought intensity',0,1,.05,.75]]
}, values => {
  const experiment = simulate(values);
  const control = simulate({...values,stress:0});
  const csv = experiment.history.map((row,i)=>({...row,controlPopulation:control.history[i].population,
    controlMeanTrait:control.history[i].meanTrait}));
  return {...experiment, control, csv, frames:180};
}, (result, {step}) => {
  const current = result.history[step];
  const snapshot = result.snapshots[step];
  metrics([['Population / stress',current.population],['Population / control',result.control.history[step].population],
    ['Mean exploration',fmt(current.meanTrait,3)]]);
  const {ctx,width,height} = plane(document.querySelector('#a'),1,0,1,0,{unframed:true});
  const size = Math.min(width / result.width, height / result.height);
  const x = (width - result.width*size)/2;
  const y = (height - result.height*size)/2;
  snapshot.grid.forEach((level,i)=>{
    ctx.fillStyle = 'rgba(137,174,78,' + (.07+level*.43) + ')';
    ctx.fillRect(x+(i%result.width)*size,y+Math.floor(i/result.width)*size,size+.3,size+.3);
  });
  for (const [col,row,trait] of snapshot.agents) {
    ctx.fillStyle = trait > .5 ? css('other') : css('accent');
    ctx.beginPath();ctx.arc(x+(col+.5)*size,y+(row+.5)*size,Math.max(1.35,size*.28),0,2*Math.PI);ctx.fill();
  }
  const cap = Math.max(...result.csv.map(row=>Math.max(row.population,row.controlPopulation)));
  const chart = series(document.querySelector('#b'), result.csv,
    [['population','accent'],['controlPopulation','other']], [0,Math.ceil(cap/40)*40]);
  chart.line([[step,0],[step,Math.ceil(cap/40)*40]],css('muted'),1);
});
