(() => {
  const total=12;
  const circumference=2*Math.PI*51;
  const basicMenu=document.getElementById("basicMenu");
  const premiumMenu=document.getElementById("premiumMenu");
  const controls=document.getElementById("controls");
  const slider=document.getElementById("doneSlider");
  const sliderOutput=document.getElementById("sliderOutput");
  let completed=9;

  function updateWidgets(value,animate=true){
    completed=Math.max(0,Math.min(total,Number(value)||0));
    const percent=Math.round(completed/total*100);
    const basicDone=Math.round(percent/100*4);
    const basicPercent=Math.round(basicDone/4*100);
    document.getElementById("basicPercent").textContent=`${basicPercent}%`;
    document.getElementById("basicBar").style.width=`${basicPercent}%`;
    document.getElementById("basicTasks").textContent=`${basicDone} of 4 tasks completed`;
    document.getElementById("premiumPercent").textContent=`${percent}%`;
    document.getElementById("premiumTaskCount").textContent=`${completed} / ${total}`;
    document.getElementById("doneTasks").textContent=String(completed);
    document.getElementById("totalTasks").textContent=String(total);
    document.getElementById("circleProgress").style.strokeDasharray=String(circumference);
    document.getElementById("circleProgress").style.strokeDashoffset=String(circumference*(1-completed/total));
    document.querySelector(".circle-chart").setAttribute("aria-label",`${percent} percent complete`);
    slider.value=String(completed);
    sliderOutput.textContent=String(completed);
  }

  function openControls(){
    controls.hidden=false;
    slider.value=String(completed);
    sliderOutput.textContent=String(completed);
    controls.scrollIntoView({behavior:"smooth",block:"center"});
  }
  function closeMenus(){
    basicMenu.classList.remove("open");
    premiumMenu.classList.remove("open");
    document.querySelector(".premium-dots").setAttribute("aria-expanded","false");
  }
  document.querySelector(".dots-btn").addEventListener("click",()=>{
    premiumMenu.classList.remove("open");
    basicMenu.classList.toggle("open");
  });
  document.querySelector(".premium-dots").addEventListener("click",event=>{
    basicMenu.classList.remove("open");
    const opened=premiumMenu.classList.toggle("open");
    event.currentTarget.setAttribute("aria-expanded",String(opened));
  });
  document.querySelectorAll("[data-basic]").forEach(button=>button.addEventListener("click",()=>{
    updateWidgets(button.dataset.basic==="reset"?0:Math.min(total,completed+1));
    closeMenus();
  }));
  document.querySelectorAll("[data-premium]").forEach(button=>button.addEventListener("click",()=>{
    updateWidgets(button.dataset.premium==="reset"?0:Math.min(total,completed+1));
    closeMenus();
  }));
  document.addEventListener("pointerdown",event=>{
    if(!event.target.closest(".basic-card")&&!event.target.closest(".premium-card"))closeMenus();
  });
  document.addEventListener("keydown",event=>{if(event.key==="Escape"){closeMenus();controls.hidden=true;}});
  slider.addEventListener("input",()=>{sliderOutput.textContent=slider.value;});
  document.getElementById("applyProgress").addEventListener("click",()=>{
    updateWidgets(slider.value);
    controls.hidden=true;
  });
  document.getElementById("resetProgress").addEventListener("click",()=>{
    slider.value="9";sliderOutput.textContent="9";updateWidgets(9);controls.hidden=true;
  });
  document.getElementById("closeControls").addEventListener("click",()=>{controls.hidden=true;});
  updateWidgets(9,false);
})();
