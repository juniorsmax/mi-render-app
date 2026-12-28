import{Cr as e,St as t,Un as n,v,wr as i,y as a}from"./three.core-BY9L7rMw.js";var o=class{parse(o){let s=``,c=0,l=0,u=0,d=new i,f=new v,p=new i,m=new e,h=[];return o.traverse(function(e){e.isMesh===!0&&function(e){let n=0,v=0,i=0,a=e.geometry,o=new t,f=a.getAttribute(`position`),g=a.getAttribute(`normal`),_=a.getAttribute(`uv`),r=a.getIndex();if(s+=`o `+e.name+`
`,e.material&&e.material.name&&(s+=`usemtl `+e.material.name+`
`),f!==void 0)for(let t=0,v=f.count;t<v;t++,n++)d.fromBufferAttribute(f,t),d.applyMatrix4(e.matrixWorld),s+=`v `+d.x+` `+d.y+` `+d.z+`
`;if(_!==void 0)for(let e=0,t=_.count;e<t;e++,i++)m.fromBufferAttribute(_,e),s+=`vt `+m.x+` `+m.y+`
`;if(g!==void 0){o.getNormalMatrix(e.matrixWorld);for(let e=0,t=g.count;e<t;e++,v++)p.fromBufferAttribute(g,e),p.applyMatrix3(o).normalize(),s+=`vn `+p.x+` `+p.y+` `+p.z+`
`}if(r!==null)for(let e=0,t=r.count;e<t;e+=3){for(let t=0;t<3;t++){let n=r.getX(e+t)+1;h[t]=c+n+(g||_?`/`+(_?l+n:``)+(g?`/`+(u+n):``):``)}s+=`f `+h.join(` `)+`
`}else for(let e=0,t=f.count;e<t;e+=3){for(let t=0;t<3;t++){let n=e+t+1;h[t]=c+n+(g||_?`/`+(_?l+n:``)+(g?`/`+(u+n):``):``)}s+=`f `+h.join(` `)+`
`}c+=n,l+=i,u+=v}(e),e.isLine===!0&&function(e){let t=0,n=e.geometry,v=e.type,i=n.getAttribute(`position`);if(s+=`o `+e.name+`
`,i!==void 0)for(let n=0,v=i.count;n<v;n++,t++)d.fromBufferAttribute(i,n),d.applyMatrix4(e.matrixWorld),s+=`v `+d.x+` `+d.y+` `+d.z+`
`;if(v===`Line`){s+=`l `;for(let e=1,t=i.count;e<=t;e++)s+=c+e+` `;s+=`
`}if(v===`LineSegments`)for(let e=1,t=e+1,n=i.count;e<n;e+=2,t=e+1)s+=`l `+(c+e)+` `+(c+t)+`
`;c+=t}(e),e.isPoints===!0&&function(e){let t=0,v=e.geometry,i=v.getAttribute(`position`),o=v.getAttribute(`color`);if(s+=`o `+e.name+`
`,i!==void 0){for(let v=0,c=i.count;v<c;v++,t++)d.fromBufferAttribute(i,v),d.applyMatrix4(e.matrixWorld),s+=`v `+d.x+` `+d.y+` `+d.z,o!==void 0&&(f.fromBufferAttribute(o,v),a.workingToColorSpace(f,n),s+=` `+f.r+` `+f.g+` `+f.b),s+=`
`;s+=`p `;for(let e=1,t=i.count;e<=t;e++)s+=c+e+` `;s+=`
`}c+=t}(e)}),s}};export{o as OBJExporter};