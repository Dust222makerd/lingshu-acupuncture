import type { Acupoint } from '@/types'

export const acupoints: Acupoint[] = [
  // 手太阴肺经 LU
  {
    id: 'lu1',
    name: '中府',
    pinyin: 'Zhōng Fǔ',
    code: 'LU1',
    meridianId: 'lu',
    meridianName: '手太阴肺经',
    position: { x: -0.45, y: 1.8, z: 0.15 },
    location: '在胸前壁外上方，云门下1寸，平第一肋间隙，距前正中线6寸。',
    indications: ['咳嗽', '气喘', '胸中烦闷', '肩背痛', '腹胀', '浮肿'],
    compatibility: [
      '配肺俞，为俞募穴配穴法，有疏风解表，宣肺止咳的作用，主治外感咳嗽。',
      '配复溜，有生津润燥的作用，主治肺燥热咳嗽。',
      '配意舍，有降气宽胸的作用，主治胸满。'
    ],
    operation: '向外斜刺0.5～0.8寸，不可向内深刺，以免伤及肺脏。可灸。',
    category: '肺之募穴',
    bodyRegion: '胸部'
  },
  {
    id: 'lu2',
    name: '云门',
    pinyin: 'Yún Mén',
    code: 'LU2',
    meridianId: 'lu',
    meridianName: '手太阴肺经',
    position: { x: -0.5, y: 1.88, z: 0.12 },
    location: '在胸前壁外上方，肩胛骨喙突上方，锁骨下窝凹陷处，距前正中线6寸。',
    indications: ['咳嗽', '气喘', '胸痛', '肩背痛', '胸中烦闷'],
    compatibility: [
      '配肺俞，有清宣肺气的作用，主治咳嗽，气喘。',
      '配中府、隐白、期门、肺俞，有通经活络，疏肝理气的作用，主治胸痛，胁痛。'
    ],
    operation: '向外斜刺0.5～0.8寸，不可向内深刺，以免伤及肺脏。可灸。',
    category: '',
    bodyRegion: '胸部'
  },
  {
    id: 'lu3',
    name: '天府',
    pinyin: 'Tiān Fǔ',
    code: 'LU3',
    meridianId: 'lu',
    meridianName: '手太阴肺经',
    position: { x: -0.55, y: 1.5, z: 0.1 },
    location: '在臂内侧面，肱二头肌桡侧缘，腋前纹头下3寸处。',
    indications: ['鼻衄', '咳嗽', '气喘', '瘿气', '上臂内侧痛'],
    compatibility: [
      '配合谷，有清热凉血的作用，主治鼻衄。',
      '配臑会、气舍，有豁痰散结的作用，主治瘿气，咽肿。'
    ],
    operation: '直刺0.5～1寸。可灸。',
    category: '',
    bodyRegion: '臂部'
  },
  {
    id: 'lu4',
    name: '侠白',
    pinyin: 'Xiá Bái',
    code: 'LU4',
    meridianId: 'lu',
    meridianName: '手太阴肺经',
    position: { x: -0.58, y: 1.2, z: 0.07 },
    location: '在臂内侧面，肱二头肌桡侧缘，腋前纹头下4寸，或肘横纹上5寸处。',
    indications: ['咳嗽', '气喘', '干呕', '烦满', '上臂内侧痛'],
    compatibility: [
      '配郄门、间使、大陵、内关，有行气通经的作用，主治心痛，干呕，烦满。',
      '配肩髃、曲泽，有通经活络的作用，主治上臂内侧痛。'
    ],
    operation: '直刺0.5～1寸。可灸。',
    category: '',
    bodyRegion: '臂部'
  },
  {
    id: 'lu5',
    name: '尺泽',
    pinyin: 'Chǐ Zé',
    code: 'LU5',
    meridianId: 'lu',
    meridianName: '手太阴肺经',
    position: { x: -0.58, y: 0.9, z: 0.04 },
    location: '在肘横纹中，肱二头肌腱桡侧凹陷处。',
    indications: ['咳嗽', '气喘', '咳血', '潮热', '胸部胀满', '咽喉肿痛', '小儿惊风', '吐泻', '肘臂挛痛'],
    compatibility: [
      '配合谷，有泻热解毒的作用，主治天行热病，鼻衄。',
      '配太渊，经渠，有清肺化痰，止咳平喘的作用，主治咳嗽，气喘。',
      '配委中，有清热化湿的作用，主治吐泻。'
    ],
    operation: '直刺0.8～1.2寸，或点刺出血。可灸。',
    category: '合穴',
    bodyRegion: '肘部'
  },
  {
    id: 'lu6',
    name: '孔最',
    pinyin: 'Kǒng Zuì',
    code: 'LU6',
    meridianId: 'lu',
    meridianName: '手太阴肺经',
    position: { x: -0.55, y: 0.6, z: 0.02 },
    location: '在前臂掌面桡侧，当尺泽与太渊连线上，腕横纹上7寸处。',
    indications: ['咳血', '鼻衄', '咳嗽', '气喘', '咽喉肿痛', '热病无汗', '痔血', '肘臂挛痛'],
    compatibility: [
      '配肺俞、风门，有宣肺止咳平喘的作用，主治咳嗽，气喘。',
      '配曲池、少商，有清热利咽的作用，主治咽喉肿痛。',
      '配承山，有清热止血的作用，主治痔疾下血。'
    ],
    operation: '直刺0.5～1寸。可灸。',
    category: '郄穴',
    bodyRegion: '前臂'
  },
  {
    id: 'lu7',
    name: '列缺',
    pinyin: 'Liè Quē',
    code: 'LU7',
    meridianId: 'lu',
    meridianName: '手太阴肺经',
    position: { x: -0.5, y: 0.35, z: 0 },
    location: '在前臂桡侧缘，桡骨茎突上方，腕横纹上1.5寸，当肱桡肌与拇长展肌腱之间。',
    indications: ['伤风外感', '咳嗽', '气喘', '咽喉肿痛', '口眼歪斜', '齿痛', '项强', '偏正头痛', '手腕无力'],
    compatibility: [
      '配合谷，有宣肺解表，祛风清热的作用，主治伤风外感，咳嗽，气喘。',
      '配照海，有养阴清热，生津润燥的作用，主治咽喉干痛，干咳。',
      '配后溪，有祛风通络止痛的作用，主治头项强痛，落枕。'
    ],
    operation: '向肘部斜刺0.3～0.5寸。可灸。',
    category: '络穴；八脉交会穴（通于任脉）',
    bodyRegion: '前臂'
  },
  {
    id: 'lu8',
    name: '经渠',
    pinyin: 'Jīng Qú',
    code: 'LU8',
    meridianId: 'lu',
    meridianName: '手太阴肺经',
    position: { x: -0.45, y: 0.15, z: -0.02 },
    location: '在前臂掌面桡侧，桡骨茎突与桡动脉之间凹陷处，腕横纹上1寸。',
    indications: ['咳嗽', '气喘', '胸痛', '咽喉肿痛', '手腕痛'],
    compatibility: [
      '配肺俞，有宣肺止咳的作用，主治咳嗽，气喘。',
      '配太渊、尺泽，有清肺化痰的作用，主治咳嗽，胸背痛。'
    ],
    operation: '避开桡动脉，直刺0.3～0.5寸。不可灸。',
    category: '经穴',
    bodyRegion: '腕部'
  },
  {
    id: 'lu9',
    name: '太渊',
    pinyin: 'Tài Yuān',
    code: 'LU9',
    meridianId: 'lu',
    meridianName: '手太阴肺经',
    position: { x: -0.4, y: -0.05, z: -0.03 },
    location: '在腕掌侧横纹桡侧，桡动脉搏动处。',
    indications: ['咳嗽', '气喘', '咳血', '胸痛', '咽喉肿痛', '无脉症', '腕臂痛'],
    compatibility: [
      '配列缺、孔最，有疏风解表，宣肺止咳的作用，主治咳嗽，气喘，胸背痛。',
      '配内关、神门，有养心安神，理气止痛的作用，主治无脉症，心悸，胸痛。',
      '配尺泽、鱼际，有清肺泻热，凉血止血的作用，主治咳血。'
    ],
    operation: '避开桡动脉，直刺0.3～0.5寸。可灸。',
    category: '输穴；原穴；八会穴（脉会）',
    bodyRegion: '腕部'
  },
  {
    id: 'lu10',
    name: '鱼际',
    pinyin: 'Yú Jì',
    code: 'LU10',
    meridianId: 'lu',
    meridianName: '手太阴肺经',
    position: { x: -0.38, y: -0.25, z: -0.02 },
    location: '在手拇指本节（第1掌指关节）后凹陷处，约当第1掌骨中点桡侧，赤白肉际处。',
    indications: ['咳嗽', '咳血', '咽喉肿痛', '失音', '发热', '小儿疳积', '掌中热'],
    compatibility: [
      '配尺泽、太渊，有清肺泻热，凉血止血的作用，主治咳血。',
      '配合谷，有清热利咽的作用，主治咽喉肿痛，失音。',
      '配劳宫，有清心泻热的作用，主治掌中热。'
    ],
    operation: '直刺0.5～0.8寸。可灸。',
    category: '荥穴',
    bodyRegion: '手部'
  },
  {
    id: 'lu11',
    name: '少商',
    pinyin: 'Shào Shāng',
    code: 'LU11',
    meridianId: 'lu',
    meridianName: '手太阴肺经',
    position: { x: -0.3, y: -0.5, z: 0 },
    location: '在手拇指末节桡侧，距指甲角0.1寸。',
    indications: ['咽喉肿痛', '咳嗽', '鼻衄', '发热', '昏迷', '癫狂', '指端麻木'],
    compatibility: [
      '配商阳，有清热解毒，利咽消肿的作用，主治咽喉肿痛。',
      '配人中、十宣，有开窍醒神的作用，主治中风昏迷，晕厥。',
      '配合谷、颊车，有清热泻火，消肿止痛的作用，主治痄腮。'
    ],
    operation: '浅刺0.1寸，或点刺出血。可灸。',
    category: '井穴',
    bodyRegion: '手部'
  },

  // 手阳明大肠经 LI
  {
    id: 'li1',
    name: '商阳',
    pinyin: 'Shāng Yáng',
    code: 'LI1',
    meridianId: 'li',
    meridianName: '手阳明大肠经',
    position: { x: -0.25, y: -0.5, z: 0.05 },
    location: '在手食指末节桡侧，距指甲角0.1寸。',
    indications: ['咽喉肿痛', '齿痛', '耳鸣', '耳聋', '青盲', '手指麻木', '热病', '昏迷'],
    compatibility: [
      '配少商，有清热利咽的作用，主治咽喉肿痛。',
      '配合谷、阳谷、侠溪、厉兑，有清热解毒，消肿止痛的作用，主治热病汗不出。',
      '配人中、百会，有开窍醒神的作用，主治中风昏迷。'
    ],
    operation: '浅刺0.1寸，或点刺出血。可灸。',
    category: '井穴',
    bodyRegion: '手部'
  },
  {
    id: 'li2',
    name: '二间',
    pinyin: 'Èr Jiān',
    code: 'LI2',
    meridianId: 'li',
    meridianName: '手阳明大肠经',
    position: { x: -0.28, y: -0.42, z: 0.04 },
    location: '微握拳，在食指本节（第2掌指关节）前桡侧凹陷中。',
    indications: ['齿痛', '咽喉肿痛', '目赤', '热病', '鼻衄', '口眼歪斜', '食积'],
    compatibility: [
      '配合谷，有清热解毒，明目退翳的作用，主治目赤肿痛，翳膜。',
      '配少商、合谷，有清热利咽的作用，主治咽喉肿痛。'
    ],
    operation: '直刺0.2～0.3寸。可灸。',
    category: '荥穴',
    bodyRegion: '手部'
  },
  {
    id: 'li3',
    name: '三间',
    pinyin: 'Sān Jiān',
    code: 'LI3',
    meridianId: 'li',
    meridianName: '手阳明大肠经',
    position: { x: -0.32, y: -0.33, z: 0.03 },
    location: '微握拳，在食指本节（第2掌指关节）后桡侧凹陷处。',
    indications: ['目痛', '齿痛', '咽喉肿痛', '手指及手背红肿', '腹满', '肠鸣', '泄泻'],
    compatibility: [
      '配曲池、阳溪，有通经活络的作用，主治手臂红肿疼痛。',
      '配天枢、足三里，有调理肠腑的作用，主治泄泻，便秘。'
    ],
    operation: '直刺0.5～0.8寸。可灸。',
    category: '输穴',
    bodyRegion: '手部'
  },
  {
    id: 'li4',
    name: '合谷',
    pinyin: 'Hé Gǔ',
    code: 'LI4',
    meridianId: 'li',
    meridianName: '手阳明大肠经',
    position: { x: -0.35, y: -0.25, z: 0.02 },
    location: '在手背，第1、2掌骨间，当第二掌骨桡侧的中点处。',
    indications: ['头痛', '齿痛', '目赤肿痛', '鼻衄', '鼻渊', '咽喉肿痛', '口眼歪斜', '耳聋', '痄腮', '热病无汗', '多汗', '腹痛', '便秘', '经闭', '滞产', '上肢疼痛', '不寐'],
    compatibility: [
      '配列缺，为原络配穴法，有疏风解表，宣肺利窍的作用，主治感冒头痛，面肌痉挛。',
      '配太冲，称为四关穴，有镇静安神，平肝息风的作用，主治头痛，眩晕，小儿惊风。',
      '配颊车、下关，有清热泻火，消肿止痛的作用，主治齿痛，痄腮。',
      '配三阴交，有调经活血催产的作用，主治月经不调，痛经，经闭，滞产。'
    ],
    operation: '直刺0.5～1寸。可灸。孕妇不宜针。',
    category: '原穴',
    bodyRegion: '手部'
  },
  {
    id: 'li5',
    name: '阳溪',
    pinyin: 'Yáng Xī',
    code: 'LI5',
    meridianId: 'li',
    meridianName: '手阳明大肠经',
    position: { x: -0.4, y: -0.05, z: 0 },
    location: '在腕背横纹桡侧，手拇指向上翘起时，当拇短伸肌腱与拇长伸肌腱之间的凹陷中。',
    indications: ['头痛', '目赤肿痛', '齿痛', '咽喉肿痛', '手腕痛', '耳聋', '耳鸣', '肘臂不举'],
    compatibility: [
      '配合谷、二间、三间，有通经活络的作用，主治腕关节疼痛。',
      '配阳池、阳谷，有清热消肿的作用，主治腕部腱鞘病。'
    ],
    operation: '直刺0.5～0.8寸。可灸。',
    category: '经穴',
    bodyRegion: '腕部'
  },
  {
    id: 'li6',
    name: '偏历',
    pinyin: 'Piān Lì',
    code: 'LI6',
    meridianId: 'li',
    meridianName: '手阳明大肠经',
    position: { x: -0.45, y: 0.15, z: -0.02 },
    location: '屈肘，在前臂背面桡侧，当阳溪与曲池连线上，腕横纹上3寸处。',
    indications: ['鼻衄', '目赤', '耳鸣', '耳聋', '咽喉肿痛', '口眼歪斜', '手臂酸痛', '水肿'],
    compatibility: [
      '配太渊，为原络配穴法，有疏风解表，宣肺止咳的作用，主治感冒，咳嗽，头痛。',
      '配水分、阴陵泉，有健脾利水的作用，主治水肿。'
    ],
    operation: '直刺或斜刺0.5～0.8寸。可灸。',
    category: '络穴',
    bodyRegion: '前臂'
  },
  {
    id: 'li7',
    name: '温溜',
    pinyin: 'Wēn Liū',
    code: 'LI7',
    meridianId: 'li',
    meridianName: '手阳明大肠经',
    position: { x: -0.5, y: 0.35, z: -0.03 },
    location: '屈肘，在前臂背面桡侧，当阳溪与曲池连线上，腕横纹上5寸处。',
    indications: ['头痛', '面肿', '咽喉肿痛', '疔疮', '肩背酸痛', '肠鸣腹痛', '癫狂'],
    compatibility: [
      '配合谷、曲池，有清热解毒的作用，主治疔疮，咽喉肿痛。',
      '配足三里、上巨虚，有调理肠腑的作用，主治肠鸣，腹泻，腹痛。'
    ],
    operation: '直刺0.5～1寸。可灸。',
    category: '郄穴',
    bodyRegion: '前臂'
  },
  {
    id: 'li8',
    name: '下廉',
    pinyin: 'Xià Lián',
    code: 'LI8',
    meridianId: 'li',
    meridianName: '手阳明大肠经',
    position: { x: -0.55, y: 0.6, z: -0.04 },
    location: '在前臂背面桡侧，当阳溪与曲池连线上，肘横纹下4寸处。',
    indications: ['头痛', '眩晕', '目痛', '肘臂痛', '腹胀', '腹痛', '乳痈'],
    compatibility: [
      '配头维、太阳，有清利头目的作用，主治头痛，眩晕，目痛。',
      '配足三里、上巨虚，有调理肠腑的作用，主治腹胀，腹痛。'
    ],
    operation: '直刺0.5～1寸。可灸。',
    category: '',
    bodyRegion: '前臂'
  },
  {
    id: 'li9',
    name: '上廉',
    pinyin: 'Shàng Lián',
    code: 'LI9',
    meridianId: 'li',
    meridianName: '手阳明大肠经',
    position: { x: -0.58, y: 0.9, z: -0.05 },
    location: '在前臂背面桡侧，当阳溪与曲池连线上，肘横纹下3寸处。',
    indications: ['头痛', '肩臂酸痛', '半身不遂', '手臂麻木', '肠鸣', '腹痛', '泄泻'],
    compatibility: [
      '配肩髃、曲池，有通经活络的作用，主治肩臂疼痛，上肢不遂。',
      '配天枢、足三里，有调理肠腑的作用，主治肠鸣，腹泻。'
    ],
    operation: '直刺0.5～1寸。可灸。',
    category: '',
    bodyRegion: '前臂'
  },
  {
    id: 'li10',
    name: '手三里',
    pinyin: 'Shǒu Sān Lǐ',
    code: 'LI10',
    meridianId: 'li',
    meridianName: '手阳明大肠经',
    position: { x: -0.58, y: 1.0, z: -0.05 },
    location: '在前臂背面桡侧，当阳溪与曲池连线上，肘横纹下2寸处。',
    indications: ['齿痛', '颊肿', '上肢不遂', '手臂麻木', '肘挛不伸', '腹痛', '腹泻', '目赤'],
    compatibility: [
      '配曲池，有疏经通络的作用，主治肘臂疼痛，上肢瘫痪。',
      '配颊车、合谷，有清热消肿的作用，主治齿痛，颊肿。',
      '配足三里、中脘，有和胃健脾的作用，主治胃痛，腹胀，吐泻。'
    ],
    operation: '直刺0.8～1.2寸。可灸。',
    category: '',
    bodyRegion: '前臂'
  },
  {
    id: 'li11',
    name: '曲池',
    pinyin: 'Qū Chí',
    code: 'LI11',
    meridianId: 'li',
    meridianName: '手阳明大肠经',
    position: { x: -0.6, y: 1.2, z: -0.04 },
    location: '在肘横纹外侧端，屈肘，当尺泽与肱骨外上髁连线中点。',
    indications: ['热病', '咽喉肿痛', '齿痛', '目赤痛', '瘰疬', '瘾疹', '上肢不遂', '手臂肿痛', '腹痛吐泻', '痢疾', '高血压', '癫狂'],
    compatibility: [
      '配合谷、外关，有疏风解表，清热止痛的作用，主治感冒发热，咽喉炎，目赤。',
      '配血海、足三里，有除湿止痒，调和气血的作用，主治瘾疹，湿疹，荨麻疹。',
      '配大椎、合谷，有清热泻火的作用，主治高热，中暑。',
      '配太冲、大陵，有平肝潜阳的作用，主治高血压。'
    ],
    operation: '直刺1～1.5寸。可灸。',
    category: '合穴',
    bodyRegion: '肘部'
  },
  {
    id: 'li12',
    name: '肘髎',
    pinyin: 'Zhǒu Liáo',
    code: 'LI12',
    meridianId: 'li',
    meridianName: '手阳明大肠经',
    position: { x: -0.62, y: 1.3, z: -0.03 },
    location: '在臂外侧，屈肘，曲池上方1寸，当肱骨边缘处。',
    indications: ['肘臂部疼痛', '麻木', '挛急', '嗜卧'],
    compatibility: [
      '配曲池、手三里，有通经活络的作用，主治肘臂疼痛，上肢瘫痪。',
      '配肩髃、臂臑，有疏经通络的作用，主治肩臂疼痛。'
    ],
    operation: '直刺0.5～1寸。可灸。',
    category: '',
    bodyRegion: '臂部'
  },
  {
    id: 'li13',
    name: '手五里',
    pinyin: 'Shǒu Wǔ Lǐ',
    code: 'LI13',
    meridianId: 'li',
    meridianName: '手阳明大肠经',
    position: { x: -0.6, y: 1.45, z: -0.02 },
    location: '在臂外侧，当曲池与肩髃连线上，曲池上3寸处。',
    indications: ['肘臂挛痛', '瘰疬', '上肢不遂', '嗜卧', '身黄'],
    compatibility: [
      '配曲池、通里、中渚，有疏通经络的作用，主治手臂红肿疼痛。',
      '配臂臑、曲池，有清热解毒，化痰散结的作用，主治瘰疬。'
    ],
    operation: '避开动脉，直刺0.5～1寸。可灸。',
    category: '',
    bodyRegion: '臂部'
  },
  {
    id: 'li14',
    name: '臂臑',
    pinyin: 'Bì Nào',
    code: 'LI14',
    meridianId: 'li',
    meridianName: '手阳明大肠经',
    position: { x: -0.58, y: 1.6, z: 0 },
    location: '在臂外侧，三角肌止点处，当曲池与肩髃连线上，曲池上7寸。',
    indications: ['肩臂疼痛', '颈项拘急', '瘰疬', '目疾', '上肢瘫痪'],
    compatibility: [
      '配肩髃、曲池，有通经活络的作用，主治肩臂疼痛，上肢不遂。',
      '配睛明、承泣，有清热明目的作用，主治目赤肿痛，近视。'
    ],
    operation: '直刺或向上斜刺0.8～1.5寸。可灸。',
    category: '',
    bodyRegion: '臂部'
  },
  {
    id: 'li15',
    name: '肩髃',
    pinyin: 'Jiān Yú',
    code: 'LI15',
    meridianId: 'li',
    meridianName: '手阳明大肠经',
    position: { x: -0.55, y: 1.75, z: 0.03 },
    location: '在肩部，三角肌上，臂外展，或向前平伸时，当肩峰前下方凹陷处。',
    indications: ['肩臂疼痛', '上肢不遂', '瘰疬', '瘾疹', '肩中热'],
    compatibility: [
      '配肩髎、肩贞，有通经活络的作用，主治肩臂疼痛，肩周炎。',
      '配曲池、外关、合谷，有活血通络的作用，主治上肢不遂，手臂挛痛。',
      '配曲池、血海、三阴交，有疏风清热，调和营卫的作用，主治瘾疹，荨麻疹。'
    ],
    operation: '直刺或向下斜刺0.8～1.5寸。可灸。',
    category: '',
    bodyRegion: '肩部'
  },
  {
    id: 'li16',
    name: '巨骨',
    pinyin: 'Jù Gǔ',
    code: 'LI16',
    meridianId: 'li',
    meridianName: '手阳明大肠经',
    position: { x: -0.45, y: 1.85, z: 0.08 },
    location: '在肩上部，当锁骨肩峰端与肩胛冈之间凹陷处。',
    indications: ['肩臂疼痛', '不得屈伸', '瘰疬', '瘿气', '惊痫，吐血'],
    compatibility: [
      '配肩髃、天宗，有通经活络的作用，主治肩臂疼痛。',
      '配孔最、尺泽，有降气止咳，清热止血的作用，主治咯血，吐血。'
    ],
    operation: '直刺，微斜向外下方，进针0.5～1寸。可灸。',
    category: '',
    bodyRegion: '肩部'
  },
  {
    id: 'li17',
    name: '天鼎',
    pinyin: 'Tiān Dǐng',
    code: 'LI17',
    meridianId: 'li',
    meridianName: '手阳明大肠经',
    position: { x: -0.35, y: 1.95, z: 0.1 },
    location: '在颈外侧部，胸锁乳突肌后缘，当结喉旁，扶突与缺盆连线中点。',
    indications: ['咽喉肿痛', '暴喑', '瘰疬', '瘿气', '梅核气'],
    compatibility: [
      '配合谷、承浆，有清热利咽的作用，主治咽喉肿痛。',
      '配天突、水突，有化痰散结的作用，主治瘿气，梅核气。'
    ],
    operation: '直刺0.3～0.5寸。可灸。',
    category: '',
    bodyRegion: '颈部'
  },
  {
    id: 'li18',
    name: '扶突',
    pinyin: 'Fú Tū',
    code: 'LI18',
    meridianId: 'li',
    meridianName: '手阳明大肠经',
    position: { x: -0.3, y: 2.02, z: 0.12 },
    location: '在颈外侧部，结喉旁，当胸锁乳突肌前、后缘之间。',
    indications: ['咳嗽', '气喘', '咽喉肿痛', '暴喑', '瘰疬', '瘿气', '呃逆'],
    compatibility: [
      '配天突、天溪，有行气利咽喉的作用，主治咳嗽，哮喘。',
      '配合谷、颊车，有清热利咽的作用，主治咽喉肿痛，暴喑。',
      '配膻中、内关，有宽胸理气，和胃降逆的作用，主治呃逆。'
    ],
    operation: '直刺0.5～0.8寸。可灸。',
    category: '',
    bodyRegion: '颈部'
  },
  {
    id: 'li19',
    name: '禾髎',
    pinyin: 'Hé Liáo',
    code: 'LI19',
    meridianId: 'li',
    meridianName: '手阳明大肠经',
    position: { x: -0.2, y: 2.08, z: 0.15 },
    location: '在上唇部，鼻孔外缘直下，平水沟穴。',
    indications: ['鼻塞', '鼻衄', '鼻流清涕', '口歪', '口噤不开'],
    compatibility: [
      '配迎香、印堂，有通窍活血的作用，主治鼻塞，鼻衄。',
      '配地仓、颊车，有祛风通络的作用，主治口歪，口噤。'
    ],
    operation: '直刺或斜刺0.3～0.5寸。不灸。',
    category: '',
    bodyRegion: '面部'
  },
  {
    id: 'li20',
    name: '迎香',
    pinyin: 'Yíng Xiāng',
    code: 'LI20',
    meridianId: 'li',
    meridianName: '手阳明大肠经',
    position: { x: -0.15, y: 2.05, z: 0.18 },
    location: '在鼻翼外缘中点旁，当鼻唇沟中间。',
    indications: ['鼻塞', '鼻衄', '鼻渊', '口歪', '面痒', '胆道蛔虫症'],
    compatibility: [
      '配合谷、印堂，有清热散风，宣通鼻窍的作用，主治鼻炎，鼻塞。',
      '配四白、地仓、阳白，有祛风活血通络的作用，主治面神经麻痹，面肌痉挛。',
      '配丘墟，有清热利胆，理气止痛的作用，主治胆道蛔虫症。'
    ],
    operation: '斜刺或平刺0.3～0.5寸。可灸。',
    category: '',
    bodyRegion: '面部'
  },
]
