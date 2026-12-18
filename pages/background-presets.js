// Each palette lists paper, two pigments and a highlight. The shared renderer
// interpolates these colors when the theme changes, including in previews.
const scenes = {
  ridge: {
    name: "远岫",
    light: ["#f6f4eb", "#8eb9af", "#477f88", "#efaa78"],
    dark: ["#101821", "#265163", "#398789", "#efae83"],
    paint: `
      vec2 sun = (uv - vec2(.76,.73)) * vec2(u_res.x/u_res.y,1.);
      float d = length(sun);
      col = mix(col,u_c3,.26*exp(-6.*d)+.62*(1.-smoothstep(.066,.069,d)));
      for(int i=0;i<4;i++){
        float j = float(i);
        float x = uv.x*5. + 7.*j + .15*sin(t+j);
        float y = .51 + .5*abs(uv.x-.55) - .119*j
                + .21*(noise(vec2(x, j))-.5) + .05*noise(vec2(4.*x,j));
        float depth = y-uv.y;
        float ink = smoothstep(-.009,.006,depth)*exp(-6.*max(depth,0.));
        col = mix(col,mix(u_c1,u_c2,j/3.),ink*.79);
      }`,
  },
  pleat: {
    name: "折光",
    light: ["#f8f3ee", "#b2a3e7", "#82bde2", "#ffb38d"],
    dark: ["#151424", "#7356ae", "#336ba6", "#ed907b"],
    paint: `
      float x = uv.x + .32*uv.y + .055*sin(uv.y*4.+t);
      col = mix(col,u_c3,.68*smoothstep(.55,1.2,x)*uv.y);
      for(int i=0;i<7;i++){
        float j = float(i);
        float fold = x-.15-j*.163-.056*sin(t+j*.83+uv.y*2.);
        float edge = smoothstep(-.005,.003,fold)*exp(-14.*abs(fold));
        col = mix(col,mix(u_c1,u_c2,j/6.),edge*(.3+.57*abs(2.*uv.x-1.)));
      }`,
  },
  tide: {
    name: "潮汐",
    light: ["#eff7f5", "#84d7cd", "#5089c4", "#ffffff"],
    dark: ["#091823", "#108483", "#285798", "#85e6de"],
    paint: `
      float y = uv.y-.65-.17*sin(uv.x*5.+t)-.09*cos(uv.x*7.-t);
      col = mix(col,u_c1,smoothstep(-.25,.32,y));
      col = mix(col,u_c2,.84*smoothstep(-.08,.36,y+.09*sin(uv.x*8.+t)));
      float crest = y+.05*sin(uv.x*9.+t*1.6);
      col = mix(col,u_c3,.55*exp(-24.*abs(crest)));
      col = mix(col,u_c3,.32*exp(-120.*abs(crest+.038))); `,
  },
  halo: {
    name: "花信",
    light: ["#faf4eb", "#ec9d93", "#b29acb", "#f9c578"],
    dark: ["#211c2a", "#985468", "#64518b", "#b27653"],
    paint: `
      vec2 p=uv;
      float pulp=noise(uv*56.)-.5;
      p+=.13*vec2(noise(uv*4.),noise(uv*5.+7.))+.016*pulp;
      float wash=noise(p*8.)*.18+noise(p*22.)*.055;
      float petal=p.x+.39*(1.-p.y)-wash;
      float lilac=1.-p.x+.42*p.y-wash;
      col=mix(col,u_c1,.67*(1.-smoothstep(-.07,.53,petal)));
      col=mix(col,u_c3,.53*(1.-smoothstep(.05,.47,p.x+.43*p.y-wash)));
      col=mix(col,u_c2,.72*(1.-smoothstep(-.08,.53,lilac)));
      col=mix(col,u_c1,.38*(1.-smoothstep(.02,.35,1.-p.x+.34*(1.-p.y)-wash)));
      col+=.018*pulp;`,
  },
  grove: {
    name: "竹影",
    light: ["#f7f5e9", "#acc998", "#5a9784", "#fbd897"],
    dark: ["#0f1d1b", "#396855", "#258279", "#d7b678"],
    paint: `
      float x = uv.x-.23*uv.y;
      float breeze = .035*sin(3.*uv.y+t);
      float mist = noise(vec2(x*4.+breeze,.7*uv.y+.12*t));
      float edge = smoothstep(.02,.55,abs(uv.x-.5));
      col = mix(col,u_c3,.58*uv.y*(1.-edge));
      col = mix(col,u_c1,edge*(.42+.55*mist));
      float stems = noise(vec2(21.*(x+breeze),uv.y*1.8));
      col = mix(col,u_c2,edge*smoothstep(.25,.88,stems)*.83);`,
  },
  fault: {
    name: "断版",
    light: ["#f4efdf", "#ff3210", "#171620", "#2546ec"],
    dark: ["#15141c", "#ff4522", "#e9dfcd", "#475bff"],
    paint: `
      float x=uv.x, y=uv.y;
      float slip=.018*sin(t);
      float tear=.024*noise(vec2(y*31.,4.))+.011*noise(vec2(y*162.,7.));
      float cut=x+.27*y-.51-slip;
      col=mix(col,u_c1,1.-smoothstep(tear,tear+.002,cut));
      float a=x-.89*y+.36;
      if(a>.09 && a<.23 && x<.37+slip) col=u_c2;
      if(abs(a-.264)<.006 && x<.37+slip) col=u_c2;
      float b=y-.58*x+.18+slip;
      if(x>.62-tear && b<.13) col=u_c3;
      if(b>.155 && b<.197 && x>.42) col=u_c2;
      if(abs(cut+.09)<.0016 || abs(y-.38)<.0016) col=mix(col,u_c2,.75);
      col+=.07*(hash(gl_FragCoord.yx)-.5);`,
  },
  mercury: {
    name: "檐影",
    light: ["#e8eef0", "#8da6b9", "#617f99", "#fff3db"],
    dark: ["#151e29", "#30445c", "#486380", "#8f8276"],
    paint: `
      float x=uv.x, y=uv.y;
      float wall=x+.09*y;
      float light=y-.83*x;
      float blur=.014+.064*x;
      col=mix(col,u_c3,.66*smoothstep(-.16,.7,light));
      col=mix(col,u_c1,.60*(1.-smoothstep(-blur,blur,light+.34)));
      float recess=1.-smoothstep(.235,.237,wall);
      vec3 shade=mix(u_c2,u_c1,.35+.64*y);
      float beam=smoothstep(.32-blur,.32+blur,light)-smoothstep(.65-blur,.65+blur,light);
      shade=mix(shade,u_bg,.57*beam);
      col=mix(col,shade,.78*recess);
      float roof=y+.59*x;
      col=mix(col,u_c1,.48*smoothstep(1.27,1.32,roof));
      col+=.022*(noise(uv*vec2(176.,100.))-.5);`,
  },
  sumi: {
    name: "狂草",
    light: ["#f4f0e6", "#100f10", "#69655e", "#cb2716"],
    dark: ["#161615", "#ebe6d8", "#8f887d", "#ff4824"],
    paint: `
      float x=uv.x, y=uv.y;
      float wind=.013*sin(.6*t);
      float fiber=noise(uv*vec2(136.,79.));
      col=mix(col,u_c2,.21*smoothstep(.36,.8,noise(uv*3.+wind)));
      for(int i=0;i<3;i++){
        float j=float(i);
        float path=i==0 ? .38+1.55*x-.98*x*x : (i==1 ? -.32+1.52*x+.17*sin(6.*x) : .11+.61*x-.45*x*x);
        float w=i==0 ? .24-.31*x : (i==1 ? .04+.23*x : .03+.16*x);
        float end=i==0 ? .72-x : (i==1 ? .78-x : x-.23);
        float v=(y-path-wind*j)/max(.012,w);
        float hair=noise(vec2(x*6.,v*53.));
        float wash=noise(vec2(x*13.,v*5.));
        float edge=abs(v)+.3*fiber+.48*hair+.5*wash;
        float ink=(1.-smoothstep(1.18,1.46,edge))*smoothstep(0.,.18,end+.12*(hair-.6));
        col=mix(col,u_c1,ink*(.8+.2*wash));
      }
      col+=.052*(hash(gl_FragCoord.yx)-.5);`,
  },
  transit: {
    name: "夜驰",
    light: ["#ffe2bd", "#00364b", "#fd3611", "#fff8d9"],
    dark: ["#171227", "#004251", "#fc183b", "#ffc677"],
    paint: `
      float x=uv.x, y=uv.y+.13*x-.06*x*x;
      float pan=x+t*.23;
      float streak=noise(vec2(pan*2.,y*38.));
      float fog=noise(vec2(pan*1.6,y*4.));
      col=mix(col,u_c1,smoothstep(.22,.76,y+.55*fog-.29+.05*streak));
      col=mix(col,u_c1,.88*(1.-smoothstep(.05,.42,y)));
      float glow=exp(-abs(y-.39)*7.);
      col=mix(col,u_c2,glow*(.5+.5*sin(4.*pan+1.)));
      for(int i=0;i<6;i++){
        float j=float(i);
        float d=abs(y-.33-.021*j-.034*sin(j*12.));
        float band=noise(vec2(pan*2.8+j*.72,j));
        float width=.004+.035*band*band;
        float light=exp(-d/width)*smoothstep(.21,.64,band);
        col=mix(col,i==4||i==0 ? u_c3 : u_c2,light);
      }
      col=mix(col,u_c1,.83*smoothstep(.74,.95,noise(vec2(pan*5.+y*.3,.7)))*smoothstep(.43,.6,y));
      col+=.13*(hash(gl_FragCoord.yx)-.5);`,
  },
  vertex: {
    // Keep the stored ID for fixed selections and random pools.
    name: "叠笺",
    light: ["#f5f1e8", "#7ca6a0", "#40747b", "#dda47c"],
    dark: ["#141d22", "#32585b", "#548483", "#a86e51"],
    paint: `
      float x=uv.x, y=uv.y;
      float fiber=noise(uv*vec2(44.,92.))-.5;
      float edge=.008*fiber+.002*(noise(uv*320.)-.5);
      float left=.07+.27*y*y-x+edge;
      float right=x-.73-.22*y+.07*sin(4.*y)+edge;
      float fold=.14+.22*y-x-.12*sin(3.1*y)-edge;
      float tip=x-.99+.15*y-.04*sin(4.*y)-edge;
      col=mix(col,u_c1,.28*exp(-4.*x));
      col=mix(col,u_c1,.56*smoothstep(-.002,.002,left));
      col=mix(col,u_c2,.54*smoothstep(-.002,.002,fold));
      col=mix(col,u_c3,.48*smoothstep(-.002,.002,right));
      col=mix(col,u_c3,.56*smoothstep(-.002,.002,tip));
      col+=.035*fiber+.032*exp(-95.*abs(left));`,
  },
};

export const presetNames = {};
export const presetShaders = {};
export const presetColors = { light: {}, dark: {} };
for (const [id, scene] of Object.entries(scenes)) {
  presetNames[id] = scene.name;
  for (const theme of ["light", "dark"]) {
    const [bg, ...c] = scene[theme].map((hex) =>
      hex
        .slice(1)
        .match(/../g)
        .map((channel) => parseInt(channel, 16) / 255),
    );
    presetColors[theme][id] = { bg, c };
  }
  presetShaders[id] = `
    void main(){
      vec2 uv = gl_FragCoord.xy/u_res;
      // Keep the same composition as the original preview in every render.
      const float t = 1.82;
      vec3 col = u_bg;
      ${scene.paint}
      float grain = hash(floor(gl_FragCoord.xy))-.5;
      gl_FragColor = vec4(col+grain*.027,1.);
    }`;
}
