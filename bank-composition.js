/* 华文足球联赛 — Composition bank (PSLE Paper 1 作文) for 战术板 Tactics Board.
 * All content original. Append new entries at the END of each list only (progress is saved by position).
 * First option = correct; the game shuffles. */
(function(){
const cats = {"open": ["Openings", "开头"], "end": ["Endings", "结尾"], "joy": ["Happy", "开心"], "sad": ["Sad", "难过"], "fear": ["Nervous / scared", "紧张、害怕"], "anger": ["Angry", "生气"], "regret": ["Ashamed / regret", "惭愧、后悔"], "grat": ["Moved / grateful", "感动、感激"], "surp": ["Surprised", "惊讶"], "act": ["Actions", "动作描写"], "look": ["Appearance & expressions", "外貌、神态"], "scene": ["Scenes & weather", "环境描写"], "time": ["Linking words", "过渡句"], "talk": ["Speech", "语言描写"]};
const phrases = [
{
"c": "open",
"s": "星期六的早上，阳光明媚，微风轻轻地吹着。",
"m": "A bright Saturday morning with a gentle breeze."
},
{
"c": "open",
"s": "\"叮铃铃——\"放学的铃声终于响了。",
"m": "\"Ring-ring!\" The school bell finally rang."
},
{
"c": "open",
"s": "每当我看到书桌上的那张照片，那件事就会浮现在我的眼前。",
"m": "Whenever I see that photo, the event comes back to me."
},
{
"c": "open",
"s": "那件事虽然已经过去很久了，但我至今还记忆犹新。",
"m": "It happened long ago, but I still remember it clearly."
},
{
"c": "open",
"s": "\"不好了！\"一声尖叫打破了课室的宁静。",
"m": "\"Oh no!\" A scream broke the silence of the classroom."
},
{
"c": "open",
"s": "俗话说：\"失败是成功之母。\"这句话让我想起了一件事。",
"m": "As the saying goes, failure is the mother of success…"
},
{
"c": "open",
"s": "我永远也忘不了去年的那一天。",
"m": "I will never forget that day last year."
},
{
"c": "open",
"s": "天空灰蒙蒙的，好像随时都会下起大雨来。",
"m": "The sky was grey, as if it might pour at any moment."
},
{
"c": "open",
"s": "\"你怎么又忘了？\"妈妈生气的声音从厨房传了出来。",
"m": "Mum's angry voice came from the kitchen."
},
{
"c": "open",
"s": "在我的成长路上，有一件事让我明白了诚实的重要。",
"m": "On my journey of growing up, one event taught me about honesty."
},
{
"c": "open",
"s": "这是我第一次一个人坐地铁，心里既兴奋又紧张。",
"m": "My first time taking the MRT alone: excited and nervous."
},
{
"c": "open",
"s": "时间过得真快，转眼间我已经是六年级的学生了。",
"m": "Time flies; I'm already in Primary 6."
},
{
"c": "open",
"s": "那是一个闷热的下午，知了在树上不停地叫着。",
"m": "A hot, stuffy afternoon with cicadas buzzing."
},
{
"c": "open",
"s": "一阵急促的敲门声把我从梦中惊醒。",
"m": "Urgent knocking woke me from my dream."
},
{
"c": "open",
"s": "假期的第一天，我就遇到了一件难忘的事。",
"m": "On the first day of the holidays, something memorable happened."
},
{
"c": "end",
"s": "这件事让我明白了一个道理：答应别人的事，就一定要做到。",
"m": "This taught me: keep the promises you make."
},
{
"c": "end",
"s": "从那以后，我再也不粗心大意了。",
"m": "From then on, I was never careless again."
},
{
"c": "end",
"s": "虽然这件事已经过去了，但它一直留在我的心里。",
"m": "Though it's over, it stays in my heart."
},
{
"c": "end",
"s": "我暗暗下定决心：以后一定要更加努力。",
"m": "I secretly resolved to work even harder."
},
{
"c": "end",
"s": "直到现在，每当想起那件事，我的脸还会发烫。",
"m": "Even now, my face burns when I recall it."
},
{
"c": "end",
"s": "我终于明白，帮助别人原来是一件快乐的事。",
"m": "I finally understood that helping others brings joy."
},
{
"c": "end",
"s": "看着他远去的背影，我心里充满了感激。",
"m": "Watching him leave, my heart filled with gratitude."
},
{
"c": "end",
"s": "这真是难忘的一天！",
"m": "What an unforgettable day!"
},
{
"c": "end",
"s": "\"失败并不可怕，可怕的是不敢再试。\"我会永远记住这句话。",
"m": "I'll always remember these words."
},
{
"c": "end",
"s": "我知道，这次的经历让我长大了不少。",
"m": "This experience helped me grow up a lot."
},
{
"c": "end",
"s": "夕阳下，我们手拉着手，开开心心地走回家。",
"m": "At sunset we walked home hand in hand, happily."
},
{
"c": "end",
"s": "这件事就像一面镜子，让我看清了自己的缺点。",
"m": "This event was like a mirror showing my flaws."
},
{
"c": "end",
"s": "我心想：只要大家同心协力，就没有做不到的事。",
"m": "Together, nothing is impossible."
},
{
"c": "end",
"s": "我把这个教训牢牢地记在心里。",
"m": "I kept this lesson firmly in my heart."
},
{
"c": "joy",
"s": "我高兴得一蹦三尺高。",
"m": "I jumped three feet high with joy."
},
{
"c": "joy",
"s": "我心里像吃了蜜一样甜。",
"m": "My heart felt as sweet as honey."
},
{
"c": "joy",
"s": "我笑得合不拢嘴。",
"m": "I couldn't stop grinning."
},
{
"c": "joy",
"s": "我乐得手舞足蹈。",
"m": "I danced about with delight."
},
{
"c": "joy",
"s": "一股暖流涌上我的心头，我开心极了。",
"m": "A warm feeling rushed into my heart."
},
{
"c": "joy",
"s": "我的脸上露出了灿烂的笑容。",
"m": "A bright smile spread across my face."
},
{
"c": "joy",
"s": "我心里乐开了花。",
"m": "My heart blossomed with happiness."
},
{
"c": "joy",
"s": "我兴奋得一整晚都睡不着觉。",
"m": "I was too excited to sleep all night."
},
{
"c": "joy",
"s": "我们欢呼起来，声音响彻整个操场。",
"m": "Our cheers rang across the field."
},
{
"c": "joy",
"s": "妹妹眉开眼笑地抱着新玩具。",
"m": "My sister beamed, hugging her new toy."
},
{
"c": "sad",
"s": "我的眼泪像断了线的珍珠，一颗颗地掉下来。",
"m": "Tears fell like pearls from a broken string."
},
{
"c": "sad",
"s": "我难过得说不出话来。",
"m": "I was too sad to speak."
},
{
"c": "sad",
"s": "我的心像被刀割一样痛。",
"m": "My heart hurt as if cut by a knife."
},
{
"c": "sad",
"s": "我低着头，无精打采地走回家。",
"m": "I walked home listlessly, head down."
},
{
"c": "sad",
"s": "我的鼻子一酸，眼泪在眼眶里打转。",
"m": "My nose stung; tears welled up."
},
{
"c": "sad",
"s": "我的心一下子沉到了谷底。",
"m": "My heart sank to the bottom."
},
{
"c": "sad",
"s": "她把脸埋在手里，伤心地哭了起来。",
"m": "She buried her face in her hands and cried."
},
{
"c": "sad",
"s": "我垂头丧气地坐在角落里。",
"m": "I sat dejected in the corner."
},
{
"c": "sad",
"s": "一阵失落感涌上心头。",
"m": "A wave of disappointment came over me."
},
{
"c": "fear",
"s": "我的心怦怦直跳，好像要跳出来一样。",
"m": "My heart pounded as if it would jump out."
},
{
"c": "fear",
"s": "我的手心全是冷汗。",
"m": "My palms were covered in cold sweat."
},
{
"c": "fear",
"s": "我吓得双腿发软，一动也不敢动。",
"m": "My legs went weak; I dared not move."
},
{
"c": "fear",
"s": "我心里像有十五个吊桶打水——七上八下的。",
"m": "My heart was in turmoil."
},
{
"c": "fear",
"s": "我紧张得连话也说不清楚了。",
"m": "I was so nervous I couldn't speak clearly."
},
{
"c": "fear",
"s": "我的脸一下子变得像白纸一样苍白。",
"m": "My face turned white as paper."
},
{
"c": "fear",
"s": "我的牙齿不停地打颤。",
"m": "My teeth kept chattering."
},
{
"c": "fear",
"s": "我全身发抖，好像掉进了冰窖。",
"m": "I shivered as if I'd fallen into an ice cellar."
},
{
"c": "fear",
"s": "我咬紧嘴唇，努力让自己冷静下来。",
"m": "I bit my lip and tried to calm down."
},
{
"c": "anger",
"s": "他气得脸红脖子粗。",
"m": "He was so angry his face and neck went red."
},
{
"c": "anger",
"s": "她气得直跺脚。",
"m": "She stamped her feet in anger."
},
{
"c": "anger",
"s": "妈妈的眼睛瞪得像铜铃一样大。",
"m": "Mum's eyes were wide as bells."
},
{
"c": "anger",
"s": "我气得浑身发抖，拳头握得紧紧的。",
"m": "I shook with anger, fists clenched."
},
{
"c": "anger",
"s": "他怒气冲冲地把书摔在桌子上。",
"m": "He slammed the book down furiously."
},
{
"c": "anger",
"s": "爸爸的脸一下子沉了下来。",
"m": "Dad's face darkened."
},
{
"c": "anger",
"s": "她气呼呼地转过身去，不理我了。",
"m": "She turned away in a huff."
},
{
"c": "anger",
"s": "老师皱着眉头，严厉地看着我们。",
"m": "Teacher frowned and looked at us sternly."
},
{
"c": "regret",
"s": "我的脸红得像熟透的苹果。",
"m": "My face went red as a ripe apple."
},
{
"c": "regret",
"s": "我惭愧地低下了头。",
"m": "I lowered my head in shame."
},
{
"c": "regret",
"s": "我恨不得找个地洞钻进去。",
"m": "I wished I could crawl into a hole."
},
{
"c": "regret",
"s": "我后悔极了，心想：要是当时我没有说谎就好了。",
"m": "I deeply regretted it: if only I hadn't lied."
},
{
"c": "regret",
"s": "我心里像打翻了五味瓶，说不出是什么滋味。",
"m": "My feelings were all mixed up."
},
{
"c": "regret",
"s": "我不敢看妈妈的眼睛，声音小得像蚊子叫。",
"m": "I couldn't meet Mum's eyes; my voice was tiny."
},
{
"c": "regret",
"s": "一股内疚感涌上了我的心头。",
"m": "A wave of guilt came over me."
},
{
"c": "regret",
"s": "我真想时间能倒流，让我重新选择一次。",
"m": "I wished time could turn back."
},
{
"c": "grat",
"s": "我的心里暖洋洋的，感动得说不出话来。",
"m": "I felt warm inside, too moved to speak."
},
{
"c": "grat",
"s": "我的眼睛湿润了，心里充满了感激。",
"m": "My eyes grew moist with gratitude."
},
{
"c": "grat",
"s": "我紧紧地握住他的手，连声道谢。",
"m": "I held his hand tightly and thanked him again and again."
},
{
"c": "grat",
"s": "这份关爱像冬天里的阳光，温暖了我的心。",
"m": "This care was like winter sunshine."
},
{
"c": "grat",
"s": "我感激地望着老师，久久说不出一句话。",
"m": "I gazed at teacher gratefully, speechless."
},
{
"c": "grat",
"s": "奶奶的话像春风一样，吹进了我的心里。",
"m": "Grandma's words were like a spring breeze."
},
{
"c": "grat",
"s": "一股暖流传遍了我的全身。",
"m": "A warm current ran through me."
},
{
"c": "surp",
"s": "我惊讶得张大了嘴巴，半天说不出话来。",
"m": "My mouth fell open in surprise."
},
{
"c": "surp",
"s": "我揉了揉眼睛，不敢相信眼前的一切。",
"m": "I rubbed my eyes, unable to believe it."
},
{
"c": "surp",
"s": "我的眼睛瞪得圆圆的，愣在那里。",
"m": "My eyes went round; I stood frozen."
},
{
"c": "surp",
"s": "这个消息就像晴天霹雳，让我呆住了。",
"m": "The news struck like a bolt from the blue."
},
{
"c": "surp",
"s": "大家你看看我，我看看你，谁也没想到会这样。",
"m": "We looked at each other; nobody expected this."
},
{
"c": "surp",
"s": "我大吃一惊，手里的杯子差点儿掉在地上。",
"m": "I nearly dropped my cup in surprise."
},
{
"c": "act",
"s": "他一个箭步冲上前去，扶起了摔倒的老奶奶。",
"m": "He dashed forward and helped the old lady up."
},
{
"c": "act",
"s": "我蹑手蹑脚地走进房间，生怕吵醒弟弟。",
"m": "I tiptoed in, afraid to wake my brother."
},
{
"c": "act",
"s": "他飞快地跑过去，像一阵风一样。",
"m": "He ran over as fast as the wind."
},
{
"c": "act",
"s": "我小心翼翼地捧着蛋糕，一步一步地往前走。",
"m": "I carried the cake carefully, step by step."
},
{
"c": "act",
"s": "她轻轻地拍了拍我的肩膀，微笑着说：\"别怕。\"",
"m": "She patted my shoulder and smiled."
},
{
"c": "act",
"s": "他用力一推，大门\"吱呀\"一声开了。",
"m": "He pushed hard and the door creaked open."
},
{
"c": "act",
"s": "我连忙捡起地上的书，一本一本地放回书架。",
"m": "I quickly picked up the books one by one."
},
{
"c": "act",
"s": "他抬起头，深深地吸了一口气。",
"m": "He looked up and took a deep breath."
},
{
"c": "act",
"s": "我一把抓住他的手臂，大声喊道：\"小心！\"",
"m": "I grabbed his arm: \"Careful!\""
},
{
"c": "act",
"s": "她弯下腰，把垃圾捡起来，丢进了垃圾桶。",
"m": "She bent down and binned the rubbish."
},
{
"c": "act",
"s": "弟弟踮起脚尖，伸长了手，想拿柜子上的饼干。",
"m": "My brother stood on tiptoe, reaching for the biscuits."
},
{
"c": "act",
"s": "他一边擦汗，一边气喘吁吁地说。",
"m": "He wiped his sweat, panting as he spoke."
},
{
"c": "look",
"s": "她有一双水汪汪的大眼睛。",
"m": "She had big, bright, sparkling eyes."
},
{
"c": "look",
"s": "爷爷的头发白了，脸上布满了皱纹。",
"m": "Grandpa's hair was white; his face full of wrinkles."
},
{
"c": "look",
"s": "他长得高高瘦瘦的，皮肤晒得黑黑的。",
"m": "He was tall and thin, deeply tanned."
},
{
"c": "look",
"s": "她总是笑眯眯的，说话的声音很温柔。",
"m": "She was always smiling and spoke gently."
},
{
"c": "look",
"s": "他圆圆的脸上有一对可爱的酒窝。",
"m": "His round face had two cute dimples."
},
{
"c": "look",
"s": "老师戴着一副眼镜，看起来很斯文。",
"m": "Teacher wore glasses and looked refined."
},
{
"c": "look",
"s": "妈妈的眼睛里布满了红丝，一看就知道她没睡好。",
"m": "Mum's eyes were bloodshot; she hadn't slept."
},
{
"c": "look",
"s": "他满头大汗，衣服都湿透了。",
"m": "He was drenched in sweat."
},
{
"c": "look",
"s": "小狗摇着尾巴，用湿湿的鼻子蹭我的手。",
"m": "The puppy wagged its tail and nuzzled my hand."
},
{
"c": "scene",
"s": "天空乌云密布，一场大雨就要来了。",
"m": "Dark clouds gathered; a storm was coming."
},
{
"c": "scene",
"s": "倾盆大雨哗啦啦地下个不停。",
"m": "Pouring rain kept crashing down."
},
{
"c": "scene",
"s": "操场上人山人海，热闹极了。",
"m": "The field was packed and lively."
},
{
"c": "scene",
"s": "教室里安静得连一根针掉在地上都听得见。",
"m": "You could hear a pin drop in the classroom."
},
{
"c": "scene",
"s": "公园里绿树成荫，鸟儿在枝头唱歌。",
"m": "The park was shady with trees; birds sang."
},
{
"c": "scene",
"s": "夜市里灯火通明，到处都是叫卖声。",
"m": "The night market was ablaze with lights and hawkers' cries."
},
{
"c": "scene",
"s": "烈日当空，地面热得像火炉一样。",
"m": "The sun blazed; the ground was hot as an oven."
},
{
"c": "scene",
"s": "一阵凉风吹来，树叶沙沙作响。",
"m": "A cool wind made the leaves rustle."
},
{
"c": "scene",
"s": "夕阳西下，天边被染成了一片橘红色。",
"m": "At sunset the sky turned orange-red."
},
{
"c": "scene",
"s": "巴士上挤满了人，连站的地方都没有。",
"m": "The bus was so packed there was no room to stand."
},
{
"c": "time",
"s": "就在这时，",
"m": "Just at that moment,"
},
{
"c": "time",
"s": "过了一会儿，",
"m": "After a while,"
},
{
"c": "time",
"s": "突然，",
"m": "Suddenly,"
},
{
"c": "time",
"s": "不知过了多久，",
"m": "After who knows how long,"
},
{
"c": "time",
"s": "第二天一早，",
"m": "Early the next morning,"
},
{
"c": "time",
"s": "一转眼，",
"m": "In the blink of an eye,"
},
{
"c": "time",
"s": "正当我不知道该怎么办的时候，",
"m": "Just as I didn't know what to do,"
},
{
"c": "time",
"s": "没过多久，",
"m": "Before long,"
},
{
"c": "time",
"s": "说时迟，那时快，",
"m": "In a flash,"
},
{
"c": "time",
"s": "从那天起，",
"m": "From that day on,"
},
{
"c": "talk",
"s": "他结结巴巴地说：\"我……我不是故意的。\"",
"m": "He stammered, \"I… I didn't mean it.\""
},
{
"c": "talk",
"s": "她轻声细语地安慰我。",
"m": "She comforted me softly."
},
{
"c": "talk",
"s": "他大声地喊道：\"快来帮忙！\"",
"m": "He shouted, \"Come and help!\""
},
{
"c": "talk",
"s": "妈妈语重心长地对我说：\"做人要诚实。\"",
"m": "Mum earnestly told me to be honest."
},
{
"c": "talk",
"s": "他吞吞吐吐地说出了真相。",
"m": "He hesitantly told the truth."
},
{
"c": "talk",
"s": "老师笑眯眯地问：\"谁愿意试一试？\"",
"m": "Teacher asked with a smile, \"Who wants to try?\""
},
{
"c": "talk",
"s": "她哽咽着说：\"谢谢你……\"",
"m": "She choked out, \"Thank you…\""
},
{
"c": "talk",
"s": "他理直气壮地说：\"这不是我的错！\"",
"m": "He insisted boldly, \"It's not my fault!\""
},
{
"c": "talk",
"s": "我鼓起勇气说：\"对不起，是我做错了。\"",
"m": "I gathered courage: \"Sorry, I was wrong.\""
},
// ===== Batch 2 (added) =====
{"c": "open", "s": "\"砰\"的一声，一个足球重重地撞在了玻璃窗上。", "m": "\"Bang!\" A football slammed into the window."},
{"c": "open", "s": "这是我第一次站在这么大的舞台上。", "m": "It was my first time standing on such a big stage."},
{"c": "open", "s": "清晨，第一缕阳光从窗帘的缝隙里照了进来。", "m": "At dawn, the first ray of sunlight came through the curtains."},
{"c": "open", "s": "一提起奶奶，我的脑海里就会浮现出她慈祥的笑容。", "m": "Whenever Grandma is mentioned, I picture her kind smile."},
{"c": "open", "s": "\"同学们，我有一个好消息要宣布！\"老师笑眯眯地走进课室。", "m": "\"Class, I have good news!\" Teacher walked in smiling."},
{"c": "end", "s": "这次经历让我懂得：失败并不可怕，重要的是从中学习。", "m": "This taught me failure isn't scary; what matters is learning from it."},
{"c": "end", "s": "我相信，只要坚持下去，总有一天会成功。", "m": "I believe success will come if I keep going."},
{"c": "end", "s": "看着大家的笑脸，我觉得所有的辛苦都是值得的。", "m": "Seeing everyone's smiles, all the hard work felt worth it."},
{"c": "end", "s": "那一天，我真正长大了。", "m": "That day, I truly grew up."},
{"c": "end", "s": "我在心里默默地说：\"谢谢你，我的好朋友。\"", "m": "I said silently in my heart, \"Thank you, my good friend.\""},
{"c": "joy", "s": "我的心里像开满了鲜花一样。", "m": "My heart felt like it was full of blooming flowers."},
{"c": "joy", "s": "我激动得跳了起来，大声欢呼：\"我做到了！\"", "m": "I jumped up and cheered, \"I did it!\""},
{"c": "joy", "s": "一股喜悦从心底涌了上来。", "m": "Joy welled up from deep in my heart."},
{"c": "joy", "s": "弟弟拍着手，笑得前俯后仰。", "m": "My brother clapped and laughed till he rocked back and forth."},
{"c": "sad", "s": "我的心像被一块大石头压着，喘不过气来。", "m": "My heart felt crushed under a big stone."},
{"c": "sad", "s": "泪水模糊了我的双眼。", "m": "Tears blurred my eyes."},
{"c": "sad", "s": "我呆呆地站在那里，一句话也说不出来。", "m": "I stood there blankly, unable to say a word."},
{"c": "sad", "s": "一想到再也见不到它，我就忍不住哭了起来。", "m": "Thinking I'd never see it again, I burst into tears."},
{"c": "fear", "s": "我吓得倒吸了一口冷气。", "m": "I gasped in fright."},
{"c": "fear", "s": "我的心提到了嗓子眼。", "m": "My heart leapt into my throat."},
{"c": "fear", "s": "一阵寒意从脚底一直冒到头顶。", "m": "A chill crept from my feet to the top of my head."},
{"c": "fear", "s": "我屏住呼吸，连大气也不敢出。", "m": "I held my breath, not daring to breathe."},
{"c": "anger", "s": "他的眉头皱成了一个\"川\"字。", "m": "His brows knitted into a deep frown."},
{"c": "anger", "s": "我气得咬牙切齿，恨不得马上找他理论。", "m": "I gritted my teeth, wanting to confront him at once."},
{"c": "anger", "s": "他把门\"砰\"的一声关上，头也不回地走了。", "m": "He slammed the door and left without looking back."},
{"c": "regret", "s": "我低着头，手指不停地搓着衣角。", "m": "Head down, I kept twisting the corner of my shirt."},
{"c": "regret", "s": "我恨自己为什么那么粗心。", "m": "I hated myself for being so careless."},
{"c": "regret", "s": "我的心里充满了悔意，久久不能平静。", "m": "I was filled with regret and couldn't calm down."},
{"c": "grat", "s": "我感动得热泪盈眶。", "m": "I was so moved that tears filled my eyes."},
{"c": "grat", "s": "这份温暖，我会永远记在心里。", "m": "I will always remember this warmth."},
{"c": "grat", "s": "我望着他，心里有千言万语，却不知道从何说起。", "m": "I had a thousand words for him but didn't know where to start."},
{"c": "surp", "s": "我愣住了，好半天才回过神来。", "m": "I was stunned and took a long time to come to my senses."},
{"c": "surp", "s": "\"什么？这是真的吗？\"我不敢相信自己的耳朵。", "m": "\"What? Is it true?\" I couldn't believe my ears."},
{"c": "surp", "s": "全场一下子安静了下来，大家都惊呆了。", "m": "The whole hall fell silent; everyone was stunned."},
{"c": "act", "s": "他接过奖杯，高高地举过头顶。", "m": "He took the trophy and raised it high above his head."},
{"c": "act", "s": "我飞快地跑到门口，一把拉开了大门。", "m": "I dashed to the door and flung it open."},
{"c": "act", "s": "她轻轻地抚摸着小猫的头。", "m": "She gently stroked the kitten's head."},
{"c": "act", "s": "他紧紧地咬着嘴唇，努力不让眼泪流下来。", "m": "He bit his lip hard, trying not to cry."},
{"c": "act", "s": "我们手拉着手，围成了一个圆圈。", "m": "We held hands and formed a circle."},
{"c": "act", "s": "他伸出颤抖的手，接过了那封信。", "m": "He reached out a trembling hand and took the letter."},
{"c": "act", "s": "我一个转身，把球传给了队友。", "m": "I spun round and passed the ball to my teammate."},
{"c": "act", "s": "她踮着脚尖，在舞台上轻盈地转着圈。", "m": "On tiptoe, she twirled lightly on the stage."},
{"c": "look", "s": "奶奶的手粗糙得像老树皮。", "m": "Grandma's hands were as rough as old bark."},
{"c": "look", "s": "他的眼睛里闪着自信的光芒。", "m": "His eyes shone with confidence."},
{"c": "look", "s": "妹妹嘟着小嘴，一副委屈的样子。", "m": "My sister pouted, looking hard done by."},
{"c": "look", "s": "他累得脸色发白，嘴唇也干裂了。", "m": "He was pale with exhaustion, his lips cracked."},
{"c": "look", "s": "她脸上的笑容像花儿一样灿烂。", "m": "Her smile was as bright as a flower."},
{"c": "scene", "s": "雨后的天空格外蓝，一道彩虹挂在天边。", "m": "After the rain the sky was extra blue, with a rainbow on the horizon."},
{"c": "scene", "s": "海浪一阵阵地拍打着沙滩。", "m": "Waves lapped the beach again and again."},
{"c": "scene", "s": "课室里乱成一团，有的同学在叫，有的在跑。", "m": "The classroom was chaos: some shouting, some running."},
{"c": "scene", "s": "月光像水一样洒在地上。", "m": "Moonlight spread over the ground like water."},
{"c": "scene", "s": "街上灯笼高挂，到处洋溢着节日的气氛。", "m": "Lanterns hung high; festive spirit filled the streets."},
{"c": "scene", "s": "医院的走廊冷冷清清，只听见脚步声在回响。", "m": "The hospital corridor was empty, footsteps echoing."},
{"c": "time", "s": "一眨眼的工夫，", "m": "In the blink of an eye,"},
{"c": "time", "s": "等我回过神来，", "m": "By the time I came to my senses,"},
{"c": "time", "s": "不一会儿，", "m": "Soon,"},
{"c": "time", "s": "时间一分一秒地过去了，", "m": "Time ticked by, second by second,"},
{"c": "time", "s": "话音刚落，", "m": "Just as the words were spoken,"},
{"c": "talk", "s": "她激动地喊道：\"我们赢了！我们赢了！\"", "m": "She shouted excitedly, \"We won! We won!\""},
{"c": "talk", "s": "他小声地嘀咕着：\"这下可糟了……\"", "m": "He muttered, \"Now I'm in trouble…\""},
{"c": "talk", "s": "奶奶拉着我的手，慢慢地说：\"孩子，做人要善良。\"", "m": "Grandma held my hand: \"Child, be kind.\""},
{"c": "talk", "s": "他拍着胸口保证：\"放心吧，交给我！\"", "m": "He thumped his chest: \"Leave it to me!\""},
{"c": "talk", "s": "我支支吾吾地说不出话来。", "m": "I hemmed and hawed, unable to answer."},
{"c": "talk", "s": "教练大声鼓励我们：\"坚持住，最后五分钟！\"", "m": "Coach shouted, \"Hang in there, five more minutes!\""}
];
// upgrades: plain sentence -> best vivid rewrite (first option correct)
const upgrades = [
{l:1,plain:'我很高兴。',o:['我高兴得一蹦三尺高，脸上露出了灿烂的笑容。','我非常非常非常高兴。','我高兴得眼泪像断了线的珍珠。','我很高兴得很开心。'],e:'Show the feeling with actions and expressions; don\'t just add 非常.'},
{l:1,plain:'我很紧张。',o:['我的心怦怦直跳，手心全是冷汗。','我紧张，紧张，好紧张。','我的脸上露出了灿烂的笑容。','我很紧张地紧张起来。'],e:'Heartbeat + sweaty palms = 紧张.'},
{l:1,plain:'他很生气。',o:['他气得脸红脖子粗，把拳头握得紧紧的。','他非常生气，真的很生气。','他乐得手舞足蹈。','他生气得很生气。'],e:'Red face + clenched fists show anger.'},
{l:1,plain:'妹妹哭了。',o:['妹妹的眼泪像断了线的珍珠，一颗颗地掉下来。','妹妹哭了，哭了很久很久。','妹妹笑得合不拢嘴。','妹妹哭得很哭。'],e:'A simile makes the crying vivid.'},
{l:2,plain:'我做错了事，很惭愧。',o:['我的脸红得像熟透的苹果，惭愧地低下了头。','我做错了事，很惭愧很惭愧。','我理直气壮地抬起头。','我惭愧得很开心。'],e:'Red face + lowered head = shame.'},
{l:2,plain:'我很害怕。',o:['我吓得双腿发软，牙齿不停地打颤。','我很怕，非常怕，超级怕。','我高兴得睡不着觉。','我害怕得很勇敢。'],e:'Physical reactions show fear.'},
{l:2,plain:'我很感动。',o:['一股暖流涌上我的心头，我的眼睛湿润了。','我很感动，真的很感动。','我气得直跺脚。','我感动得生气了。'],e:'Warmth + moist eyes = moved.'},
{l:2,plain:'教室里很安静。',o:['教室里安静得连一根针掉在地上都听得见。','教室里很安静，没有声音，很安静。','教室里人山人海，热闹极了。','教室里安静得很吵。'],e:'Exaggeration (pin drop) makes silence vivid.'},
{l:2,plain:'天气很热。',o:['烈日当空，地面热得像火炉一样。','天气很热，很热，热死了。','一阵凉风吹来，舒服极了。','天气热得很冷。'],e:'Simile: ground like an oven.'},
{l:2,plain:'他跑得很快。',o:['他像一阵风一样冲了出去，一下子就不见了。','他跑得很快很快很快。','他慢吞吞地走着。','他跑得很快地慢。'],e:'Simile: like the wind.'},
{l:2,plain:'我很惊讶。',o:['我惊讶得张大了嘴巴，半天说不出话来。','我很惊讶，太惊讶了。','我无精打采地走回家。','我惊讶得很平静。'],e:'Open mouth, speechless = surprise.'},
{l:3,plain:'爷爷很老了。',o:['爷爷的头发全白了，脸上布满了深深的皱纹。','爷爷很老很老了。','爷爷有一双水汪汪的大眼睛。','爷爷老得很年轻。'],e:'Describe appearance details.'},
{l:3,plain:'我很失望。',o:['我的心一下子沉到了谷底，一阵失落感涌上心头。','我很失望，非常失望。','我心里乐开了花。','我失望得很满意。'],e:'Heart sinking = disappointment.'},
{l:3,plain:'妈妈很累。',o:['妈妈的眼睛里布满了红丝，说话的声音也有气无力。','妈妈很累，累极了，真的很累。','妈妈眉开眼笑，精神很好。','妈妈累得很有精神。'],e:'Bloodshot eyes, weak voice show tiredness.'},
{l:3,plain:'他走进房间，怕吵醒弟弟。',o:['他蹑手蹑脚地走进房间，生怕吵醒弟弟。','他大摇大摆地走进房间。','他很快很快地走进房间。','他走进房间走得很怕。'],e:'蹑手蹑脚 = tiptoe.'},
{l:3,plain:'巴士上很多人。',o:['巴士上挤满了人，连站的地方都没有。','巴士上很多人，很多很多人。','巴士上空空荡荡，一个人也没有。','巴士上很多人得很少。'],e:'Show how crowded it is.'},
{l:3,plain:'他说话时很紧张。',o:['他结结巴巴地说："我……我不是故意的。"','他紧张地说话说得很紧张。','他理直气壮地大声说话。','他说话说得很开心。'],e:'Stammering shows nervousness.'},
{l:4,plain:'我后悔说谎。',o:['我真想时间能倒流，要是当时我没有说谎就好了。','我后悔，后悔，太后悔了。','我得意洋洋地笑了。','我后悔得很得意。'],e:'"If only…" expresses regret.'},
{l:4,plain:'下大雨了。',o:['天空乌云密布，不一会儿，倾盆大雨就哗啦啦地下了起来。','下大雨了，雨很大很大。','夕阳西下，天边一片橘红。','下大雨了，天气很晴朗。'],e:'Build up the scene step by step.'},
{l:4,plain:'老师安慰我。',o:['老师轻轻地拍了拍我的肩膀，温柔地说："别灰心，下次再努力。"','老师安慰我，安慰了很久。','老师皱着眉头，严厉地看着我。','老师安慰我得很生气。'],e:'Action + words make the scene come alive.'},
// ===== Batch 2 (added) =====
{"l": 2, "plain": "我很累。", "o": ["我累得腰酸背痛，一倒在床上就睡着了。", "我很累很累，累得很累。", "我精神百倍，一点也不想睡。", "我累得很精神。"], "e": "Show tiredness with body reactions."},
{"l": 2, "plain": "她很开心。", "o": ["她的脸上笑开了花，连走路都蹦蹦跳跳的。", "她很开心，非常开心。", "她垂头丧气地坐着。", "她开心得哭得很伤心。"], "e": "Expression + action."},
{"l": 2, "plain": "外面很吵。", "o": ["外面的汽车喇叭声、叫卖声混成一片，吵得我捂住了耳朵。", "外面很吵，很吵，很吵。", "外面安静得连针掉在地上都听得见。", "外面吵得很安静。"], "e": "List the sounds; show the reaction."},
{"l": 3, "plain": "他很害羞。", "o": ["他低着头，脸红得像个苹果，说话的声音小得像蚊子。", "他很害羞，真的非常害羞。", "他大摇大摆地走上台。", "他害羞得很大胆。"], "e": "Face + voice details."},
{"l": 3, "plain": "食物很好吃。", "o": ["热腾腾的鸡饭香气扑鼻，我一口接一口，吃得津津有味。", "食物很好吃，好吃极了，很好吃。", "饭菜又冷又硬，难以下咽。", "食物好吃得很难吃。"], "e": "Use smell, sight and action."},
{"l": 3, "plain": "我很想家。", "o": ["夜深了，我望着窗外的月亮，眼前浮现出妈妈的笑容，鼻子一酸。", "我很想家，非常想家。", "我玩得开心极了，一点也不想回家。", "我想家想得很高兴。"], "e": "Setting + memory + feeling."},
{"l": 4, "plain": "比赛很紧张。", "o": ["比分是一比一，时间只剩最后一分钟，全场观众都屏住了呼吸。", "比赛很紧张，非常非常紧张。", "比赛轻轻松松，大家都在打瞌睡。", "比赛紧张得很轻松。"], "e": "Use concrete details (score, time, crowd)."},
{"l": 4, "plain": "我决定去道歉。", "o": ["我在门口站了很久，深吸了一口气，终于鼓起勇气敲了敲门。", "我决定去道歉，就去道歉了。", "我理直气壮地转身走了。", "我决定去道歉得很快。"], "e": "Show the hesitation before the action."}
];
// fills: choose the phrase that best fits the moment
const fills = [
{l:1,q:'考试成绩发下来了，我考了满分，（　）。',o:['我高兴得一蹦三尺高','我的心一下子沉到了谷底','我气得直跺脚','我吓得双腿发软'],e:'满分 → 开心.'},
{l:1,q:'我不小心打破了妈妈心爱的花瓶，（　）。',o:['我吓得脸色苍白，一动也不敢动','我笑得合不拢嘴','我乐得手舞足蹈','我心里像吃了蜜一样甜'],e:'打破花瓶 → 害怕.'},
{l:1,q:'看着好朋友搬走的背影，（　）。',o:['我的鼻子一酸，眼泪在眼眶里打转','我高兴得一整晚睡不着','我气得脸红脖子粗','我惊讶得张大了嘴巴'],e:'离别 → 难过.'},
{l:2,q:'轮到我上台演讲了，（　）。',o:['我的心怦怦直跳，手心全是冷汗','我无精打采地走回家','我心里像吃了蜜一样甜','我恨不得找个地洞钻进去'],e:'上台前 → 紧张.'},
{l:2,q:'同学冤枉我偷了他的钱，（　）。',o:['我气得浑身发抖，拳头握得紧紧的','我笑得合不拢嘴','我感激地望着他','我心里乐开了花'],e:'被冤枉 → 生气.'},
{l:2,q:'我发高烧时，邻居阿姨连夜送我去医院，（　）。',o:['我的眼睛湿润了，心里充满了感激','我气呼呼地转过身去','我吓得牙齿打颤','我得意洋洋地笑了'],e:'被帮助 → 感激.'},
{l:2,q:'我说谎被妈妈发现了，（　）。',o:['我的脸红得像熟透的苹果，不敢看妈妈的眼睛','我高兴得手舞足蹈','我理直气壮地大笑','我兴奋得睡不着觉'],e:'说谎被发现 → 惭愧.'},
{l:2,q:'（　），一个小男孩突然冲到马路上。',o:['就在这时','从那以后','这真是难忘的一天','第二天一早，我暗暗下定决心'],e:'Sudden event → 就在这时.'},
{l:3,q:'推开门，我看到全班同学为我准备了生日惊喜，（　）。',o:['我揉了揉眼睛，不敢相信眼前的一切','我的心像被刀割一样痛','我气得直跺脚','我垂头丧气地坐在角落'],e:'惊喜 → 惊讶.'},
{l:3,q:'比赛只剩最后十秒，（　），他一脚把球踢进了球门！',o:['说时迟，那时快','不知过了多久','从那天起','第二天一早'],e:'Split-second action → 说时迟，那时快.'},
{l:3,q:'（　）"不好了，着火了！"一声尖叫打破了宁静。',o:['那是一个闷热的下午，大家都在午睡。','我终于明白了一个道理。','从那以后，我再也不粗心了。','这真是难忘的一天！'],e:'An opening sets the scene before the event.'},
{l:3,q:'这件事让我明白了一个道理：（　）。',o:['答应别人的事，就一定要做到','我的心怦怦直跳','天空乌云密布','就在这时'],e:'A lesson (道理) is a statement of value.'},
{l:3,q:'我急忙走过去，（　），把老奶奶扶了起来。',o:['小心翼翼地弯下腰','气得脸红脖子粗','笑得合不拢嘴','蹑手蹑脚地离开'],e:'Helping action fits.'},
{l:4,q:'输了比赛，教练没有骂我们，（　）。',o:['他语重心长地说："输了不要紧，重要的是从中学习。"','他理直气壮地说："不是我的错！"','他结结巴巴地说："我……我不知道。"','他乐得手舞足蹈'],e:'Coach encouraging → 语重心长.'},
{l:4,q:'在漆黑的小巷里，我听到身后传来脚步声，（　）。',o:['我全身发抖，好像掉进了冰窖','我心里像吃了蜜一样甜','我的眼睛湿润了，心里充满了感激','我笑眯眯地回头打招呼'],e:'黑暗 + 脚步声 → 害怕.'},
{l:4,q:'得知真相后，我才知道错怪了他，（　）。',o:['一股内疚感涌上了我的心头','我高兴得一蹦三尺高','我气得浑身发抖','我兴奋得一整晚都睡不着'],e:'错怪别人 → 内疚.'},
// ===== Batch 2 (added) =====
{"l": 2, "q": "看到小狗被困在水沟里，（　），把它抱了上来。", "o": ["我一个箭步冲过去", "我无精打采地走开", "我笑得合不拢嘴", "我气得直跺脚"], "e": "Quick helpful action."},
{"l": 2, "q": "妈妈的生日快到了，（　）：送什么礼物好呢？", "o": ["我心想", "从那以后", "这真是难忘的一天", "天空乌云密布"], "e": "Inner thought → 我心想."},
{"l": 3, "q": "我在台上忘了词，（　），恨不得马上逃下台。", "o": ["我的脸一下子红到了耳根", "我高兴得手舞足蹈", "我感激地望着老师", "我惊讶得张大了嘴巴"], "e": "Embarrassment."},
{"l": 3, "q": "（　），我终于找到了丢失的钥匙。", "o": ["找了一个多小时", "从前", "这件事让我明白", "祝你生日快乐"], "e": "Time transition before a result."},
{"l": 3, "q": "听到弟弟得奖的消息，（　）。", "o": ["全家人都高兴得欢呼起来", "我吓得全身发抖", "我难过得说不出话", "我的心一下子沉到了谷底"], "e": "Good news → joy."},
{"l": 4, "q": "（　），他摔倒了，又爬起来；再摔倒，再爬起来。", "o": ["一次又一次", "从此以后", "总而言之", "话说回来"], "e": "Repetition shows perseverance."},
{"l": 4, "q": "\"你放心，我一定会帮你保守秘密的。\"（　）", "o": ["他拍着胸口保证", "他吞吞吐吐地说", "他大声地哭了起来", "他气呼呼地转过身去"], "e": "Promise → confident tone."},
{"l": 4, "q": "考试成绩公布了，（　），我终于考了全班第一！", "o": ["我揉了揉眼睛，再看一遍", "我垂头丧气地离开", "我恨不得找个地洞钻进去", "我心里像打翻了五味瓶"], "e": "Surprised disbelief at good news."}
];
// topic compositions: plot in order (起因→经过→高潮→结果→感想), one off-topic trap
const topics = [
{l:2,title:'一件让我感到惭愧的事',points:['事情是怎样发生的','你做错了什么','你为什么感到惭愧','你从中学到了什么'],
 plot:['数学测验时，我看到同桌的答案，就偷偷抄了。','老师发下考卷，我得了满分，同学们都称赞我。','可是同桌却考得不好，我心里很不是滋味。','我鼓起勇气向老师承认了错误。','我明白了：诚实比分数更重要。'],extra:['放学后，我和朋友去公园踢足球，玩得很开心。'],
 theme:{q:'这篇作文的重点应该放在哪里？',o:['"我"做错事后的内心感受和改正','测验的题目有多难','同桌的成绩','老师怎样批改考卷'],e:'题目关键词是"惭愧"。'},
 end:{q:'哪一个结尾最能扣紧题目？',o:['直到现在，想起那次抄答案的事，我的脸还会发烫。我告诉自己，再也不做让自己惭愧的事。','这真是快乐的一天！','后来我们一起去吃午餐。','我的数学成绩一直很好。'],e:'结尾要回到"惭愧"并点出道理。'}},
{l:2,title:'一次难忘的比赛',points:['是什么比赛','比赛前你做了什么准备','比赛中发生了什么事','你从比赛中学到了什么'],
 plot:['学校举办了一场校际足球赛，我被选为前锋。','比赛前，我们每天放学后都在操场练习。','比赛进入最后五分钟，我们还落后一球。','我把握机会，一脚射门，扳平了比分。','虽然最后没有赢，我却学会了永不放弃。'],extra:['那天晚上，我和家人去夜市吃了很多东西。'],
 theme:{q:'哪一个内容最应该详细描写？',o:['比赛中最紧张、最关键的时刻','去比赛场地的路线','比赛场地的大小','比赛后吃了什么'],e:'高潮部分要写得最详细。'},
 end:{q:'哪一个结尾最好？',o:['这场比赛虽然输了，但那最后五分钟的拼搏，让我永远难忘。','比赛完了，我们回家了。','我觉得足球很好玩。','明天还要上学。'],e:'扣紧"难忘"。'}},
{l:2,title:'我学会了一件事',points:['你学会了什么','学的时候遇到了什么困难','你怎样克服困难','学会后你有什么感受'],
 plot:['暑假时，爸爸决定教我骑脚车。','一开始，我总是掌握不好平衡，摔了好几次。','我想放弃，爸爸鼓励我不要怕，一步一步来。','经过一个星期的练习，我终于能自己骑了。','我明白了，只要不怕失败，就能学会新本领。'],extra:['我的好朋友送了我一本漫画书。'],
 theme:{q:'这篇作文的中心应该是什么？',o:['学习过程中克服困难','脚车有多贵','爸爸的工作','暑假去了哪里旅行'],e:'学会 = 过程 + 困难 + 克服。'},
 end:{q:'哪一个结尾最好？',o:['每次骑着脚车在公园里飞驰，我都会想起那个摔倒又站起来的自己。','我有一辆蓝色的脚车。','暑假过得很快。','然后我就回家睡觉了。'],e:'回扣"学会"和成长。'}},
{l:3,title:'答应别人的事一定要做到',points:['你答应了别人什么事','你为什么会答应','后来发生了什么事','你从中明白了什么'],
 plot:['我答应弟弟，星期六陪他去图书馆借书。','星期六早上，好朋友打电话约我去看电影。','我很想去看电影，可是想起了对弟弟的承诺。','我拒绝了朋友，陪弟弟去了图书馆。','看着弟弟开心的笑容，我明白答应别人的事一定要做到。'],extra:['图书馆旁边新开了一家快餐店。'],
 theme:{q:'这篇作文最重要的冲突是什么？',o:['"我"在遵守承诺和自己想做的事之间做选择','弟弟喜欢看什么书','电影好不好看','图书馆几点开门'],e:'冲突（矛盾）让故事更精彩。'},
 end:{q:'哪一个结尾最能点题？',o:['我终于明白，承诺就像一颗种子，只有守信用，它才会开出信任的花。答应别人的事，一定要做到。','那天的电影票很贵。','弟弟借了五本书。','我很喜欢去图书馆。'],e:'结尾要说出题目中的道理。'}},
{l:3,title:'一个让我敬佩的人',points:['这个人是谁','他（她）做了什么事','你为什么敬佩他（她）','你想向他（她）学习什么'],
 plot:['我们组屋楼下的清洁工人陈叔叔每天天还没亮就开始工作。','有一天下大雨，我看到他还在雨中清理垃圾槽。','我问他为什么不休息，他笑着说："大家住得干净，我就开心。"','从那以后，我总是把垃圾包好，还常常向他道谢。','我敬佩陈叔叔认真负责的精神，也要像他一样做好自己的事。'],extra:['我最喜欢的球星在比赛中进了三个球。'],
 theme:{q:'写"敬佩的人"，最重要的是——',o:['通过具体的事例表现这个人的优点','详细描写他穿什么衣服','列出他所有的家人','写自己最喜欢的食物'],e:'用事例表现人物品格。'},
 end:{q:'哪一个结尾最好？',o:['陈叔叔虽然只是一名平凡的清洁工人，却用汗水让我们的家园更美丽。他是我最敬佩的人。','陈叔叔今年五十岁。','我们的组屋有十二层。','下雨天要带伞。'],e:'回扣"敬佩"。'}},
{l:3,title:'一次误会',points:['误会是怎样发生的','你当时有什么感受','误会是怎样解开的','你从中学到了什么'],
 plot:['我发现自己的新钢笔不见了，就怀疑是同桌拿的。','我当着全班同学的面质问他，他红着脸说不是他。','我不相信，一整天都不理他。','放学时，我在书包的夹层里找到了钢笔。','我向同桌道歉，也学会了不要随便冤枉别人。'],extra:['那天食堂卖的鸡饭特别好吃。'],
 theme:{q:'哪个部分最能表现"误会"？',o:['"我"冤枉同桌和真相大白的对比','钢笔是在哪里买的','同桌的家住在哪里','老师上什么课'],e:'误会 → 真相，前后对比。'},
 end:{q:'哪一个结尾最好？',o:['这次误会让我明白，凡事要先查清楚，不能凭猜测冤枉别人。','我的钢笔是蓝色的。','第二天是星期六。','我很喜欢写字。'],e:'点出从误会中学到的道理。'}},
{l:3,title:'我终于成功了',points:['你想做成什么事','你遇到了什么困难','你怎样坚持下去','成功后你有什么感受'],
 plot:['我参加了学校的华文演讲比赛，这是我第一次上台。','练习时，我总是忘词，紧张得说不出话。','妈妈每天晚上陪我练习，还让我对着镜子演讲。','比赛那天，我深吸一口气，流利地完成了演讲，得了第二名。','我终于明白，成功是一点一滴的努力换来的。'],extra:['我家养的小猫生了三只小猫。'],
 theme:{q:'要写好"终于成功"，最需要写清楚的是——',o:['成功之前的困难和努力过程','奖品是什么','比赛在哪里举行','有多少人参加'],e:'"终于"说明过程不容易。'},
 end:{q:'哪一个结尾最好？',o:['捧着奖状，我想起那些对着镜子练习的夜晚。原来，每一次坚持都在为成功铺路。','比赛结束后，我们回家了。','我的奖状是红色的。','演讲比赛每年都有。'],e:'回扣努力与成功。'}},
{l:3,title:'一次助人为乐的经历',points:['你帮助了谁','当时发生了什么事','你是怎样帮助他（她）的','你有什么感受'],
 plot:['放学回家的路上，我看见一位老婆婆提着很重的菜篮。','她走得很慢，还差点儿在楼梯口摔倒。','我连忙跑过去扶住她，帮她把菜篮提到家门口。','老婆婆拉着我的手，连声道谢。','我心里甜滋滋的，原来帮助别人是一件快乐的事。'],extra:['我在网上买了一双新球鞋。'],
 theme:{q:'"助人为乐"的"乐"提醒我们要写什么？',o:['帮助别人后"我"心里的快乐','帮助的人有多老','菜篮里有什么菜','天气怎么样'],e:'题目的关键字要写到。'},
 end:{q:'哪一个结尾最好？',o:['看着老婆婆的笑容，我心里比吃了蜜还甜。原来，帮助别人，快乐的是自己。','老婆婆住在八楼。','我回家后做功课。','菜篮是绿色的。'],e:'点出"乐"。'}},
{l:4,title:'这件事改变了我',points:['你以前是怎样的','发生了什么事','这件事怎样改变了你','你现在有什么不同'],
 plot:['以前的我很懒惰，房间总是乱七八糟的，都要妈妈帮我收拾。','有一天，妈妈因为太累而病倒了。','看着躺在床上的妈妈，我才知道她每天有多辛苦。','我开始自己收拾房间，还帮忙洗碗、扫地。','现在的我不再依赖别人，妈妈也常常夸我长大了。'],extra:['我们学校举办了一年一度的运动会。'],
 theme:{q:'"改变"类作文最重要的结构是——',o:['写清楚改变前和改变后的对比','只写改变后的样子','只写别人的故事','写很多好词好句就可以'],e:'前后对比才能看出"改变"。'},
 end:{q:'哪一个结尾最好？',o:['妈妈病倒的那一天，让我从一个只会依赖别人的孩子，变成了懂得体谅父母的人。这件事真的改变了我。','妈妈后来去看医生了。','我的房间很大。','我喜欢吃妈妈煮的饭。'],e:'对比 + 点题。'}},
{l:4,title:'一个难忘的教训',points:['发生了什么事','你犯了什么错','结果怎样','你得到了什么教训'],
 plot:['考试前一个星期，我觉得自己都会了，每天只顾着玩手机。','妈妈提醒我复习，我总是说："不用担心！"','考试时，很多题目我都想不起来，急得满头大汗。','成绩发下来，我只考了五十分，难过得哭了。','我得到了一个教训：学习不能骄傲自满，要持之以恒。'],extra:['我的表哥在美国读书。'],
 theme:{q:'"教训"类作文的重点是——',o:['犯错的原因、后果和从中学到的道理','写别人怎样犯错','写考试的时间表','写自己的优点'],e:'原因 → 后果 → 教训。'},
 end:{q:'哪一个结尾最好？',o:['这张五十分的考卷，我一直留着。它时时提醒我：骄傲是学习最大的敌人。','考卷是星期五发的。','我的手机是新买的。','下次考试在十月。'],e:'把教训具体化，令人难忘。'}},
// ===== Batch 2 (added) =====
{"l": 2, "title": "我最难忘的一次旅行", "points": ["你去了哪里", "和谁一起去", "发生了什么难忘的事", "你有什么感受"], "plot": ["去年年底，我和家人到马来西亚的金马仑高原旅行。", "我们一起参观茶园，还到草莓园摘草莓。", "下山时，突然下起大雨，我们的车子在半路抛锚了。", "一位当地的叔叔冒雨帮我们修好了车，还不肯收钱。", "这次旅行让我难忘，因为我感受到了陌生人的善意。"], "extra": ["回到新加坡后，我开始准备新学年的课本。"], "theme": {"q": "写\"难忘的旅行\"，最重要的是——", "o": ["写出一件特别难忘的事和它带给你的感受", "把每天去的地方都列出来", "写酒店的房间有多大", "写飞机上吃了什么"], "e": "重点写\"难忘\"的事，不是流水账。"}, "end": {"q": "哪一个结尾最好？", "o": ["金马仑的草莓很甜，但最让我难忘的，是那位雨中修车的叔叔。他的善良，比风景更美。", "我们第二天就回家了。", "金马仑在马来西亚。", "我买了很多纪念品。"], "e": "扣紧\"难忘\"，点出意义。"}},
{"l": 2, "title": "我的好朋友", "points": ["他（她）是谁", "他（她）的外貌和性格", "你们之间发生了什么事", "你为什么珍惜这段友谊"], "plot": ["我的好朋友阿明个子小小的，却有一颗大大的心。", "他很喜欢帮助别人，同学有困难，他总是第一个伸出援手。", "有一次，我摔伤了脚，阿明每天帮我背书包、扶我上楼梯。", "在他的照顾下，我很快就能自己走路了。", "我很珍惜这段友谊，也要像阿明一样关心别人。"], "extra": ["那年的学校运动会在十月举行。"], "theme": {"q": "怎样才能把\"好朋友\"写得生动？", "o": ["用一件具体的事表现他的性格", "只写他的名字和年龄", "列出他喜欢的所有食物", "写他住在哪里"], "e": "事例最能表现人物。"}, "end": {"q": "哪一个结尾最好？", "o": ["人们常说\"患难见真情\"，阿明就是那个在我最需要时出现的朋友。我会永远珍惜他。", "阿明今年十二岁。", "我们一起上学。", "阿明的书包很重。"], "e": "点出友谊的珍贵。"}},
{"l": 3, "title": "一次失败的经历", "points": ["你在做什么事", "你为什么失败了", "失败后你有什么感受", "你从中学到了什么"], "plot": ["学校举办科学展览，我和组员决定做一个\"自动浇花器\"。", "我自以为很懂，没有听组员的意见，也没有好好测试。", "展览当天，浇花器一直漏水，把展台弄得一塌糊涂。", "评审摇摇头离开了，组员们都很失望，我也惭愧极了。", "我明白了：要虚心听取别人的意见，做事也要认真准备。"], "extra": ["我最喜欢的科目是美术。"], "theme": {"q": "\"失败\"类作文最重要的是什么？", "o": ["写清楚失败的原因，以及从中学到的道理", "只写失败时有多难过", "写别人为什么失败", "写成功的故事"], "e": "原因 + 反思。"}, "end": {"q": "哪一个结尾最好？", "o": ["那台漏水的浇花器，我一直留在房间里。每次看到它，我就提醒自己：骄傲会让人失败，虚心才能进步。", "展览在礼堂举行。", "我们的浇花器是绿色的。", "评审有三位。"], "e": "用具体物件点出教训。"}},
{"l": 3, "title": "一次感动的经历", "points": ["发生了什么事", "谁让你感动", "他（她）做了什么", "你有什么感受"], "plot": ["那天放学，突然下起倾盆大雨，我没有带伞。", "我只好冒雨跑去巴士站，全身都湿透了。", "这时，一位陌生的阿姨把她的伞撑在我的头上，自己却淋着雨。", "她一直陪我等到巴士来，才笑着离开。", "我心里充满了感动，决定以后也要这样帮助别人。"], "extra": ["我的哥哥很喜欢打篮球。"], "theme": {"q": "怎样才能把\"感动\"写出来？", "o": ["把对方的行为写细，再写出\"我\"内心的感受", "只写\"我很感动\"四个字", "写雨有多大", "写巴士的号码"], "e": "细节 + 心理描写。"}, "end": {"q": "哪一个结尾最好？", "o": ["我连阿姨的名字都不知道，可是那把伞下的温暖，我会永远记在心里。", "巴士终于来了。", "那天的雨很大。", "我回家后洗了澡。"], "e": "回扣\"感动\"。"}},
{"l": 3, "title": "我学会了独立", "points": ["以前的你是怎样的", "发生了什么事让你需要独立", "你是怎样做的", "你有什么收获"], "plot": ["以前，我什么事都依赖妈妈，连书包都要她帮我整理。", "有一次，妈妈出国工作一个星期，爸爸又常常加班。", "我只好学着自己起床、准备早餐、整理书包和复习功课。", "虽然一开始手忙脚乱，但一个星期后，我已经能把一切安排得井井有条。", "妈妈回来后惊讶地说：\"你长大了！\"我也为自己感到骄傲。"], "extra": ["那个星期天，电视上在播足球比赛。"], "theme": {"q": "这篇作文应该怎样安排？", "o": ["以前怎样 → 发生了什么 → 怎样做 → 收获（前后对比）", "只写妈妈出国的原因", "只写早餐吃什么", "从头到尾写别人"], "e": "对比结构。"}, "end": {"q": "哪一个结尾最好？", "o": ["那一个星期让我明白，独立不是一下子就会的，而是从一件件小事开始学会的。", "妈妈带了很多礼物回来。", "爸爸的工作很忙。", "我的书包是蓝色的。"], "e": "点出\"学会独立\"。"}},
{"l": 3, "title": "当我遇到困难的时候", "points": ["你遇到了什么困难", "你当时有什么感受", "你是怎样解决的", "你从中学到了什么"], "plot": ["五年级时，我的数学成绩一落千丈，测验只考了四十分。", "我很灰心，觉得自己再怎么努力也没有用。", "老师鼓励我把不会的题目写下来，每天放学后去问她。", "三个月后，我的数学考了八十分，老师和爸妈都为我高兴。", "我明白了：遇到困难不要放弃，只要找对方法，就能克服。"], "extra": ["我们班的壁报得了第一名。"], "theme": {"q": "这篇作文的转折点是什么？", "o": ["老师的鼓励和找到解决方法", "测验考了四十分", "五年级开学", "爸妈的工作"], "e": "从\"灰心\"到\"努力\"的转变。"}, "end": {"q": "哪一个结尾最好？", "o": ["现在，每当我遇到困难，我都会想起那张四十分的考卷，然后告诉自己：别放弃，办法总比困难多。", "数学是我最不喜欢的科目。", "老师住在学校附近。", "我的考卷是红色的。"], "e": "回扣题目，点出态度。"}},
{"l": 4, "title": "一件小事", "points": ["发生了什么小事", "你当时怎样想", "这件小事带来了什么影响", "你有什么体会"], "plot": ["那天在食堂，我看到一位清洁阿姨正吃力地收拾满桌的托盘。", "我想：反正不是我丢的，不关我的事。", "可是，一个低年级的小妹妹却默默地帮阿姨把托盘一个个放回去。", "我的脸一下子红了，也走过去一起帮忙，其他同学看到了，也纷纷加入。", "我体会到：小事不小，一个小小的好行为，也能带动更多人。"], "extra": ["我的妹妹喜欢弹钢琴。"], "theme": {"q": "写\"一件小事\"，怎样才能写得有深度？", "o": ["从小事中写出大道理和\"我\"的改变", "把小事写得越短越好", "写很多和小事无关的内容", "只写别人，不写自己的想法"], "e": "以小见大。"}, "end": {"q": "哪一个结尾最好？", "o": ["那天食堂里的一个小动作，像一颗小石子投进湖里，激起了一圈圈涟漪。原来，善良是会传染的。", "食堂的鸡饭很好吃。", "清洁阿姨每天都很忙。", "那天是星期二。"], "e": "比喻点题，有深度。"}},
{"l": 4, "title": "这一次，我做对了", "points": ["发生了什么事", "你面对什么选择", "你最后怎样做", "为什么说你\"做对了\""], "plot": ["考试时，坐在我旁边的同学偷偷把答案纸推到我面前。", "那道题我真的不会，心里很想看一眼。", "可是我想起爸爸说过：\"分数可以重考，诚信丢了就找不回来。\"", "我把纸推了回去，自己尽力作答，虽然那一题错了。", "这一次，我没有得到满分，却守住了诚实，我知道我做对了。"], "extra": ["我最喜欢的课外活动是游泳。"], "theme": {"q": "这篇作文最精彩的部分应该是——", "o": ["\"我\"内心的挣扎和最后的选择", "考试考了什么科目", "同学叫什么名字", "考场的座位怎样安排"], "e": "心理描写是关键。"}, "end": {"q": "哪一个结尾最好？", "o": ["那张没有满分的考卷，却是我最骄傲的一张，因为上面写满了我的诚实。", "考试在早上九点开始。", "那位同学后来转学了。", "我的铅笔断了。"], "e": "把\"做对了\"具体化。"}},
{"l": 2, "title": "一个下雨天", "points": ["那天发生了什么事", "下雨给你带来了什么麻烦", "后来怎样了", "你有什么感受"], "plot": ["星期五放学时，天空突然下起了倾盆大雨。", "我没有带伞，只好站在校门口等雨停。", "这时，同班的小华走过来，把她的雨伞和我一起撑。", "我们一路说说笑笑，雨好像也没那么可怕了。", "这个下雨天，因为有了朋友的陪伴，变得温暖起来。"], "extra": ["那年的圣诞节，我收到了一辆脚车。"], "theme": {"q": "写\"一个下雨天\"，除了写雨，还要写什么？", "o": ["雨天里发生的事和\"我\"的感受", "只写雨有多大", "写天气预报", "写雨伞的价钱"], "e": "环境只是背景，事情和感受才是重点。"}, "end": {"q": "哪一个结尾最好？", "o": ["那天的雨很大，可是那把小小的雨伞下，却有一个大大的温暖。", "雨停了以后，太阳出来了。", "我回家后吃了饭。", "小华的伞是黄色的。"], "e": "对比点题。"}},
{"l": 4, "title": "那一刻，我长大了", "points": ["发生了什么事", "\"那一刻\"是指什么时候", "你有什么改变", "你为什么觉得自己长大了"], "plot": ["爷爷中风住院，爸爸妈妈每天在医院和公司之间奔波。", "我看到妈妈在深夜还在厨房煮粥，眼睛里满是红丝。", "那一刻，我决定不再只顾着自己，要为家里分担一些。", "我开始照顾妹妹、整理家务，周末还陪爷爷做复健运动。", "我明白了，长大不是年龄的增加，而是懂得为别人着想。"], "extra": ["学校的图书馆新买了很多漫画书。"], "theme": {"q": "\"那一刻\"在作文中应该怎样处理？", "o": ["把触动\"我\"的那一个画面写得细致具体", "一笔带过就好", "写成一整天的流水账", "不用写，直接写结果"], "e": "关键时刻要放慢写。"}, "end": {"q": "哪一个结尾最好？", "o": ["看着厨房里妈妈疲惫的背影，那一刻，我知道我长大了。长大，就是学会心疼家人。", "爷爷住在中央医院。", "我们家住在十楼。", "妹妹今年五岁。"], "e": "回扣\"那一刻\"。"}}
];
// picture compositions: panels drawn with emoji; plot sentences in panel order
const pictures = [
{l:1,title:'打破玻璃窗',panels:[{bg:'#cfe8ff',em:'🏠  👦⚽  👦',t:'下午'},{bg:'#cfe8ff',em:'⚽💥🪟  😱',t:''},{bg:'#ffe9c7',em:'👦🙇  👨',t:''},{bg:'#d8f5d0',em:'👦🧹  👨🙂',t:''}],
 plot:['放学后，小明和朋友在组屋楼下踢足球。','小明一脚踢得太用力，球打破了邻居家的窗户。','小明没有逃走，他鼓起勇气向邻居叔叔道歉。','叔叔原谅了他，小明还帮忙把玻璃碎片扫干净。'],extra:['小明在课室里认真地上华文课。'],
 q:{q:'图三中，小明为什么低着头？',o:['他做错了事，感到惭愧，在向叔叔道歉。','他在找掉在地上的钱。','他很累，想睡觉。','他在系鞋带。'],e:'看人物的动作推测心情。'},
 theme:{q:'这组图画最适合表达什么道理？',o:['做错事要勇于承认，负起责任。','踢足球要用力。','窗户很容易坏。','邻居很凶。'],e:'看结尾的画面：道歉、帮忙。'}},
{l:1,title:'雨中送伞',panels:[{bg:'#9fb4c7',em:'🏫  ☔🌧️  👧😟',t:'放学时'},{bg:'#9fb4c7',em:'👦☂️ ➡️ 👧',t:''},{bg:'#9fb4c7',em:'👦☂️👧  🌧️',t:''},{bg:'#ffe9c7',em:'👧🎁 👦😊',t:'第二天'}],
 plot:['放学时下起了大雨，小美没有带伞，站在校门口很着急。','同班的志明看见了，走过来要和她一起撑伞。','两人撑着一把伞走回家，志明的肩膀都湿了。','第二天，小美送给志明一张感谢卡。'],extra:['小美和家人去动物园看熊猫。'],
 q:{q:'图一中，小美的心情怎样？',o:['着急','开心','生气','兴奋'],e:'下雨又没带伞，表情担心。'},
 theme:{q:'这组图画的主题是——',o:['同学之间互相帮助','下雨天不要出门','雨伞很贵','要早点回家'],e:'帮助 → 感谢。'}},
{l:2,title:'公园里的垃圾',panels:[{bg:'#d8f5d0',em:'🌳🌳  👨‍👩‍👦🧺  🌳',t:'星期天'},{bg:'#d8f5d0',em:'🗑️  🥤🍟📦  🚶‍♂️🚶‍♀️',t:''},{bg:'#d8f5d0',em:'👦🧤🛍️  🥤📦',t:''},{bg:'#d8f5d0',em:'👦🙂  👴👍  ♻️',t:''}],
 plot:['星期天，志伟和家人到公园野餐。','他们看到另一家人吃完东西后，把垃圾留在草地上就走了。','志伟戴上手套，把草地上的垃圾一一捡起来。','一位老爷爷看见了，对志伟竖起大拇指称赞他。'],extra:['志伟在家里玩电子游戏。'],
 q:{q:'图二和图三有什么对比？',o:['有人乱丢垃圾，志伟却主动捡垃圾。','两家人都在野餐。','天气从晴天变成雨天。','志伟从开心变成生气。'],e:'对比能突出人物的好品格。'},
 theme:{q:'这组图画最适合的题目是——',o:['爱护环境，从我做起','公园里的美食','一次快乐的旅行','我的新手套'],e:'中心：环保。'}},
{l:2,title:'地铁上的让座',panels:[{bg:'#e6e0ff',em:'🚇  👦📱  💺',t:'早上'},{bg:'#e6e0ff',em:'🤰  🚇  👦📱',t:''},{bg:'#e6e0ff',em:'👦🧍 ➡️ 💺🤰',t:''},{bg:'#e6e0ff',em:'🤰🙏  👦😊',t:''}],
 plot:['早上，阿杰坐在地铁上低头玩手机。','下一站，一位怀孕的阿姨上了车，车上已经没有座位了。','阿杰抬头看见了，马上站起来把座位让给她。','阿姨连声道谢，阿杰心里感到很快乐。'],extra:['阿杰在食堂里排队买午餐。'],
 q:{q:'阿杰让座前可能在想什么？',o:['"阿姨站着很危险，我应该让座。"','"我要赶快下车。"','"手机游戏真好玩，不用理她。"','"我肚子饿了。"'],e:'心理描写让作文更生动。'},
 theme:{q:'这组图画想告诉我们——',o:['要有礼貌，关心有需要的人。','坐地铁要玩手机。','地铁上人很多。','阿姨很累。'],e:'让座 = 体贴他人。'}},
{l:3,title:'迷路的小孩',panels:[{bg:'#fff1c7',em:'🛍️🏬  👧😭',t:'购物中心'},{bg:'#fff1c7',em:'👦👀  👧😭',t:''},{bg:'#fff1c7',em:'👦👧 ➡️ 🧑‍✈️🛎️',t:''},{bg:'#fff1c7',em:'👩🤗👧  👦🙂',t:''}],
 plot:['周末，购物中心里人山人海，一个小女孩站在角落里哭。','我走过去问她怎么了，原来她和妈妈走散了。','我牵着她的手，带她到服务台请工作人员广播。','不久，她的妈妈赶来了，紧紧抱住她，不停地向我道谢。'],extra:['我在购物中心买了一件新衣服就回家了。'],
 q:{q:'图三中，"我"为什么带小女孩去服务台？',o:['因为服务台可以广播，帮她找妈妈。','因为服务台有冰淇淋。','因为"我"想买东西。','因为小女孩想回家睡觉。'],e:'推测人物的行动原因。'},
 theme:{q:'哪一个结尾最能表达中心？',o:['看着她们母女团聚的画面，我觉得这是我做过最有意义的一件事。','购物中心晚上十点关门。','我买了一个汉堡包。','服务台的阿姨很漂亮。'],e:'结尾要表达感受与意义。'}},
{l:3,title:'诚实的孩子',panels:[{bg:'#d8f5d0',em:'🚶‍♂️  👛  🛣️',t:'放学路上'},{bg:'#d8f5d0',em:'👦🤔👛💵',t:''},{bg:'#cfe8ff',em:'👦👛 ➡️ 👮',t:'邻里警岗'},{bg:'#cfe8ff',em:'👵🙏  👦🙂  👮👍',t:'第二天'}],
 plot:['放学路上，志明看见一位老婆婆的钱包掉在地上，她却没有发现。','志明捡起钱包，看到里面有很多钱，心里有点犹豫。','他想了想，还是把钱包交给了邻里警岗的警察。','第二天，老婆婆找到志明，感激地向他道谢。'],extra:['志明和朋友在体育馆打篮球。'],
 q:{q:'图二中志明"犹豫"时，作文可以怎样写？',o:['写他的内心挣扎：想要钱，又想起要诚实。','写钱包是什么颜色。','写路上有几棵树。','写他的书包有多重。'],e:'内心描写是高分的关键。'},
 theme:{q:'这组图画的中心是——',o:['做人要诚实，拾金不昧','钱包要放好','警察很忙','放学要早点回家'],e:'诚实。'}},
{l:4,title:'火警',panels:[{bg:'#ffd6d6',em:'🏢🔥  💨',t:'晚上'},{bg:'#ffd6d6',em:'👦📞  👵🚪',t:''},{bg:'#ffd6d6',em:'👦👵 ➡️ 🚶‍♂️🪜',t:''},{bg:'#cfe8ff',em:'🚒👨‍🚒  👦👵  👏',t:''}],
 plot:['晚上，我闻到一股焦味，发现隔壁家冒出了浓烟。','我立刻打电话报警，然后去敲隔壁独居老婆婆的门。','我扶着老婆婆，从楼梯走到楼下安全的地方。','消防员很快赶到扑灭了大火，邻居们都称赞我冷静勇敢。'],extra:['我和家人在客厅里看足球比赛的直播。'],
 q:{q:'图三中，为什么他们走楼梯而不坐电梯？',o:['火灾时坐电梯很危险。','电梯在维修。','走楼梯可以运动。','老婆婆喜欢走楼梯。'],e:'常识也能让情节更合理。'},
 theme:{q:'这组图画表现了"我"什么品格？',o:['遇事冷静、勇敢地帮助别人','粗心大意','爱看电视','胆小怕事'],e:'报警 + 救人。'}},
{l:4,title:'坚持到底',panels:[{bg:'#d8f5d0',em:'🏃‍♂️🏃  🏁 2.4km',t:'体育课'},{bg:'#d8f5d0',em:'🏃‍♂️😫💦  🏃🏃',t:''},{bg:'#d8f5d0',em:'🧑‍🏫📣  🏃‍♂️💪',t:''},{bg:'#d8f5d0',em:'🏁🏃‍♂️😊  🎖️',t:''}],
 plot:['体育课上，老师要我们跑2.4公里，我一开始跑得很快。','跑到一半，我累得气喘吁吁，被同学们一个个超过。','老师在旁边大声鼓励我："不要放弃，你可以的！"','我咬紧牙关坚持到底，终于跑完全程，还打破了自己的纪录。'],extra:['我和妹妹在家里画画。'],
 q:{q:'图二到图三，"我"的心情有什么变化？',o:['从想放弃变成重新充满斗志','从开心变成生气','从害怕变成伤心','一直都很轻松'],e:'心情变化是情节的转折点。'},
 theme:{q:'这组图画最适合的题目是——',o:['坚持就是胜利','我的体育老师','一双新跑鞋','下雨天'],e:'中心：坚持。'}},
// ===== Batch 2 (added) =====
{"l": 1, "title": "小猫上树", "panels": [{"bg": "#d8f5d0", "em": "🌳🐱  👧😟", "t": "公园"}, {"bg": "#d8f5d0", "em": "👦👀 🌳🐱", "t": ""}, {"bg": "#d8f5d0", "em": "👦🪜 🐱", "t": ""}, {"bg": "#d8f5d0", "em": "👧🐱🤗 👦😊", "t": ""}], "plot": ["公园里，一只小猫爬到树上下不来，小女孩急得快哭了。", "一个男孩走过来，看到了树上的小猫。", "男孩找来一把梯子，小心地爬上去把小猫抱了下来。", "小女孩抱着小猫，开心地向男孩道谢。"], "extra": ["男孩在家里吃晚饭。"], "q": {"q": "图一中，小女孩为什么很着急？", "o": ["因为她的小猫爬到树上下不来。", "因为她迷路了。", "因为她肚子饿了。", "因为下雨了。"], "e": "看画面中的猫和女孩的表情。"}, "theme": {"q": "这组图画的主题是——", "o": ["乐于助人", "爬树很危险", "小猫很可爱", "公园很漂亮"], "e": "男孩帮助女孩。"}},
{"l": 2, "title": "食堂里的钱包", "panels": [{"bg": "#fff1c7", "em": "🍜 👦👛", "t": "食堂"}, {"bg": "#fff1c7", "em": "👦🚶 👛", "t": ""}, {"bg": "#fff1c7", "em": "👧👛 ➡️ 👩‍🏫", "t": ""}, {"bg": "#fff1c7", "em": "👩‍🏫👦👛 👧😊", "t": ""}], "plot": ["午餐时间，一个男同学在食堂吃面。", "他吃完离开时，钱包从口袋里掉在了地上。", "一个女同学捡到钱包，马上交给了老师。", "老师找到失主，男同学向女同学道谢。"], "extra": ["女同学在操场上跑步。"], "q": {"q": "图三中，女同学做了什么？", "o": ["把捡到的钱包交给老师", "把钱包放进自己的书包", "把钱包丢掉", "把钱包里的钱拿去买东西"], "e": "看箭头和人物。"}, "theme": {"q": "这组图画想告诉我们——", "o": ["拾金不昧，做人要诚实", "吃面要快", "钱包要买大一点的", "食堂人很多"], "e": "诚实。"}},
{"l": 2, "title": "生日惊喜", "panels": [{"bg": "#ffe0f0", "em": "👦👧🤫 🎂🎈", "t": "课室"}, {"bg": "#ffe0f0", "em": "👩‍🏫🚪 😮", "t": ""}, {"bg": "#ffe0f0", "em": "🎉👦👧🎂 👩‍🏫😭", "t": ""}, {"bg": "#ffe0f0", "em": "👩‍🏫🤗 👦👧📸", "t": ""}], "plot": ["同学们偷偷在课室里准备了蛋糕和气球。", "班主任推开门，惊讶得张大了嘴巴。", "大家一起唱生日歌，老师感动得流下了眼泪。", "最后，老师和大家一起拍了一张温馨的合照。"], "extra": ["同学们在考场里安静地考试。"], "q": {"q": "图三中，老师为什么流眼泪？", "o": ["因为她被同学们的心意感动了。", "因为她不喜欢蛋糕。", "因为她生病了。", "因为同学们太吵了。"], "e": "感动的眼泪。"}, "theme": {"q": "这组图画最适合的题目是——", "o": ["给老师的惊喜", "一次考试", "我的新书包", "下雨天"], "e": "生日惊喜。"}},
{"l": 3, "title": "沉迷游戏", "panels": [{"bg": "#e6e0ff", "em": "👦🎮🌙 🕛", "t": "深夜"}, {"bg": "#e6e0ff", "em": "🏫👦😴 👩‍🏫😠", "t": "第二天"}, {"bg": "#e6e0ff", "em": "📄❌ 👦😢", "t": ""}, {"bg": "#e6e0ff", "em": "👦📚⏰ 🎮📦", "t": ""}], "plot": ["深夜十二点，小明还躲在被子里玩手机游戏。", "第二天上课时，他困得睡着了，被老师批评。", "测验成绩发下来，他考得很差，难过得哭了。", "小明把游戏机收起来，定下时间表，认真复习。"], "extra": ["小明和家人去海边度假。"], "q": {"q": "图二中，小明为什么会在课堂上睡着？", "o": ["因为他前一晚玩游戏玩到很晚。", "因为课太无聊了。", "因为他生病了。", "因为他早上去跑步。"], "e": "图一和图二的因果关系。"}, "theme": {"q": "这组图画的中心是——", "o": ["知错能改，学会自律", "游戏很好玩", "上课可以睡觉", "测验很难"], "e": "从犯错到改正。"}},
{"l": 3, "title": "暴雨中的帮助", "panels": [{"bg": "#9fb4c7", "em": "🌧️🌧️ 👵🛍️💧", "t": "傍晚"}, {"bg": "#9fb4c7", "em": "👵🛍️🍊🍊 💥", "t": ""}, {"bg": "#9fb4c7", "em": "👦☂️👵 🍊", "t": ""}, {"bg": "#ffe9c7", "em": "🏠👵🙏 👦😊", "t": ""}], "plot": ["傍晚下起大雨，一位老婆婆提着购物袋在雨中走着。", "袋子突然破了，橘子滚得满地都是。", "一个男学生跑过来，帮她撑伞，又帮她捡起橘子。", "男学生送老婆婆回到家，老婆婆不停地道谢。"], "extra": ["男学生在图书馆里看书。"], "q": {"q": "图二发生了什么意外？", "o": ["购物袋破了，橘子滚了一地。", "老婆婆迷路了。", "雨伞被风吹走了。", "巴士开走了。"], "e": "看图二的画面。"}, "theme": {"q": "哪一个结尾最能表达中心？", "o": ["虽然我全身湿透，但看到婆婆的笑容，我觉得心里暖洋洋的。", "那天的雨下了很久。", "橘子很便宜。", "我家住在婆婆家附近。"], "e": "感受 + 意义。"}},
{"l": 4, "title": "球场上的意外", "panels": [{"bg": "#d8f5d0", "em": "⚽🏃‍♂️🏃  🥅", "t": "球赛"}, {"bg": "#d8f5d0", "em": "🏃‍♂️💥🤕 ⚽", "t": ""}, {"bg": "#d8f5d0", "em": "🏃‍♂️⚽❌ 🤝🤕", "t": ""}, {"bg": "#d8f5d0", "em": "👏👏 🏃‍♂️🤕😊", "t": ""}], "plot": ["校际足球赛进行得很激烈，我带着球冲向球门。", "对方的一名球员不小心摔倒，抱着腿痛得站不起来。", "我放弃了射门的机会，停下来扶起受伤的对手。", "全场观众站起来为我们鼓掌，对手也向我竖起大拇指。"], "extra": ["比赛结束后，我们去吃了冰淇淋。"], "q": {"q": "图三中，\"我\"放弃了什么？", "o": ["射门得分的机会", "比赛的奖杯", "\"我\"的球鞋", "队长的职位"], "e": "⚽❌ 表示不射门。"}, "theme": {"q": "这组图画表现了什么精神？", "o": ["体育精神：友谊比输赢更重要", "一定要赢", "踢足球很危险", "观众很多"], "e": "停下来救助对手。"}},
{"l": 4, "title": "寻找失主", "panels": [{"bg": "#cfe8ff", "em": "🚇💺📱 👧", "t": "地铁上"}, {"bg": "#cfe8ff", "em": "👧📱🤔 📞", "t": ""}, {"bg": "#cfe8ff", "em": "👧📞 ➡️ 👨😟", "t": ""}, {"bg": "#ffe9c7", "em": "👨📱🙏 👧😊", "t": "车站"}], "plot": ["在地铁上，一个女孩发现座位上有一部被遗忘的手机。", "女孩想了想，等手机响起来时，接了电话。", "打电话来的正是手机的主人，他非常着急。", "他们约在车站见面，失主拿回手机后，感激地向女孩道谢。"], "extra": ["女孩在家里帮妈妈洗碗。"], "q": {"q": "女孩为什么要接电话？", "o": ["因为打来的人可能是手机的主人。", "因为她想玩那部手机。", "因为电话铃声很好听。", "因为是她妈妈打来的。"], "e": "推测人物的想法。"}, "theme": {"q": "这组图画最适合的题目是——", "o": ["物归原主", "地铁之旅", "我的新手机", "一个电话"], "e": "帮失主找回手机。"}}
];

window.BANK_COMPO = {cats, phrases, upgrades, fills, topics, pictures};
})();

