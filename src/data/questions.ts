import type { Question } from '@/types'

export const questions: Question[] = [
  // 识图题
  {
    id: 'q1',
    type: 'identify',
    difficulty: 'easy',
    question: '下图中位于肘横纹中，肱二头肌腱桡侧凹陷处的穴位是？',
    options: ['尺泽 (LU5)', '曲池 (LI11)', '孔最 (LU6)', '列缺 (LU7)'],
    correctAnswer: 0,
    explanation: '尺泽穴是手太阴肺经的合穴，位于肘横纹中，肱二头肌腱桡侧凹陷处。曲池在肘横纹外侧端，孔最在前臂，列缺在腕部。',
    acupointId: 'lu5'
  },
  {
    id: 'q2',
    type: 'identify',
    difficulty: 'easy',
    question: '合谷穴位于手背第几掌骨之间？',
    options: ['第1、2掌骨间', '第2、3掌骨间', '第3、4掌骨间', '第4、5掌骨间'],
    correctAnswer: 0,
    explanation: '合谷穴位于手背第1、2掌骨间，当第二掌骨桡侧的中点处，是手阳明大肠经的原穴。',
    acupointId: 'li4'
  },
  {
    id: 'q3',
    type: 'identify',
    difficulty: 'medium',
    question: '位于鼻翼外缘中点旁，鼻唇沟中的穴位是？',
    options: ['迎香 (LI20)', '禾髎 (LI19)', '素髎 (DU25)', '水沟 (DU26)'],
    correctAnswer: 0,
    explanation: '迎香穴在鼻翼外缘中点旁，鼻唇沟中间，是手阳明大肠经的最后一个穴位。禾髎在上唇部，鼻孔外缘直下。',
    acupointId: 'li20'
  },
  // 功效题
  {
    id: 'q4',
    type: 'effect',
    difficulty: 'easy',
    question: '合谷穴的主要主治不包括下列哪项？',
    options: ['头痛', '齿痛', '失眠多梦', '经闭滞产'],
    correctAnswer: 2,
    explanation: '合谷穴主治头痛、齿痛、目赤肿痛、鼻衄、咽喉肿痛、口眼歪斜、热病无汗、腹痛、便秘、经闭、滞产等。失眠多梦不是其主要主治。',
    acupointId: 'li4'
  },
  {
    id: 'q5',
    type: 'effect',
    difficulty: 'medium',
    question: '列缺穴属于八脉交会穴，通于哪条奇经？',
    options: ['任脉', '督脉', '冲脉', '带脉'],
    correctAnswer: 0,
    explanation: '列缺是八脉交会穴之一，通于任脉。临床上常用列缺配照海治疗咽喉、胸肺疾病。',
    acupointId: 'lu7'
  },
  {
    id: 'q6',
    type: 'effect',
    difficulty: 'easy',
    question: '曲池穴是大肠经的什么特定穴？',
    options: ['合穴', '荥穴', '输穴', '井穴'],
    correctAnswer: 0,
    explanation: '曲池是手阳明大肠经的合穴，五行属土。主治热病、咽喉肿痛、齿痛、瘾疹、上肢不遂等。',
    acupointId: 'li11'
  },
  {
    id: 'q7',
    type: 'effect',
    difficulty: 'hard',
    question: '太渊穴是八会穴中的什么会？',
    options: ['脉会', '血会', '气会', '筋会'],
    correctAnswer: 0,
    explanation: '太渊是八会穴之脉会，同时也是肺经的输穴和原穴。主治咳嗽、气喘、无脉症等。',
    acupointId: 'lu9'
  },
  // 配伍题
  {
    id: 'q8',
    type: 'compatibility',
    difficulty: 'medium',
    question: '原络配穴法中，合谷应配哪个穴位？',
    options: ['列缺', '偏历', '太渊', '尺泽'],
    correctAnswer: 0,
    explanation: '原络配穴法又称主客配穴法，以病变经脉的原穴为主，以其相表里经脉的络穴为客。大肠经原穴合谷配肺经络穴列缺。',
    acupointId: 'li4'
  },
  {
    id: 'q9',
    type: 'compatibility',
    difficulty: 'medium',
    question: '"面口合谷收"，治疗面部疾病时，合谷常配伍哪个穴位？',
    options: ['太冲', '内庭', '曲池', '迎香'],
    correctAnswer: 0,
    explanation: '合谷配太冲称为"四关穴"，具有镇静安神、平肝息风、调和气血的作用，常用于治疗头面部疾病。',
    acupointId: 'li4'
  },
  {
    id: 'q10',
    type: 'compatibility',
    difficulty: 'hard',
    question: '八脉交会穴中，列缺配哪个穴位治疗咽喉、胸膈疾病？',
    options: ['照海', '后溪', '公孙', '内关'],
    correctAnswer: 0,
    explanation: '列缺通任脉，照海通阴跷脉，二穴相配，主治咽喉、胸肺、膈部疾病，为八脉交会穴配穴法之一。',
    acupointId: 'lu7'
  },
  {
    id: 'q11',
    type: 'identify',
    difficulty: 'easy',
    question: '手太阴肺经的井穴是？',
    options: ['少商 (LU11)', '商阳 (LI1)', '中冲 (PC9)', '少冲 (HT9)'],
    correctAnswer: 0,
    explanation: '少商是手太阴肺经的井穴，位于手拇指末节桡侧，距指甲角0.1寸。商阳是大肠经井穴。',
    acupointId: 'lu11'
  },
  {
    id: 'q12',
    type: 'effect',
    difficulty: 'medium',
    question: '孔最穴是肺经的郄穴，擅长治疗什么病证？',
    options: ['咳血、鼻衄', '咳嗽、气喘', '咽喉肿痛', '感冒发热'],
    correctAnswer: 0,
    explanation: '郄穴擅长治疗本经及所属脏腑的急性病证和血证。孔最为肺经郄穴，故善治咳血、鼻衄等肺系出血证。',
    acupointId: 'lu6'
  },
]
