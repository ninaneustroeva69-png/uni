const transport=document.querySelector('#transport');
const volume=document.querySelector('#volume');
const pallets=document.querySelector('#pallets');
const weight=document.querySelector('#weight');
const vehicle=document.querySelector('#vehicle');
const loadText=document.querySelector('#loadText');
const recommendation=document.querySelector('#recommendation');
function updateCalc(){
  const type=transport.value;
  vehicle.className=`vehicle ${type}`;
  const cap={auto:82,container:76,air:18,rail:76}[type];
  const load=Math.min(100,Math.round((Number(volume.value||0)/cap)*100));
  vehicle.querySelector('span').style.width=`${Math.max(load,6)}%`;
  loadText.textContent=`${load}% загрузки · ${pallets.value||0} паллет · ${volume.value||0} м³`;
  const w=Number(weight.value||0);
  let text='Рекомендуем запросить расчет у менеджера: есть нюансы по маршруту и документам.';
  if(type==='air'&&(w>500||Number(volume.value)>3)) text='Авиа возможна, но экономически может быть нецелесообразна — сравним с авто/мультимодальной схемой.';
  else if(load<35&&type==='auto') text='Для такого объема чаще выгоднее догруз или сборная перевозка, а не отдельная фура.';
  else if(type==='container'&&load>70) text='Контейнер выглядит рационально: высокая загрузка и предсказуемая экономика.';
  else if(type==='rail') text='Ж/Д стоит рассмотреть для стабильного графика, контейнерных партий и дальних плеч.';
  recommendation.textContent=text;
}
['input','change'].forEach(e=>document.querySelector('#calcForm').addEventListener(e,updateCalc));
updateCalc();