/* ---- PSLE format update: PSLE 看图写作 shows 5 pictures + 1 blank picture + 8 reference words (参考词语).
   Each story gets a 5th picture, a suggested idea for the blank 6th picture, and 8 reference words. ---- */
(function(){
  const X=[
    {p:{bg:'#ffe9c7',em:'👨👦💵 ➡️ 👨🙂',t:'晚上'},plot:'晚上，小明和爸爸带着零用钱去赔偿邻居叔叔。',b:'从那以后，小明只在球场上踢球，再也不在楼下踢了。',w:['踢足球','用力','打破','闯祸','鼓起勇气','道歉','原谅','负责任']},
    {p:{bg:'#9fb4c7',em:'👧☂️🧒  🌧️',t:'一个星期后'},plot:'一个星期后又下雨了，小美也把雨伞借给了没带伞的同学。',b:'小美心想：帮助别人，自己也会感到快乐。',w:['倾盆大雨','焦急','雨伞','撑伞','送回家','感激','礼物','乐于助人']},
    {p:{bg:'#d8f5d0',em:'👨‍👩‍👦♻️  🌳',t:'离开前'},plot:'离开前，一家人把垃圾分类，放进了回收箱。',b:'公园又变得干干净净，大家都觉得很开心。',w:['风和日丽','野餐','乱丢垃圾','皱起眉头','捡起','垃圾袋','称赞','爱护环境']},
    {p:{bg:'#e6e0ff',em:'👦🧍😊  🤰🙂',t:'下车时'},plot:'下车时，孕妇再次向小明道谢，小明心里甜甜的。',b:'小明决定以后坐车时，要多留意身边需要帮助的人。',w:['拥挤','低头','玩手机','孕妇','让座','站起来','感激','心里甜甜的']},
    {p:{bg:'#fff1c7',em:'👩🙏  👦😊',t:''},plot:'妈妈拉着小明的手，连声向他道谢。',b:'小明觉得帮助别人是一件快乐的事。',w:['购物中心','人山人海','走失','号啕大哭','安慰','询问处','广播','团聚']},
    {p:{bg:'#ffe0f0',em:'👩‍🏫👦  👏👏',t:'周会上'},plot:'周会上，老师表扬了小明拾金不昧的行为。',b:'小明明白了诚实比金钱更重要。',w:['放学路上','钱包','犹豫','拾金不昧','邻里警岗','失主','表扬','诚实']},
    {p:{bg:'#ffd6d6',em:'👨‍🚒👍  👦😊',t:''},plot:'消防员称赞小明临危不乱，救了老奶奶。',b:'小明知道遇到危险时，一定要保持冷静。',w:['浓烟','火警','惊慌','拨打995','楼梯','扶着','消防员','临危不乱']},
    {p:{bg:'#ffe9c7',em:'👦🎖️😊  👨👩👏',t:'回家后'},plot:'回到家，爸爸妈妈为小明感到骄傲。',b:'小明明白了只要坚持到底，就能成功。',w:['跑步','气喘吁吁','汗流浃背','想放弃','鼓励','咬紧牙关','终点','坚持到底']},
    {p:{bg:'#d8f5d0',em:'👧🐱🧺  👦😊',t:'傍晚'},plot:'傍晚，小美把小猫放进篮子，带回家好好照顾。',b:'小美和小明因为这件事成了好朋友。',w:['公园','喵喵','爬上','焦急','梯子','小心翼翼','抱着','爱护动物']},
    {p:{bg:'#fff4e6',em:'👦🙏  👧🥤😊',t:''},plot:'小明向小美道谢，还请她喝了一杯饮料。',b:'小美心想：把东西还给失主，自己也很开心。',w:['食堂','排队','掉了','钱包','捡起来','交给老师','失主','拾金不昧']},
    {p:{bg:'#ffe0f0',em:'👩‍🏫🎁😊  👦👧😄',t:''},plot:'老师打开同学们亲手做的贺卡，脸上露出了笑容。',b:'这是一个难忘的生日，老师和同学们的感情更好了。',w:['悄悄','布置','蛋糕','气球','惊喜','感动','热泪盈眶','拍照留念']},
    {p:{bg:'#d8f5d0',em:'👦⚽😄  🌳',t:'周末'},plot:'周末，小明和朋友去公园踢球，不再整天打游戏了。',b:'小明的成绩进步了，妈妈露出了欣慰的笑容。',w:['深夜','沉迷','游戏机','打瞌睡','批评','不及格','后悔','改正']},
    {p:{bg:'#ffe9c7',em:'👵🍊➡️👦😊',t:''},plot:'老奶奶送给小明几个橙子，小明有礼貌地道谢。',b:'小明浑身湿透了，心里却暖洋洋的。',w:['傍晚','倾盆大雨','提着','破了','滚了一地','撑着雨伞','送回家','乐于助人']},
    {p:{bg:'#ffe9c7',em:'👦🎁  👦🤕😊',t:'第二天'},plot:'第二天，小明带着礼物去探望受伤的队友。',b:'他们明白了比赛时友谊第一，比赛第二。',w:['球赛','激烈','撞倒','受伤','犯规','道歉','握手','友谊第一']},
    {p:{bg:'#ffe9c7',em:'👧😊  👩👍',t:'回家后'},plot:'回到家，妈妈听了这件事，竖起大拇指称赞小美。',b:'小美心想：设身处地为失主着想，就会把东西还给他。',w:['地铁','座位','手机','犹豫','打电话','焦急','失主','物归原主']}
  ];
  (window.BANK_COMPO.pictures||[]).forEach((p,i)=>{ const x=X[i]; if(!x||p.panels.length>=5) return; p.panels.push(x.p); p.plot.push(x.plot); p.words=x.w; p.blank=x.b; });
})();
