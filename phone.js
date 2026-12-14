// 在电脑上只展示可交互的竖屏手机。真正的手机直接使用其原生状态栏和安全区域。
;(()=>{
  const outer=window.self===window.top
  const wide=()=>innerWidth>560&&!(navigator.maxTouchPoints>0&&matchMedia('(pointer: coarse)').matches&&innerWidth<780)
  const shell=outer&&wide()
  if(!outer){
    document.documentElement.classList.add('on-device')
    return
  }
  if(!shell){
    window.addEventListener('resize',()=>{if(wide()&&!matchMedia('(orientation: landscape) and (pointer: coarse)').matches) location.reload()})
    return
  }
  const src=Array.from(document.scripts).slice(0,-1).filter(s=>s.type!=='application/ld+json').map(s=>s.outerHTML).join('\n')
  const doc='<!doctype html><html class="on-device" lang="zh-CN"><head>'+document.head.innerHTML+'</head><body><div id="app"></div><dialog id="sheet" aria-labelledby="sheetTitle"></dialog><div id="toast" role="status" aria-live="polite"></div>'+src+'</body></html>'
  document.documentElement.classList.add('stage-view')
  document.body.innerHTML=`<div class="desk"><div class="case">
    <div class="key-up"></div><div class="key-down"></div><div class="key-side"></div>
    <div class="display">
      <iframe allow="fullscreen; geolocation 'self'" title="操场见手机原型"></iframe>
      <div class="status" aria-hidden="true">
        <b>18:32</b><span class="camera"></span>
        <svg viewBox="0 0 78 16" fill="currentColor">
          <rect x="0" y="9" width="3.4" height="5" rx="1"/><rect x="5" y="7" width="3.4" height="7" rx="1"/><rect x="10" y="4" width="3.4" height="10" rx="1"/><rect x="15" y="1.5" width="3.4" height="12.5" rx="1"/>
          <path d="M23 5Q32.5 -3 42 5L40 7.1Q32.5 .8 25 7.1ZM26.3 8.5Q32.5 3.4 38.7 8.5L36.6 10.7Q32.5 7.4 28.4 10.7ZM29.8 12Q32.5 9.7 35.2 12L32.5 15Z"/>
          <rect x="47" y="1.5" width="26" height="13" rx="4" fill="none" opacity=".58" stroke="currentColor"/><rect x="49" y="3.5" width="21" height="9" rx="2.4"/><path d="M74.5 5.5q4 2.5 0 5Z"/>
        </svg>
      </div>
      <div class="indicator"></div>
    </div>
  </div></div>`
  const frame=document.querySelector('iframe')
  frame.srcdoc=doc
  function layout(){
    if(!wide()){location.reload();return}
    const z=Math.min(1.3,(innerHeight-26)/890,(innerWidth-22)/428)
    document.querySelector('.case').style.transform='scale('+z+')'
  }
  addEventListener('resize',layout)
  layout()
})()
