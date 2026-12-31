const t=require('node:test'),a=require('node:assert'),_=require('lodash');
t('chunk',()=>a.deepEqual(_.chunk([1,2,3],2),[[1,2],[3]]));
