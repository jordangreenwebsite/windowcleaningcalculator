// Stop generation when an approved guide lacks a distinct, local photographic cover.
import {guidePosts} from '../src/data/guide-posts.mjs';
import {statSync,existsSync} from 'node:fs';
const seen=new Map();
for(const p of guidePosts){
 if(!p.image||!p.imageAlt||!p.socialImage)throw new Error('Guide missing photo, alt or social image: '+p.slug);
 if(p.image!==p.socialImage)throw new Error('Use one verified photo for article, archive and social image: '+p.slug);
 if(!p.image.startsWith('/images/'))throw new Error('Photo must be optimised and hosted on the site: '+p.slug);
 const local='public'+p.image;
 if(!existsSync(local)||statSync(local).size<8000)throw new Error('Guide photo file missing: '+local);
 if(seen.has(p.image))throw new Error('Duplicate photo '+p.image+' for '+seen.get(p.image)+' and '+p.slug);
 seen.set(p.image,p.slug);
}
console.log('WCC_GUIDE_PHOTOS passed '+seen.size+' unique local guide cover photographs');
