import {useEffect, useRef, useState} from 'react'

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches

export function Cord(){
  const [night,setNight] = useState(()=>{try{return localStorage.getItem('night')==='yes'}catch{return false}})
  const start = useRef<number|null>(null)
  useEffect(()=>{
    document.documentElement.classList.toggle('night',night)
    try{localStorage.setItem('night',night?'yes':'no')}catch{}
  },[night])
  return <button className="cord" aria-label="Dark mode" aria-pressed={night} title="Pull or tap to switch theme"
    onPointerDown={e=>{start.current=e.clientY;e.currentTarget.setPointerCapture(e.pointerId)}}
    onPointerMove={e=>{
      if(start.current!==null)e.currentTarget.style.setProperty('--pull',Math.min(45,Math.max(0,e.clientY-start.current))+'px')
    }}
    onLostPointerCapture={e=>{start.current=null;e.currentTarget.style.removeProperty('--pull')}}
    onClick={e=>{
      setNight(v=>!v)
      if(!reduced())e.currentTarget.animate({transform:['translateY(10px)','rotate(-9deg)','rotate(5deg)','rotate(-2deg)','none']},{duration:640,easing:'ease-out'})
    }}><span/></button>
}

export function Effects(){
  useEffect(()=>{
    const disposers: (()=>void)[]=[]
    document.querySelectorAll<HTMLElement>('#top,#about,#contact').forEach(section=>{
      const canvas=document.createElement('canvas')
      canvas.className='silk'
      canvas.setAttribute('aria-hidden','true')
      const ctx=canvas.getContext('2d')
      if(!ctx)return
      section.append(canvas)
      canvas.width=340
      canvas.height=170
      const frame=ctx.createImageData(canvas.width,canvas.height)
      let x=0,y=0,tx=0,ty=0,raf=0,last=-100
      function paint(time:number){
        if(!reduced())raf=requestAnimationFrame(paint)
        if(time-last<55)return
        last=time
        x+=(tx-x)*.09
        y+=(ty-y)*.09
        const t=time*.00032
        for(let j=0,k=0;j<170;j++){
          const v=j/170
          const bend=1.6*Math.sin(4*v+t)+y
          for(let i=0;i<340;i++){
            const u=i/340
            const a=9*u+5*v+bend+x+1.4*Math.sin(4*u-3*v+t)
            const f=Math.sin(a+.72*Math.sin(a+t*.6))+.33*Math.cos(2*a-1.2)
            const light=f>0?255:40
            frame.data[k++]=light
            frame.data[k++]=light
            frame.data[k++]=light
            frame.data[k++]=Math.abs(f)*(f>0?85:21)
          }
        }
        ctx!.putImageData(frame,0,0)
      }
      const move=(e:PointerEvent)=>{
        const b=section.getBoundingClientRect()
        tx=(e.clientX-b.left)/b.width-.5
        ty=(e.clientY-b.top)/b.height-.5
      }
      const io=new IntersectionObserver(([entry])=>{
        cancelAnimationFrame(raf)
        if(entry.isIntersecting){last=-100;paint(performance.now())}
      })
      io.observe(section)
      section.addEventListener('pointermove',move)
      disposers.push(()=>{io.disconnect();cancelAnimationFrame(raf);canvas.remove();section.removeEventListener('pointermove',move)})
    })
    return ()=>disposers.forEach(fn=>fn())
  },[])
  return null
}

export function ripple(area:HTMLElement,x:number,y:number){
  if(reduced())return
  const rect=area.getBoundingClientRect()
  const ring=document.createElement('i')
  ring.className='ripple'
  ring.style.left=x-rect.left+'px'
  ring.style.top=y-rect.top+'px'
  area.append(ring)
  ring.animate([{transform:'scale(.06)',opacity:.9},{transform:'scale(1)',opacity:0}],{duration:1050,easing:'ease-out'}).onfinish=()=>ring.remove()
}

export function shatter(card:HTMLElement){
  if(reduced()||card.querySelector('.glass'))return
  const pane=document.createElement('span')
  pane.className='glass'
  pane.setAttribute('aria-hidden','true')
  card.append(pane)
  const edge=[[0,0],[32,0],[59,0],[100,0],[100,38],[100,79],[100,100],[65,100],[25,100],[0,100],[0,55]]
  edge.forEach(([a,b],i)=>{
    const [c,d]=edge[(i+1)%edge.length]
    const shard=document.createElement('i')
    shard.style.clipPath='polygon(53% 44%,'+a+'% '+b+'%,'+c+'% '+d+'%)'
    pane.append(shard)
    const dx=((a+c)/2-53)*.32,dy=((b+d)/2-44)*.32
    shard.animate([{transform:'none',opacity:0},{opacity:1,transform:'translate('+dx+'px,'+dy+'px) rotate('+(i%2?4:-4)+'deg)',offset:.38},{transform:'none',opacity:0}],{duration:670,easing:'ease-out'})
  })
  setTimeout(()=>pane.remove(),700)
}
