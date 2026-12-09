(function(){
  'use strict';

  /* ===== 颜色 ===== */
  var COLORS = {
    amber : { cn:'暖橙', hex:'#DE8A46', light:'#F5CFA8' },
    indigo: { cn:'墨蓝', hex:'#3E5170', light:'#8FA2BE' },
    moss  : { cn:'苔绿', hex:'#6F8A57', light:'#B4C99A' },
    moon  : { cn:'月白', hex:'#E0D9C6', light:'#F8F5EC' },
    verm  : { cn:'赤红', hex:'#C0523A', light:'#E3957F' },
    dusk  : { cn:'暮紫', hex:'#7C5C86', light:'#BCA2C3' }
  };
  var ORDER = ['amber','indigo','moss','moon','verm','dusk'];

  /* ===== 六处场景 ===== */
  var SCENES = [
    {
      id:'door', ch:'门', tag:'门', kicker:'第一处',
      title:'雾里有一扇门',
      desc:'门没有把手，只有一圈被摸得发亮的地方。雾很薄，像有人在门后轻轻换气。',
      art:'radial-gradient(70% 80% at 28% 34%, rgba(226,214,196,.95) 0%, rgba(226,214,196,0) 62%),' +
          'radial-gradient(55% 62% at 74% 66%, rgba(120,110,96,.55) 0%, rgba(120,110,96,0) 66%),' +
          'linear-gradient(158deg,#F0EADC 0%,#DCD2C1 100%)',
      opts:[
        { t:'推开它，看后面是什么', c:'verm', w:2, echo:'你不太怕未知，怕的是在原地站太久。' },
        { t:'先贴上去听一会儿',   c:'indigo', w:2, echo:'动手之前，你总想知道里面有没有动静。' }
      ],
      spark:{ c:'dusk', w:1, x:76, y:22, echo:'门框上有一道很浅的刻痕，有人在这里量过自己的高度。' }
    },
    {
      id:'well', ch:'井', tag:'井', kicker:'第二处',
      title:'一口井，水很静',
      desc:'井沿是凉的。往下看，能看见一小块天，和一张不太清楚的脸。',
      art:'radial-gradient(58% 70% at 52% 46%, rgba(70,90,110,.62) 0%, rgba(70,90,110,0) 64%),' +
          'radial-gradient(40% 50% at 50% 44%, rgba(235,240,244,.8) 0%, rgba(235,240,244,0) 70%),' +
          'linear-gradient(170deg,#E9E4D6 0%,#C9C3B4 100%)',
      opts:[
        { t:'打一桶水上来',   c:'moss',   w:2, echo:'比起看，你更想真的碰到它。' },
        { t:'盯着水里的自己', c:'indigo', w:2, echo:'你看自己的时间，比看别人的时间长。' }
      ],
      spark:{ c:'amber', w:1, x:27, y:30, echo:'井绳磨出的毛边是暖黄色的，被很多只手握过。' }
    },
    {
      id:'lamp', ch:'灯', tag:'灯', kicker:'第三处',
      title:'一盏灯，天还亮着',
      desc:'灯没必要开着，但它还亮。屋里因此有一块地方，比别处温柔。',
      art:'radial-gradient(52% 60% at 62% 42%, rgba(248,224,182,.98) 0%, rgba(248,224,182,0) 60%),' +
          'radial-gradient(60% 60% at 24% 76%, rgba(120,96,70,.42) 0%, rgba(120,96,70,0) 68%),' +
          'linear-gradient(150deg,#F3ECDD 0%,#DED2BE 100%)',
      opts:[
        { t:'把灯挪到窗边',     c:'amber', w:2, echo:'你习惯先照亮别人要走的那段路。' },
        { t:'坐下来，让它照着', c:'moon',  w:2, echo:'你也需要一块不用做事的地方。' }
      ],
      spark:{ c:'dusk', w:1, x:80, y:70, echo:'灯罩上积了一层薄灰，光穿过它时带了点紫。' }
    },
    {
      id:'road', ch:'路', tag:'路', kicker:'第四处',
      title:'岔路，两条都通',
      desc:'一条被踩得很实，一条长了草。风从两条路上来，味道不一样。',
      art:'radial-gradient(42% 90% at 34% 92%, rgba(150,140,120,.6) 0%, rgba(150,140,120,0) 68%),' +
          'radial-gradient(38% 80% at 68% 96%, rgba(120,140,100,.55) 0%, rgba(120,140,100,0) 66%),' +
          'linear-gradient(176deg,#F2EEE1 0%,#DAD4C2 100%)',
      opts:[
        { t:'走人多的那条', c:'verm', w:2, echo:'你相信人多的方向总有它的道理。' },
        { t:'走长草的那条', c:'moss', w:2, echo:'你更愿意自己试一次，哪怕慢一点。' }
      ],
      spark:{ c:'indigo', w:1, x:18, y:72, echo:'车辙里积了一点水，映着天。很浅，但很完整。' }
    },
    {
      id:'rain', ch:'雨', tag:'雨', kicker:'第五处',
      title:'下雨了，你没有伞',
      desc:'雨不大，落在瓦上有声音。街上的人开始跑，很快又空了。',
      art:'repeating-linear-gradient(102deg, rgba(255,255,255,.32) 0px, rgba(255,255,255,.32) 1px, rgba(255,255,255,0) 1px, rgba(255,255,255,0) 9px),' +
          'radial-gradient(70% 60% at 50% 6%, rgba(120,130,145,.5) 0%, rgba(120,130,145,0) 64%),' +
          'linear-gradient(160deg,#DFE0DA 0%,#B9BAB2 100%)',
      opts:[
        { t:'站着淋一会儿',       c:'verm', w:2, echo:'有些事你不躲，你觉得躲开就少了点什么。' },
        { t:'退到屋檐下，看别人跑', c:'moon', w:2, echo:'你更愿意站在能看清的位置。' }
      ],
      spark:{ c:'dusk', w:1, x:66, y:24, echo:'檐边的雨水被灯照着，像一小串紫的光。' }
    },
    {
      id:'bridge', ch:'桥', tag:'桥', kicker:'第六处',
      title:'一座桥，两头都是岸',
      desc:'桥不长，走到中间能同时看见来处和去处。栏杆被太阳晒得温温的。',
      art:'radial-gradient(80% 34% at 50% 74%, rgba(140,128,110,.55) 0%, rgba(140,128,110,0) 66%),' +
          'radial-gradient(60% 40% at 50% 18%, rgba(246,236,214,.9) 0%, rgba(246,236,214,0) 68%),' +
          'linear-gradient(180deg,#F4EDDD 0%,#D7CFBD 62%,#C6BDAA 100%)',
      opts:[
        { t:'在桥中间停一下', c:'moon', w:2, echo:'你常在“已经走了”和“还没到”之间待着。' },
        { t:'一口气走到对岸', c:'moss', w:2, echo:'你不喜欢停在半路，到了才算数。' }
      ],
      spark:{ c:'amber', w:1, x:30, y:62, echo:'栏杆上有人放了一颗小石子，晒得很暖。' }
    }
  ];

  /* ===== 结局 ===== */
  var ENDS = {
    amber:{
      name:'灶火', cn:'暖橙', keys:['给温度','具体','被人需要'],
      body:'你身上有一股安顿人的力气。你不太讲道理，更愿意把事情做熟、做热、做实。跟你待在一起的人会慢慢觉得饿，觉得困，觉得可以放松。你的暖是往外走的，这让你被需要，也让你容易空。',
      line:'你的底色是暖的，但这份暖常常往外走。记得给自己也留一勺。'
    },
    indigo:{
      name:'深水', cn:'墨蓝', keys:['内里安静','想得深','慢热'],
      body:'你不急着回应世界，先在心里把它过一遍。表面看着平静，其实底下一直有暗流。你不太说，但你都记得。你的底色偏冷，却稳得很——很多人在慌的时候，会下意识看向你。',
      line:'不必为你的慢解释。那是你在往下扎根。'
    },
    moss:{
      name:'野径', cn:'苔绿', keys:['生长','韧性','不声张'],
      body:'你不争一时的显眼，更擅长在没人看见的时候往前挪一点。被踩过的地方，你也能自己长回来。你对“快”没有太大兴趣，你只在意有没有在长。这种底色不亮，但活得很久。',
      line:'你不必长得快，只要还在长。'
    },
    moon:{
      name:'留白', cn:'月白', keys:['边界','克制','清醒'],
      body:'你很珍惜“空”这个东西。不填满、不解释、不追问，是你保护自己的方式。别人可能觉得你淡，其实你只是把颜色留给了真正在意的那几件事。你的底色很浅，但不是没有颜色。',
      line:'你的淡不是空，是给重要的事留位置。'
    },
    verm:{
      name:'心跳', cn:'赤红', keys:['直觉','直接','先做了再说'],
      body:'你的判断常常先于语言出现。你容易热，也容易累。你不擅长绕，绕久了自己先难受。你是六种底色里最饱和的那一档，这说明你确实在很用力地活着——这不是缺点，是消耗比较大而已。',
      line:'热度是你的天赋，也是你要学着分配的东西。'
    },
    dusk:{
      name:'晚霞', cn:'暮紫', keys:['共存','敏感','有层次'],
      body:'你身上同时住着相反的东西：想靠近，也想退开；想被看见，也怕被看穿。这种矛盾在你这里不是毛病，是层次。你能同时理解两个立场，所以你说的话常常让人意外地安心。',
      line:'你不是矛盾，你是过渡本身。'
    },
    rainbow:{
      name:'全彩', cn:'虹', keys:['完整','流动','容纳'],
      body:'六种颜色你都摸过了。你不太被某一种情绪长期占住，能进也能出。这让你在人群里显得有点难以定义，也让你比别人更容易接住复杂的事。代价是，你偶尔会不知道自己“到底是谁”。',
      line:'你什么都是，所以你不必只是某一种。'
    }
  };

  /* ===== 状态 ===== */
  var state = { shards:[], visited:{}, sparks:{}, scene:null };
  function $(s){ return document.querySelector(s); }
  function el(tag, cls, txt){ var d=document.createElement(tag); if(cls) d.className=cls; if(txt!=null) d.appendChild(document.createTextNode(txt)); return d; }
  function show(id){
    var vs=document.querySelectorAll('.view');
    for(var i=0;i<vs.length;i++) vs[i].classList.remove('on');
    $(id).classList.add('on');
    window.scrollTo({top:0,behavior:'instant'});
  }

  /* ===== 开场 ===== */
  $('#go').addEventListener('click', function(){ buildMap(); show('#v-map'); });

  /* ===== 地图 ===== */
  var POS = {
    door:{x:18,y:16}, well:{x:60,y:9}, lamp:{x:80,y:40},
    road:{x:30,y:50}, rain:{x:64,y:70}, bridge:{x:20,y:86}
  };
  var LINKS = [['door','well'],['well','lamp'],['lamp','rain'],['rain','bridge'],['bridge','road'],['road','door']];

  function buildMap(){
    var map=$('#map'), svg=$('#lines');
    var old=map.querySelectorAll('.node');
    for(var i=0;i<old.length;i++) old[i].remove();
    svg.innerHTML='';
    LINKS.forEach(function(l){
      var a=POS[l[0]], b=POS[l[1]];
      var ln=document.createElementNS('http://www.w3.org/2000/svg','line');
      ln.setAttribute('x1',a.x+'%'); ln.setAttribute('y1',a.y+'%');
      ln.setAttribute('x2',b.x+'%'); ln.setAttribute('y2',b.y+'%');
      svg.appendChild(ln);
    });
    SCENES.forEach(function(sc){
      var n=el('div','node');
      n.style.left=POS[sc.id].x+'%';
      n.style.top=POS[sc.id].y+'%';
      n.setAttribute('data-id', sc.id);
      n.appendChild(el('span','ch',sc.ch));
      n.appendChild(el('span','tag', state.visited[sc.id] ? '已走过' : '未至'));
      n.appendChild(el('span','dot'));
      if(state.visited[sc.id]){
        n.classList.add('seen');
        n.style.background='linear-gradient(150deg,'+COLORS[state.visited[sc.id]].light+' 0%,'+COLORS[state.visited[sc.id]].hex+' 100%)';
        if(state.visited[sc.id]==='moon'){ n.querySelector('.ch').style.color='#5F5749'; }
        if(state.sparks[sc.id]) n.classList.add('hid');
      }
      n.addEventListener('click', function(){ openScene(sc.id); });
      map.appendChild(n);
    });
    refreshMap();
  }

  function refreshMap(){
    var n=Object.keys(state.visited).length;
    $('#cnt').textContent=n;
    $('#toMix').disabled = n<6;
    $('#maphint').textContent = n<6 ? '还有 '+(6-n)+' 处没有走过。' : '六处都走过了。可以调和了。';
    var box=$('#shards'); box.innerHTML='';
    state.shards.forEach(function(s){
      var d=el('span','shard');
      d.style.background=COLORS[s.c].hex;
      d.title=COLORS[s.c].cn;
      box.appendChild(d);
    });
  }

  /* ===== 场景 ===== */
  function openScene(id){
    var sc=null;
    for(var i=0;i<SCENES.length;i++) if(SCENES[i].id===id) sc=SCENES[i];
    if(!sc) return;
    state.scene=sc;
    $('#s-kicker').textContent = sc.kicker + (state.visited[id] ? ' · 又来了一次' : '');
    $('#s-title').textContent = sc.title;
    $('#s-desc').textContent = sc.desc;
    var art=$('#art'); art.style.background=sc.art; art.innerHTML='';

    if(!state.sparks[id]){
      var sp=el('span','spark');
      sp.style.left=sc.spark.x+'%'; sp.style.top=sc.spark.y+'%';
      sp.addEventListener('click', function(ev){
        ev.stopPropagation();
        sp.classList.add('got');
        state.sparks[id]=true;
        addShard(sc.spark.c, sc.spark.w, id);
        $('#s-echo').innerHTML='';
        var box=el('div','echo', sc.spark.echo);
        $('#s-echo').appendChild(box);
        var tip=el('p','echotip','你看见了一处细节。');
        $('#s-echo').appendChild(tip);
      });
      art.appendChild(sp);
    }

    var opts=$('#opts'); opts.innerHTML='';
    $('#s-echo').innerHTML='';

    if(state.visited[id]){
      var d=el('p','small muted','这里你已经做过选择了。');
      opts.appendChild(d);
      var again=el('button','btn','再想一次');
      again.style.marginTop='18px';
      again.addEventListener('click', function(){
        state.visited[id]=null;
        delete state.visited[id];
        state.shards = state.shards.filter(function(s){ return s.from!==id; });
        openScene(id);
      });
      opts.appendChild(again);
    }else{
      sc.opts.forEach(function(o,i){
        var b=el('button','opt');
        b.appendChild(el('span','idx','0'+(i+1)));
        b.appendChild(el('span','txt',o.t));
        b.addEventListener('click', function(){ choose(sc,o); });
        opts.appendChild(b);
      });
    }
    show('#v-scene');
  }

  function choose(sc,opt){
    state.visited[sc.id]=opt.c;
    addShard(opt.c,opt.w,sc.id);
    var btns=document.querySelectorAll('.opt');
    for(var i=0;i<btns.length;i++) btns[i].setAttribute('disabled','disabled');
    var box=$('#s-echo'); box.innerHTML='';
    box.appendChild(el('div','echo',opt.echo));
    box.appendChild(el('p','echotip','得到一片'+COLORS[opt.c].cn+'。'));
    setTimeout(function(){ buildMap(); show('#v-map'); }, 1900);
  }

  function addShard(c,w,from){
    state.shards.push({c:c,w:w,from:from});
    refreshMap();
    if(state.visited[from]){ buildMap(); }
  }

  $('#back').addEventListener('click', function(){ buildMap(); show('#v-map'); });

  /* ===== 调和 ===== */
  $('#toMix').addEventListener('click', function(){
    var bowl=$('#bowl'); bowl.innerHTML='';
    var n=state.shards.length;
    state.shards.forEach(function(s,i){
      var ang = -90 + i*(360/Math.max(n,1));
      var r=88;
      var d=el('span','drop');
      d.style.background='radial-gradient(circle at 35% 30%,'+COLORS[s.c].light+','+COLORS[s.c].hex+')';
      d.style.transform='translate('+(Math.cos(ang*Math.PI/180)*r).toFixed(1)+'px,'+(Math.sin(ang*Math.PI/180)*r).toFixed(1)+'px)';
      d.style.transitionDelay=(i*0.05)+'s';
      bowl.appendChild(d);
    });
    show('#v-mix');
  });

  $('#stir').addEventListener('click', function(){
    var bowl=$('#bowl');
    var st=$('#stir');
    if(bowl.classList.contains('merging')) return;
    st.setAttribute('disabled','disabled');
    bowl.classList.add('merging');
    setTimeout(function(){ bowl.classList.add('done'); }, 1150);
    setTimeout(function(){ $('#flash').classList.add('on'); }, 1350);
    setTimeout(function(){
      renderResult();
      show('#v-result');
      $('#flash').classList.remove('on');
      bowl.classList.remove('merging','done');
      st.removeAttribute('disabled');
    }, 1900);
  });

  /* ===== 结果 ===== */
  function pickEnding(){
    var s={}, cnt={}, last={};
    ORDER.forEach(function(k){ s[k]=0; cnt[k]=0; last[k]=-1; });
    state.shards.forEach(function(sh,i){ s[sh.c]+=sh.w; cnt[sh.c]++; last[sh.c]=i; });
    var present=0;
    ORDER.forEach(function(k){ if(s[k]>0) present++; });
    if(present===6) return 'rainbow';
    var sorted=ORDER.slice().sort(function(a,b){
      return (s[b]-s[a]) || (cnt[b]-cnt[a]) || (last[b]-last[a]);
    });
    return sorted[0];
  }

  function renderResult(){
    var key=pickEnding();
    var e=ENDS[key];
    var sw=$('#swatch');
    if(key==='rainbow'){
      sw.style.background='conic-gradient(from 210deg,#DE8A46,#C0523A,#7C5C86,#3E5170,#6F8A57,#E0D9C6,#DE8A46)';
    }else{
      sw.style.background='linear-gradient(150deg,'+COLORS[key].light+' 0%,'+COLORS[key].hex+' 58%,'+COLORS[key].hex+' 100%)';
    }

    $('#res-head').innerHTML='';
    var nm=el('div','res-name',e.name);
    var sub=el('div','res-sub','底色 · '+e.cn);
    $('#res-head').appendChild(nm);
    $('#res-head').appendChild(sub);

    $('#res-keys').innerHTML='';
    e.keys.forEach(function(k){ $('#res-keys').appendChild(el('span','key',k)); });

    $('#res-body').textContent=e.body;
    $('#res-line').textContent=e.line;

    var s={};
    ORDER.forEach(function(k){ s[k]=0; });
    state.shards.forEach(function(sh){ s[sh.c]+=sh.w; });
    var max=1; ORDER.forEach(function(k){ if(s[k]>max) max=s[k]; });
    var bars=$('#res-bars'); bars.innerHTML='';
    ORDER.slice().sort(function(a,b){ return s[b]-s[a]; }).forEach(function(k){
      var row=el('div','bar');
      row.appendChild(el('span','nm',COLORS[k].cn));
      var tk=el('span','tk'), fl=el('span','fl');
      fl.style.background=COLORS[k].hex;
      fl.style.width='0%';
      tk.appendChild(fl); row.appendChild(tk);
      row.appendChild(el('span','vl',String(s[k])));
      bars.appendChild(row);
      setTimeout(function(){ fl.style.width=Math.round(s[k]/max*100)+'%'; }, 80);
    });

    var hid=0;
    SCENES.forEach(function(sc){ if(state.sparks[sc.id]) hid++; });
    var got=Object.keys(state.visited).length;
    var note='你走了 '+got+' 处，看见 '+hid+' 处细节。';
    if(key!=='rainbow'){
      note += '六处里，还有些东西没被看见——下次试着点点画面里那点微光。';
    }else{
      note += '六种颜色你都摸到了。这个结果不太常见。';
    }
    $('#res-note').textContent=note;
  }

  $('#redo').addEventListener('click', function(){
    state={shards:[],visited:{},sparks:{},scene:null};
    buildMap();
    show('#v-map');
  });
  $('#seeMap').addEventListener('click', function(){ buildMap(); show('#v-map'); });

})();
