(function () {
  var __factories = {
  "src/data/gameData.js": function(__require) {
const TOPICS = ['marks', 'placement', 'salary', 'marriage', 'weight', 'screen_time'];

const PERSONALITIES = {
  gossip: {
    id: 'gossip',
    label: 'Gossip Hunter',
    emoji: '☕',
    badgeClass: 'badge-gossip',
    clueTip: 'Loves cousin drama',
  },
  upsc: {
    id: 'upsc',
    label: 'Sarkari / Rank Nerd',
    emoji: '📚',
    badgeClass: 'badge-upsc',
    clueTip: 'Loves IAS & exams',
  },
  feeder: {
    id: 'feeder',
    label: 'Mithai Feeder',
    emoji: '🧁',
    badgeClass: 'badge-feeder',
    clueTip: 'Wants you well-fed',
  },
  tech: {
    id: 'tech',
    label: 'CTC & Startup Bro',
    emoji: '💻',
    badgeClass: 'badge-tech',
    clueTip: 'Respects AI & equity',
  },
  sanskari: {
    id: 'sanskari',
    label: 'Sanskari Elder',
    emoji: '🙏',
    badgeClass: 'badge-sanskari',
    clueTip: 'Loves 5 AM & elders',
  },
};

const RELATIVES = [
  {
    id: 'sweety_bua',
    name: 'Sweety Bua',
    relation: 'Wedding Broadcast HQ',
    personality: 'gossip',
    prop: 'chai_cup',
  },
  {
    id: 'pammi_mausi',
    name: 'Pammi Mausi',
    relation: 'Chief Mithai Officer',
    personality: 'feeder',
    prop: 'laddoo',
  },
  {
    id: 'pinky_chachi',
    name: 'Pinky Chachi',
    relation: 'Front-Row Scout',
    personality: 'gossip',
    prop: 'phone',
  },
  {
    id: 'rakesh_chacha',
    name: 'Rakesh Chacha',
    relation: 'Coaching Encyclopedia',
    personality: 'upsc',
    prop: 'newspaper',
  },
  {
    id: 'kamlesh_fufa',
    name: 'Kamlesh Fufa',
    relation: 'Stage Posture Critic',
    personality: 'sanskari',
    prop: 'hand_fan',
  },
  {
    id: 'mahesh_mama',
    name: 'Mahesh Mama',
    relation: 'Angel Investor Uncle',
    personality: 'tech',
    prop: 'phone',
  },
  {
    id: 'nani_maa',
    name: 'Nani Maa',
    relation: 'Ghee Quality Inspector',
    personality: 'feeder',
    prop: 'laddoo',
  },
  {
    id: 'sushma_mami',
    name: 'Sushma Mami',
    relation: 'Tiffin Packing Pro',
    personality: 'feeder',
    prop: 'plate',
  },
  {
    id: 'bhola_tauji',
    name: 'Bhola Tauji',
    relation: 'Gazetted Officer Fan',
    personality: 'upsc',
    prop: 'newspaper',
  },
  {
    id: 'rohit_jiju',
    name: 'Rohit Jiju',
    relation: 'Bangalore ESOP Guru',
    personality: 'tech',
    prop: 'phone',
  },
  {
    id: 'anita_didi',
    name: 'Anita Didi',
    relation: 'Cousin Tea Collector',
    personality: 'gossip',
    prop: 'chai_cup',
  },
  {
    id: 'vikram_chacha',
    name: 'Vikram Chacha',
    relation: 'Crypto & AI Advisor',
    personality: 'tech',
    prop: 'notebook',
  },
  {
    id: 'kanta_dadi',
    name: 'Kanta Dadi',
    relation: 'Morning Pooja Captain',
    personality: 'sanskari',
    prop: 'beads',
  },
  {
    id: 'harish_mausa',
    name: 'Harish Mausa',
    relation: 'Cutoff Analyst',
    personality: 'upsc',
    prop: 'notebook',
  },
  {
    id: 'sunita_taiji',
    name: 'Sunita Taiji',
    relation: 'Mandap Etiquette Jury',
    personality: 'sanskari',
    prop: 'beads',
  },
  {
    id: 'mohan_kaka',
    name: 'Mohan Kaka',
    relation: 'UPSC Essay & Polity Uncle',
    personality: 'upsc',
    prop: 'newspaper',
  },
  {
    id: 'lucky_cousin',
    name: 'Lucky Bhaiya',
    relation: 'Bangalore AI Podcaster',
    personality: 'tech',
    prop: 'phone',
  },
  {
    id: 'geeta_buaji',
    name: 'Geeta Buaji',
    relation: 'Extra Gulab Jamun Captain',
    personality: 'feeder',
    prop: 'plate',
  },
];

const QUESTIONS = [
  {
    id: 'q_marks_1',
    topic: 'marks',
    text: 'Beta, last semester mein kitne percent aaye? Sharma ji ke bete ke toh 98.4% the!',
  },
  {
    id: 'q_marks_2',
    topic: 'marks',
    text: 'Maths aur coding mein back toh nahi lagi na? Sach batana, main kisi ko nahi bataunga.',
  },
  {
    id: 'q_marks_3',
    topic: 'marks',
    text: 'Result aaya toh WhatsApp group pe marksheet kyun nahi daali iss baar?',
  },
  {
    id: 'q_marks_4',
    topic: 'marks',
    text: 'Internal exams mein full attendance marks mile ya wahan bhi lab miss kar di?',
  },
  {
    id: 'q_marks_5',
    topic: 'marks',
    text: '10th aur 12th mein toh topper the, college aake CGPA kaise neeche aa gayi?',
  },
  {
    id: 'q_marks_6',
    topic: 'marks',
    text: 'Mera bhatija toh gold medal le aaya—tumhara convocation pe koi medal hai kya?',
  },
  {
    id: 'q_placement_1',
    topic: 'placement',
    text: 'Campus placement mein kaunsi company aayi? Google-Wipro kuch laga ki abhi bhi prep chal rahi hai?',
  },
  {
    id: 'q_placement_2',
    topic: 'placement',
    text: 'Final year khatam hone wala hai—interview call aa rahe hain ya LinkedIn pe bas repost kar rahe ho?',
  },
  {
    id: 'q_placement_3',
    topic: 'placement',
    text: 'Tumhare batch wale toh sab Bengaluru shift ho gaye, tumhara joining letter kab aa raha hai?',
  },
  {
    id: 'q_placement_4',
    topic: 'placement',
    text: "Yeh 'freelance consultant' matlab abhi offer letter wait kar rahe ho na?",
  },
  {
    id: 'q_placement_5',
    topic: 'placement',
    text: 'Layoffs ki khabar suni TV pe? Tumhari company mein sab safe toh hai na?',
  },
  {
    id: 'q_placement_6',
    topic: 'placement',
    text: 'Referral ki zaroorat ho toh bolna, mera beta toh HR ko direct call kar deta hai!',
  },
  {
    id: 'q_salary_1',
    topic: 'salary',
    text: 'Package kitna mila beta? In-hand batao, woh CTC wala number mat sunana!',
  },
  {
    id: 'q_salary_2',
    topic: 'salary',
    text: 'Appraisal kaisa raha iss saal? Sharma ji ka beta toh Nainital mein flat dekh raha hai.',
  },
  {
    id: 'q_salary_3',
    topic: 'salary',
    text: 'Startup mein salary time pe aati bhi hai ya sirf free coffee aur beanbag milte hain?',
  },
  {
    id: 'q_salary_4',
    topic: 'salary',
    text: 'PF aur bonus kaat ke mahine ke end mein ghar mein kitna bachta hai?',
  },
  {
    id: 'q_salary_5',
    topic: 'salary',
    text: 'Itni badi degree ke baad bhi rent pe reh rahe ho—EMI kab shuru karoge?',
  },
  {
    id: 'q_salary_6',
    topic: 'salary',
    text: 'Side income kuch ban rahi hai ya sirf chai-coffee pe salary uda rahe ho?',
  },
  {
    id: 'q_marriage_1',
    topic: 'marriage',
    text: 'Ab toh settle ho gaye ho—shaadi ka biodata WhatsApp kar doon? Ek bahut accha rishta hai!',
  },
  {
    id: 'q_marriage_2',
    topic: 'marriage',
    text: 'Agla number tumhara hi hai mandap mein! Koi pasand hai toh humein batao, hum baat chalayein.',
  },
  {
    id: 'q_marriage_3',
    topic: 'marriage',
    text: '30 ke baad ache matches kam ho jaate hain beta—ladki/ladka dekhna shuru karein kya?',
  },
  {
    id: 'q_marriage_4',
    topic: 'marriage',
    text: 'Shaadi ke baad abroad shift hoge ya yahin parents ke paas rahoge? Biodata bhej diya hai maine!',
  },
  {
    id: 'q_marriage_5',
    topic: 'marriage',
    text: 'Shaadi ka budget aur venue sab final kar rakha hai, bas tum haan toh bolo!',
  },
  {
    id: 'q_marriage_6',
    topic: 'marriage',
    text: 'Mummy roz poochti hain ki bahu/damaad kab laoge—ab aur kitna wait karwaoge?',
  },
  {
    id: 'q_weight_1',
    topic: 'weight',
    text: 'Arre ek hi samosa liya? Hostel mess ke baad aaj shaadi ka buffet bhi miss karoge kya?',
  },
  {
    id: 'q_weight_2',
    topic: 'weight',
    text: 'Plate mein bas do chaat papdi? Shaadi mein aaye ho, thoda ghar ka ghee-laddoo khao beta!',
  },
  {
    id: 'q_weight_3',
    topic: 'weight',
    text: 'Itna workout karke kya karoge? Ek extra gulab jamun khane se kuch nahi hota!',
  },
  {
    id: 'q_weight_4',
    topic: 'weight',
    text: 'Yeh protein shake peene se kya hota hai? Ek bowl dal makhani aur naan khao!',
  },
  {
    id: 'q_weight_5',
    topic: 'weight',
    text: 'Subah se sirf ek samosa khaya hai? Chaat aur jalebi counter abhi tak dekha hi nahi!',
  },
  {
    id: 'q_weight_6',
    topic: 'weight',
    text: 'Gym mein itne ghante paseena bahane ke baad shaadi ke rasmalai pe itna control kyun?',
  },
  {
    id: 'q_screen_1',
    topic: 'screen_time',
    text: 'Subah se dekh rahi hoon phone mein hi ghuse ho—kiski chatting chal rahi hai itni zaroori?',
  },
  {
    id: 'q_screen_2',
    topic: 'screen_time',
    text: 'Shaadi mein bhi laptop bag leke aaye ho? Raat ke 12 baje kaunse client ko reply de rahe ho?',
  },
  {
    id: 'q_screen_3',
    topic: 'screen_time',
    text: 'Aankhon ke neeche dark circles dekho! Reels dekhna kam karo aur neend poori lo.',
  },
  {
    id: 'q_screen_4',
    topic: 'screen_time',
    text: 'Har do minute mein notification baj raha hai—koi secret project hai ya cricket fantasy league?',
  },
  {
    id: 'q_screen_5',
    topic: 'screen_time',
    text: 'Khana khate waqt bhi ek haath mein phone hai—koi stock market chal raha hai kya?',
  },
  {
    id: 'q_screen_6',
    topic: 'screen_time',
    text: 'Poori baraat dance kar rahi hai aur tum kone mein charger dhoondh rahe ho?',
  },
];

const EXCUSES = [
  // GOSSIP (6)
  {
    id: 'ex_gossip_1',
    bestFor: 'gossip',
    topics: ['marriage', 'screen_time'],
    text: 'Woh sab chhodo, Pinky didi ke dulhe ka dance dekha aapne?',
    successReaction: 'Haan haan! Baat toh bilkul sahi pakdi, chal dikha video!',
    wrongReaction: 'Topic mat badal beta, pehle mere sawaal ka jawaab de!',
    reuseCaughtLine: 'Abhi 2 minute pehle yahi gossip di thi! Naya tea laao!',
  },
  {
    id: 'ex_gossip_2',
    bestFor: 'gossip',
    topics: ['marks', 'placement', 'salary'],
    text: 'Arre Sharma ji ke bete ne toh secret switch maara hai—bataoon?',
    successReaction: 'Kya?! Bata bata, kisi ko nahi bataungi, promise!',
    wrongReaction: 'Sharma ji ko chhod, apna score card dikha pehle!',
    reuseCaughtLine: 'Yahi Sharma ji wala rumour sabko chipka rahe ho kya?!',
  },
  {
    id: 'ex_gossip_3',
    bestFor: 'gossip',
    topics: ['marriage', 'weight'],
    text: 'Stage pe cousin ka ex aaya hai shayad—main check karke aata hoon!',
    successReaction: 'Sacchi?! Jaldi dekh ke aa, main chashma pehenti hoon!',
    wrongReaction: 'Baraat mein drama dhoondhna band kar, seedha jawaab de!',
    reuseCaughtLine: 'Kitne ex aayenge ek shaadi mein? Pakda gaya jhooth!',
  },
  {
    id: 'ex_gossip_4',
    bestFor: 'gossip',
    topics: ['salary', 'placement'],
    text: 'Chacha ji ka Dubai wala deal cancel ho gaya suna maine!',
    successReaction: 'Hai Ram! Mujhe laga hi tha, ruk Chachi se poochti hoon!',
    wrongReaction: 'Doosron ke business mein mat ghus, apni salary bata!',
    reuseCaughtLine: 'Dubai deal toh abhi thodi der pehle bhi cancel karwayi thi!',
  },
  {
    id: 'ex_gossip_5',
    bestFor: 'gossip',
    topics: ['screen_time', 'marks'],
    text: 'Family group mein kisi ne galti se galat screenshot bhej diya hai!',
    successReaction: 'Kya baat kar rahe ho?! Ruk, main abhi WhatsApp kholti hoon!',
    wrongReaction: 'Main group admin hoon, aisa koi screenshot nahi aaya!',
    reuseCaughtLine: 'Har uncle-aunty ko yahi WhatsApp wali kahani suna rahe ho!',
  },
  {
    id: 'ex_gossip_6',
    bestFor: 'gossip',
    topics: ['weight', 'marriage'],
    text: 'DJ wale ne purana gaana bajaya, Fufa ji gusse mein uth gaye!',
    successReaction: 'Oho! Fufa ji phir naraaz? Chal chal dekhte hain!',
    wrongReaction: 'Fufa ji wahin samose kha rahe hain, bahaana mat bana!',
    reuseCaughtLine: 'Fufa ji ek hi raat mein 4 baar naraaz nahi hote beta!',
  },
  {
    id: 'ex_gossip_7',
    bestFor: 'gossip',
    topics: ['placement', 'marks'],
    text: 'College WhatsApp pe ek professor ka meme viral hua hai—dekha aapne?',
    successReaction: 'Kya baat kar raha hai?! Forward kar abhi, sabko dikhati hoon!',
    wrongReaction: 'Meme baad mein dekhna, pehle apna result aur job update batao!',
    reuseCaughtLine: 'Wahi purana college meme abhi Chachi ko bhi dikha rahe the!',
  },
  {
    id: 'ex_gossip_8',
    bestFor: 'gossip',
    topics: ['salary', 'screen_time'],
    text: 'Ruko, Bua ke damad ne nayi gaadi ki story daali hai—check karoon?',
    successReaction: 'Haan jaldi dikha! On-road price kitni padi hogi zara dekhein!',
    wrongReaction: 'Unki gaadi chhodo, tumhare phone aur bank balance ka kya haal hai?',
    reuseCaughtLine: 'Bua ke damad ki gaadi aaj subah se 5 baar check kar chuke ho!',
  },
  {
    id: 'ex_gossip_9',
    bestFor: 'gossip',
    topics: ['weight', 'placement', 'marks'],
    text: 'Halwai aur DJ wale ki phir behas ho gayi hai—main dekh ke aata hoon!',
    successReaction: 'Arre wah, live tamasha! Ruk main bhi apni chai leke chalti hoon!',
    wrongReaction: 'DJ aur halwai dono shant hain—seedha mere sawaal ka jawaab do!',
    reuseCaughtLine: 'Bechara halwai aaj raat kitni baar jhagra karega tumhare hisaab se?!',
  },

  // UPSC (6)
  {
    id: 'ex_upsc_1',
    bestFor: 'upsc',
    topics: ['marks', 'placement', 'salary'],
    text: 'Side by side UPSC Prelims ke mock test mein 118 aa rahe hain.',
    successReaction: 'Shabash! Collector banoge toh yeh corporate wale line lagayenge!',
    wrongReaction: 'Mock test chhodo, mujhe toh aaj ki gossip ya khana chahiye!',
    reuseCaughtLine: 'Har table pe 118 marks hi bol rahe ho? Admit card dikhao!',
  },
  {
    id: 'ex_upsc_2',
    bestFor: 'upsc',
    topics: ['screen_time', 'marks'],
    text: 'Phone pe PIB aur The Hindu editorial ke notes bana raha tha.',
    successReaction: 'Bahut badhiya! Current affairs strong hona zaroori hai.',
    wrongReaction: 'Shaadi mein bhi newspaper? Thoda relax karo aur kha lo!',
    reuseCaughtLine: 'Kitne editorial padhoge ek baraat mein? Pakde gaye!',
  },
  {
    id: 'ex_upsc_3',
    bestFor: 'upsc',
    topics: ['marriage', 'salary'],
    text: 'Abhi LBSNAA target hai, shaadi interview ke baad hi karunga.',
    successReaction: 'Ekdam sahi focus! Desh seva ke baad rishton ki line lagegi!',
    wrongReaction: 'LBSNAA kya hota hai beta? Pehle dulhan dekho!',
    reuseCaughtLine: 'Pichli aunty ko bhi LBSNAA bolke nikle the, sun liya maine!',
  },
  {
    id: 'ex_upsc_4',
    bestFor: 'upsc',
    topics: ['placement', 'salary'],
    text: 'Private offer chhod diya kyunki RBI Grade B ka mains clear karna hai.',
    successReaction: 'Wah! Sarkari naukri ka rutba hi alag hota hai beta.',
    wrongReaction: 'Private chhoda?! Aaj kal startup mein paisa zyada hai!',
    reuseCaughtLine: 'RBI Grade B ka syllabus poori mandap ko yaad ho gaya hai ab!',
  },
  {
    id: 'ex_upsc_5',
    bestFor: 'upsc',
    topics: ['weight', 'screen_time'],
    text: 'Optional subject History ki 14 ghante sitting chal rahi hai roz.',
    successReaction: 'Tabhi aankhein thaki hain! Yeh mehnat ek din rang layegi!',
    wrongReaction: '14 ghante baithne se pet kaise bharega? Pehle paneer khao!',
    reuseCaughtLine: 'History ki sitting bata bata ke sabko bore kar diya beta!',
  },
  {
    id: 'ex_upsc_6',
    bestFor: 'upsc',
    topics: ['marks', 'marriage'],
    text: 'Rank Top-50 laani hai, tabhi ghar mein photo lagwayenge.',
    successReaction: 'Josh accha hai! Meri taraf se aashirwad hai beta.',
    wrongReaction: 'Photo toh shaadi ki bhi achhi lagti hai, seedha batao!',
    reuseCaughtLine: 'Top-50 wala dialogue abhi 30 second pehle bhi maara tha!',
  },
  {
    id: 'ex_upsc_7',
    bestFor: 'upsc',
    topics: ['weight', 'placement'],
    text: 'Library canteen ki chai pe hi zinda hoon—Mains ke baad feast karunga.',
    successReaction: 'Yahi tapasya officer banati hai beta! Lage raho, success pakki hai!',
    wrongReaction: 'Library ki chai se pet nahi bharta, yahan shaadi ka paneer khao!',
    reuseCaughtLine: 'Library chai ka dialogue abhi doosre uncle ko bhi sunaya tha!',
  },
  {
    id: 'ex_upsc_8',
    bestFor: 'upsc',
    topics: ['screen_time', 'salary'],
    text: 'Yeh Telegram pe mock test answer key match kar raha tha, sirf 2 min!',
    successReaction: 'Accha phir theek hai! Kitna score bana Prelims wale paper mein?',
    wrongReaction: 'Shaadi ke beech kaunsi answer key? Mujhe yeh bahaana nahi chalega!',
    reuseCaughtLine: '2 minute bol ke 20 minute se yahi Telegram kahani chal rahi hai!',
  },
  {
    id: 'ex_upsc_9',
    bestFor: 'upsc',
    topics: ['marriage', 'marks', 'weight'],
    text: 'Interview panel ke liye daily newspaper aur 6 baje walk fix rakhi hai.',
    successReaction: 'Bahut badhiya! Personality test mein yahi discipline kaam aata hai!',
    wrongReaction: 'Walk-shalk chhodo, pehle ek plate chaat aur rishte ki baat suno!',
    reuseCaughtLine: 'Panel interview aur 6 baje walk sabko yaad ho gayi hai ab!',
  },

  // FEEDER (6)
  {
    id: 'ex_feeder_1',
    bestFor: 'feeder',
    topics: ['weight', 'marks', 'salary'],
    text: 'Aapke haath ke besan laddoo khaane ke liye hi toh jagah banayi hai!',
    successReaction: 'Aaye haaye! Ruk abhi teen aur pack karwa deti hoon beta!',
    wrongReaction: 'Laddoo se promotion nahi hota, CTC batao apna!',
    reuseCaughtLine: 'Kitne laddoo leke bhaagoge? Pehle wale toh khatam karo!',
  },
  {
    id: 'ex_feeder_2',
    bestFor: 'feeder',
    topics: ['weight', 'screen_time'],
    text: 'Aapki plate se ek kaju katli milegi kya? Ghar jaisa swaad lag raha hai!',
    successReaction: 'Le le mera bacha, shaadi mein aaye ho toh pet bhar ke mithai khaa!',
    wrongReaction: 'Kaju katli baad mein, pehle mere sawaal ka seedha jawaab do!',
    reuseCaughtLine: 'Abhi-abhi kaju katli maangi thi! Poori thaali khali karoge kya?',
  },
  {
    id: 'ex_feeder_3',
    bestFor: 'feeder',
    topics: ['marriage', 'weight'],
    text: 'Pehle aapki pasand ki jalebi rabri khilao, phir shaadi ki baat karenge!',
    successReaction: 'Haan mera Raja beta! Chal counter pe garam rabri dilwati hoon!',
    wrongReaction: 'Jalebi se pet bharega, biodata nahi! Seedhe bolo!',
    reuseCaughtLine: 'Jalebi rabri ka jhansa abhi pichli mausi ko bhi diya tha!',
  },
  {
    id: 'ex_feeder_4',
    bestFor: 'feeder',
    topics: ['placement', 'weight'],
    text: 'Office mein aapke haath ka aam ka achaar sabko yaad aata hai!',
    successReaction: 'Sacchi?! Kal subah hi do martabaan bhar ke bhejti hoon!',
    wrongReaction: 'Achaar se startup scale nahi hota bro, tech stack batao!',
    reuseCaughtLine: 'Har kisi se achaar ka martabaan maang rahe ho kya shaadi mein?!',
  },
  {
    id: 'ex_feeder_5',
    bestFor: 'feeder',
    topics: ['marks', 'screen_time'],
    text: 'Padhai aur kaam mein khana bhool gaya tha, aaj aap hi pet bharwa do!',
    successReaction: 'Arre bechara bacha! Ruk abhi garma-garam paneer tikka laati hoon!',
    wrongReaction: 'Bahana accha hai, par pehle percent batao kitne aaye!',
    reuseCaughtLine: 'Pet bharwane wala dialogue abhi thodi der pehle suna tha maine!',
  },
  {
    id: 'ex_feeder_6',
    bestFor: 'feeder',
    topics: ['salary', 'marriage'],
    text: 'Mummy kehti hain aapke ghar ki kheer poore khandaan mein best hai!',
    successReaction: 'Oh ho, itna pyaar! Ruk chammach laati hoon, poori katori kha!',
    wrongReaction: 'Makkhan mat lagao, package ka figure batao!',
    reuseCaughtLine: 'Poori shaadi ko kheer ki tareef suna ke nikal loge kya?!',
  },
  {
    id: 'ex_feeder_7',
    bestFor: 'feeder',
    topics: ['placement', 'salary'],
    text: 'Pehli salary se aapko Amritsari kulche aur jalebi treat dunga pakka!',
    successReaction: 'Oye hoye, itna pyaar! Chal pehle aaj yahan ka gajar halwa chakh!',
    wrongReaction: 'Treat baad mein dena, pehle company aur package ka naam batao!',
    reuseCaughtLine: 'Poori baraat ko kulche treat ka waada baant rahe ho kya?!',
  },
  {
    id: 'ex_feeder_8',
    bestFor: 'feeder',
    topics: ['marriage', 'marks'],
    text: 'Aapke haath ki masala chai piye bina mera dimaag chalta hi nahi!',
    successReaction: 'Haye mera bacha! Kal ghar aana, adrak-elaichi wali chai pilati hoon!',
    wrongReaction: 'Chai-wai toh bahana hai, marks aur shaadi ki baat mat taalo!',
    reuseCaughtLine: 'Abhi 2 minute pehle doosri bua ki chai ki tareef ki thi tumne!',
  },
  {
    id: 'ex_feeder_9',
    bestFor: 'feeder',
    topics: ['weight', 'screen_time', 'salary'],
    text: 'Gym ke baad sirf aapke ghar ke moong dal halwa pe hi bharosa hai!',
    successReaction: 'Sacchi?! Ruk dabba pack karwati hoon, desi ghee mein bana hai!',
    wrongReaction: 'Halwa chhodo, yeh phone aur salary ka hisaab do pehle!',
    reuseCaughtLine: 'Moong dal halwa bol ke kitne dabbe le jaoge ghar?!',
  },

  // TECH (5)
  {
    id: 'ex_tech_1',
    bestFor: 'tech',
    topics: ['placement', 'salary', 'screen_time'],
    text: 'Stealth AI startup mein Founding Engineer hoon—equity 4x ho rahi hai!',
    successReaction: 'Whoa, Founding Engineer?! Pitch deck bhej, seed round lagwata hoon!',
    wrongReaction: 'Yeh Angrezi shabd chhodo, sarkari naukri ya laddoo ki baat karo!',
    reuseCaughtLine: 'Sabko Founding Engineer bol rahe ho? Company register bhi hui hai?!',
  },
  {
    id: 'ex_tech_2',
    bestFor: 'tech',
    topics: ['marks', 'placement'],
    text: 'CGPA matter nahi karti ab, GitHub pe 2,000 stars aur 3 hackathons jeete!',
    successReaction: 'Solid! Open-source clout toh FAANG resume se bhi heavy hai!',
    wrongReaction: 'GitHub kya hota hai? Board ke marks batao mujhe!',
    reuseCaughtLine: '2,000 stars wala flex teen logon ko pehle hi suna chuke ho!',
  },
  {
    id: 'ex_tech_3',
    bestFor: 'tech',
    topics: ['salary', 'marriage'],
    text: 'US remote SaaS client hai—dollars mein billing chal rahi hai abhi.',
    successReaction: 'Dollar arbitrage?! Smart move bhai, tax consultant chahiye toh bolna!',
    wrongReaction: 'Dollar-wolar chhodo, shaadi ki tareekh kab nikalni hai?',
    reuseCaughtLine: 'Ek hi US client poore mandap ko ginwa rahe ho kya?!',
  },
  {
    id: 'ex_tech_4',
    bestFor: 'tech',
    topics: ['screen_time', 'salary'],
    text: 'Production deploy chal raha tha—ek click mein AI agent automate kar diya!',
    successReaction: 'Respect! Automation scale karega toh exit pakka hai!',
    wrongReaction: 'Mandap mein kaunsa deploy? Shaadi mein phone band rakho!',
    reuseCaughtLine: 'Raat bhar production hi deploy karte rahoge? Pakde gaye!',
  },
  {
    id: 'ex_tech_5',
    bestFor: 'tech',
    topics: ['weight', 'marriage'],
    text: 'Founder mode aur marathon prep chal rahi hai—intermittent fasting pe hoon.',
    successReaction: 'Peak Silicon Valley energy! Protein shake aur podcast share kar!',
    wrongReaction: 'Yeh bhookhe rehne ka fashion band karo, roti khao chup-chaap!',
    reuseCaughtLine: 'Founder mode abhi thodi der pehle bhi bola tha tumne!',
  },
  {
    id: 'ex_tech_6',
    bestFor: 'tech',
    topics: ['marks', 'screen_time'],
    text: 'College marks se zyada ab AI prompts aur system design matter karta hai.',
    successReaction: '100% facts! Resume se GPA hatao aur shipped projects dikhao!',
    wrongReaction: 'Yeh AI-waai chhodo, school-college ke number toh sach mein batao!',
    reuseCaughtLine: 'System design wala lecture pichle mama ko bhi chipkaya tha!',
  },
  {
    id: 'ex_tech_7',
    bestFor: 'tech',
    topics: ['weight', 'placement'],
    text: 'Standup call aur cold brew ke beech hi mera workout aur hustle chalta hai.',
    successReaction: 'True hustle mode! Kaunsa productivity stack use kar rahe ho?',
    wrongReaction: 'Cold brew kya hota hai? Yahan garam gulab jamun aur chai piyo!',
    reuseCaughtLine: 'Standup aur cold brew ki reel har table pe chala rahe ho kya?!',
  },
  {
    id: 'ex_tech_8',
    bestFor: 'tech',
    topics: ['marriage', 'marks', 'placement'],
    text: 'Abhi product launch sprint mein hoon, shaadi Q4 roadmap mein scheduled hai!',
    successReaction: 'Haha love the roadmap clarity! Launch ke baad demo dikhana!',
    wrongReaction: 'Q4 kya hota hai beta?! Seedhe December ya February ki date bolo!',
    reuseCaughtLine: 'Q4 roadmap bolke shaadi ko 3 baar postpone kar chuke ho aaj!',
  },
  {
    id: 'ex_tech_9',
    bestFor: 'tech',
    topics: ['salary', 'weight'],
    text: 'Brokerage app pe SIP aur protein tracker dono auto-sync pe chal rahe hain!',
    successReaction: 'Clean compounding aur clean macros—bilkul sorted ho bhai!',
    wrongReaction: 'App-shapp band karo, seedha batao kitna khaya aur kitna kamaya!',
    reuseCaughtLine: 'Auto-sync wala flex abhi thodi der pehle bhi suna tha humne!',
  },

  // SANSKARI (9)
  {
    id: 'ex_sanskari_1',
    bestFor: 'sanskari',
    topics: ['screen_time', 'marks'],
    text: 'Subah 5 baje uth ke pranayama aur padhai karta hoon, phone sirf kaam ka.',
    successReaction: 'Jiyo beta! Aaj kal ke bacchon ko tumhari discipline se seekhna chahiye!',
    wrongReaction: '5 baje?! Arre raat ko Netflix aur party kab karte ho phir?',
    reuseCaughtLine: '5 baje wala aashirwad abhi doosri dadi se bhi leke aaye ho!',
  },
  {
    id: 'ex_sanskari_2',
    bestFor: 'sanskari',
    topics: ['marriage', 'salary'],
    text: 'Mummy-Papa jo pasand karein wahi final—aap logon ke aashirwad se sab set hai!',
    successReaction: 'Kitne sanskari vichar hain! Bhagwan tumhari jodi salamat rakhe!',
    wrongReaction: 'Itna seedha mat bano, sab jaante hain tumhara secret!',
    reuseCaughtLine: 'Sabhi bua-dadi ko ek hi aashirwad line chipka rahe ho?!',
  },
  {
    id: 'ex_sanskari_3',
    bestFor: 'sanskari',
    topics: ['weight', 'screen_time'],
    text: 'Pranayama aur ghar ki daal-roti hi best hai—bahar ka junk bilkul band!',
    successReaction: 'Waah! Ghar ka khana aur yoga—yahi asli sehat ka raaz hai!',
    wrongReaction: 'Toh chaat counter pe kya kar rahe ho? Startup energy dikhao!',
    reuseCaughtLine: 'Pranayama wala dialogue abhi Fufa ji ke saamne bhi maara tha!',
  },
  {
    id: 'ex_sanskari_4',
    bestFor: 'sanskari',
    topics: ['placement', 'salary'],
    text: 'Pehli salary se Dadi-Nani ke liye Shimla family trip plan ki hai.',
    successReaction: 'Aankhon mein aansu aa gaye beta! Gharwalon ke liye itna pyaar zinda hai!',
    wrongReaction: 'Shimla trip baad mein, pehle CTC aur ESOP break-up batao!',
    reuseCaughtLine: 'Har buzurg ko Shimla trip suna ke emotional card khel rahe ho kya?!',
  },
  {
    id: 'ex_sanskari_5',
    bestFor: 'sanskari',
    topics: ['marks', 'marriage'],
    text: 'Buzurgon ke pair chhoo ke hi har exam aur kaam shuru karta hoon.',
    successReaction: 'Jeete raho beta! Hamara poora aashirwad tumhare saath hai!',
    wrongReaction: 'Pair chhoone se rank nahi aati, cutoff aur marks batao!',
    reuseCaughtLine: 'Ek hi raat mein kitni baar sanskari speech doge beta?!',
  },
  {
    id: 'ex_sanskari_6',
    bestFor: 'sanskari',
    topics: ['weight', 'marks'],
    text: 'Ghar ka taaza makkhan aur subah ki sair—yahi sabse badi taqat hai!',
    successReaction: 'Ekdam sahi kaha beta! Aaj ke bahaar ke khane se toh yeh lakh guna behtar hai!',
    wrongReaction: 'Makkhan se coding nahi chalti aur gossip bhi nahi milti!',
    reuseCaughtLine: 'Subah ki sair aur makkhan wala speech abhi Fufa ji ko bhi diya tha!',
  },
  {
    id: 'ex_sanskari_7',
    bestFor: 'sanskari',
    topics: ['placement', 'screen_time'],
    text: 'Kaam ke baad phone side rakh ke Maa-Papa ke saath chai peeta hoon roz.',
    successReaction: 'Kitna pyara niyam hai! Ghar mein sukoon aur barkat dono rehti hai!',
    wrongReaction: 'Chai-shai theek hai, par company ka offer letter kahan hai?',
    reuseCaughtLine: 'Maa-Papa ke saath chai wala card abhi doosri dadi pe chalaya tha!',
  },
  {
    id: 'ex_sanskari_8',
    bestFor: 'sanskari',
    topics: ['salary', 'weight'],
    text: 'Bahar ka mehenga khana chhod diya, ghar ke tiffin se hi savings hoti hai!',
    successReaction: 'Bahut samajhdaar ho beta! Sehat bhi bani rehti hai aur paisa bhi bachta hai!',
    wrongReaction: 'Tiffin se ESOP nahi milte, apni asli salary aur growth batao!',
    reuseCaughtLine: 'Ghar ke tiffin ki taarif teen logon ko pehle hi suna chuke ho!',
  },
  {
    id: 'ex_sanskari_9',
    bestFor: 'sanskari',
    topics: ['marriage', 'placement', 'screen_time'],
    text: 'Pehle career stable karke gharwalon ka naam roshan karna priority hai!',
    successReaction: 'Shabash beta! Aisi hi soch parivaar ko aage badhati hai!',
    wrongReaction: 'Yeh bhashan chhodo, seedha batao ki rishta dekhein ya nahi?',
    reuseCaughtLine: 'Naam roshan karne wala dialogue abhi 1 minute pehle bhi maara tha!',
  },
];

const SHARMA_JI_BOSS = {
  id: 'sharma_ji',
  name: 'Sharma Ji',
  relation: 'The Undefeated Neighbor',
  introLine: 'Chaat counter pe jaane se pehle mera checkpost pass karo beta!',
  victoryLine: 'Arre?! Mera beta bhi itna sharp jawaab nahi deta… Chaat counter kholo bhai!',
  caughtLine: 'Pakde gaye! Mere bete ko toh Google aur UPSC dono ka offer hai—jao paani piyo!',
  questions: [
    {
      id: 'boss_q_1',
      topic: 'salary',
      personality: 'tech',
      clueTip: 'Bragging Google CTC',
      text: 'Mere bete ka 48 LPA package hai aur 2 US patents! Tumhara kya plan hai?',
    },
    {
      id: 'boss_q_2',
      topic: 'marks',
      personality: 'upsc',
      clueTip: 'Comparing Top Ranks',
      text: 'Mere bete ke IIT aur Civil Services mock dono top-100 mein aaye—tumne kya ukhaada?',
    },
    {
      id: 'boss_q_3',
      topic: 'marriage',
      personality: 'sanskari',
      clueTip: 'Testing Family Values',
      text: 'Mera beta toh subah 5 baje uth ke gharwalon ki seva karta hai aur rishte ready hain—tumhara kya haal?',
    },
    {
      id: 'boss_q_4',
      topic: 'screen_time',
      personality: 'gossip',
      clueTip: 'Sniffing Out Drama',
      text: 'Mera beta toh sabse ghul-mil raha hai, aur tum subah se phone mein chhupe ho—kya chakkar hai?',
    },
    {
      id: 'boss_q_5',
      topic: 'weight',
      personality: 'feeder',
      clueTip: 'Guarding Chaat Counter',
      text: 'Mera beta toh ek baar mein 12 golgappe aur 4 laddoo kha jata hai—tumne plate kyun khali rakhi hai?',
    },
    {
      id: 'boss_q_6',
      topic: 'placement',
      personality: 'tech',
      clueTip: 'Flexing Startup Equity',
      text: 'Mere bete ko toh 3 AI startups se Founding Engineer offer mila hai—tumhara placement kidhar hai?',
    },
  ],
};

const END_TITLES = [
  {
    id: 'title_disappointment',
    minScore: 0,
    wonRequired: false,
    title: 'Certified Family Disappointment',
    subtitle: 'Bua ke WhatsApp group mein aaj raat breaking news tum hi ho.',
  },
  {
    id: 'title_cornered',
    minScore: 450,
    wonRequired: false,
    title: 'Mandap Cornered Cousin',
    subtitle: 'Achha dodge kiya, par aakhri aunty ne chai ke saath pakad liya.',
  },
  {
    id: 'title_almost_chaat',
    minScore: 950,
    wonRequired: false,
    title: 'Almost Touched The Papdi',
    subtitle: 'Chaat counter ki khushboo tak pahunche, par Sharma Ji ne gate band kar diya!',
  },
  {
    id: 'title_survivor',
    minScore: 0,
    wonRequired: true,
    title: 'Shaadi Chaat Survivor',
    subtitle: 'Izzat bacha ke golgappe tak pahunch hi gaye. Solid hustle!',
  },
  {
    id: 'title_rishta',
    minScore: 1400,
    wonRequired: true,
    title: 'Prime Rishta Material',
    subtitle: 'Saari mausi-bua impress ho gayin, aur Sharma Ji speechless!',
  },
  {
    id: 'title_slayer',
    minScore: 2000,
    wonRequired: true,
    title: 'Ultimate Sharma Ji Slayer',
    subtitle: 'Chaat counter ke VIP ho tum—ab Sharma Ji khud tumhara example denge!',
  },
];

const WHATSAPP_TEMPLATES = [
  'I scored {score} pts as "{title}" in Sharma Ji Ka Beta! Dodged {dodged} relatives for {survived}s before hitting the Chaat Counter!',
  'Wedding Survival Report: {score} pts | Rank: {title} | {dodged} aunties & uncles dodged in {survived}s. Beat my score!',
  'Sharma Ji Ka Beta challenge: {score} pts ({title})! Survived {survived}s & dodged {dodged} tricky questions. Can you survive the mandap?',
];

    return { TOPICS, PERSONALITIES, RELATIVES, QUESTIONS, EXCUSES, SHARMA_JI_BOSS, END_TITLES, WHATSAPP_TEMPLATES };
  },
  "src/art/weddingArt.js": function(__require) {
const CHARACTER_STYLES = {
  sweety_bua: {
    skin: '#D69973',
    skinShadow: '#BA7B56',
    outfit: '#9E1946',
    outfitTrim: '#E5C16C',
    outfitStyle: 'saree',
    hair: '#22171A',
    hairStyle: 'gajra_bun',
    facialHair: 'none',
    glasses: 'cat_eye',
    bindi: 'long',
    earrings: 'jhumkas',
    prop: 'chai_cup',
  },
  pammi_mausi: {
    skin: '#DFA882',
    skinShadow: '#C38862',
    outfit: '#D95D14',
    outfitTrim: '#FBF4E4',
    outfitStyle: 'saree',
    hair: '#352220',
    hairStyle: 'puffy_bun',
    facialHair: 'none',
    glasses: 'none',
    bindi: 'round',
    earrings: 'pearl',
    prop: 'laddoo',
  },
  pinky_chachi: {
    skin: '#E3B08E',
    skinShadow: '#C88E6C',
    outfit: '#0F6A52',
    outfitTrim: '#E5C16C',
    outfitStyle: 'saree',
    hair: '#241819',
    hairStyle: 'curls',
    facialHair: 'none',
    glasses: 'round_gold',
    bindi: 'round',
    earrings: 'jhumkas',
    prop: 'phone',
  },
  rakesh_chacha: {
    skin: '#C98A63',
    skinShadow: '#A96D48',
    outfit: '#EFE3C6',
    outfitTrim: '#8A5B14',
    outfitStyle: 'kurta_vest',
    hair: '#4D4749',
    hairStyle: 'salt_pepper',
    facialHair: 'neat_stache',
    glasses: 'thick_square',
    bindi: 'none',
    earrings: 'none',
    prop: 'newspaper',
  },
  kamlesh_fufa: {
    skin: '#BC7C57',
    skinShadow: '#9B5F3D',
    outfit: '#7C291B',
    outfitTrim: '#E5C16C',
    outfitStyle: 'sherwani',
    hair: '#696466',
    hairStyle: 'bald_tufts',
    facialHair: 'walrus',
    glasses: 'half_rim',
    bindi: 'tilak',
    earrings: 'none',
    prop: 'hand_fan',
  },
  mahesh_mama: {
    skin: '#D49872',
    skinShadow: '#B47852',
    outfit: '#1E3C5C',
    outfitTrim: '#E5C16C',
    outfitStyle: 'blazer_kurta',
    hair: '#1D171A',
    hairStyle: 'slick_part',
    facialHair: 'stubble',
    glasses: 'aviator_tint',
    bindi: 'none',
    earrings: 'none',
    prop: 'phone',
  },
  nani_maa: {
    skin: '#DDA684',
    skinShadow: '#BF8664',
    outfit: '#F4DFC2',
    outfitTrim: '#B52B39',
    outfitStyle: 'saree',
    hair: '#CFC7C2',
    hairStyle: 'silver_bun',
    facialHair: 'none',
    glasses: 'round_gold',
    bindi: 'round',
    earrings: 'pearl',
    prop: 'laddoo',
  },
  sushma_mami: {
    skin: '#CE8F6B',
    skinShadow: '#B0724F',
    outfit: '#7A2358',
    outfitTrim: '#F5B81D',
    outfitStyle: 'saree',
    hair: '#24191B',
    hairStyle: 'braid',
    facialHair: 'none',
    glasses: 'none',
    bindi: 'long',
    earrings: 'jhumkas',
    prop: 'plate',
  },
  bhola_tauji: {
    skin: '#BD7E5B',
    skinShadow: '#9B603F',
    outfit: '#C97B1E',
    outfitTrim: '#FBF4E4',
    outfitStyle: 'kurta_vest',
    hair: '#787274',
    hairStyle: 'salt_pepper',
    facialHair: 'handlebar',
    glasses: 'half_rim',
    bindi: 'tilak',
    earrings: 'none',
    prop: 'newspaper',
  },
  rohit_jiju: {
    skin: '#D69974',
    skinShadow: '#B87B56',
    outfit: '#264F45',
    outfitTrim: '#C6922C',
    outfitStyle: 'blazer_kurta',
    hair: '#1A1315',
    hairStyle: 'quiff',
    facialHair: 'stubble',
    glasses: 'thick_square',
    bindi: 'none',
    earrings: 'none',
    prop: 'phone',
  },
  anita_didi: {
    skin: '#E4B391',
    skinShadow: '#C7926E',
    outfit: '#C4384E',
    outfitTrim: '#F5B81D',
    outfitStyle: 'saree',
    hair: '#211517',
    hairStyle: 'long_wavy',
    facialHair: 'none',
    glasses: 'none',
    bindi: 'small',
    earrings: 'jhumkas',
    prop: 'chai_cup',
  },
  vikram_chacha: {
    skin: '#C88964',
    skinShadow: '#A76A47',
    outfit: '#3D2C5E',
    outfitTrim: '#E5C16C',
    outfitStyle: 'kurta_vest',
    hair: '#2D2729',
    hairStyle: 'slick_part',
    facialHair: 'neat_stache',
    glasses: 'aviator_tint',
    bindi: 'none',
    earrings: 'none',
    prop: 'notebook',
  },
  kanta_dadi: {
    skin: '#D59C7A',
    skinShadow: '#B87E5D',
    outfit: '#E8A334',
    outfitTrim: '#8A1C2A',
    outfitStyle: 'saree',
    hair: '#DCD4CE',
    hairStyle: 'silver_bun',
    facialHair: 'none',
    glasses: 'half_rim',
    bindi: 'round',
    earrings: 'pearl',
    prop: 'beads',
  },
  harish_mausa: {
    skin: '#C2825D',
    skinShadow: '#A16341',
    outfit: '#455A3B',
    outfitTrim: '#E5C16C',
    outfitStyle: 'sherwani',
    hair: '#585254',
    hairStyle: 'bald_tufts',
    facialHair: 'neat_stache',
    glasses: 'thick_square',
    bindi: 'none',
    earrings: 'none',
    prop: 'notebook',
  },
  sunita_taiji: {
    skin: '#DFAA87',
    skinShadow: '#C08966',
    outfit: '#8E1D2C',
    outfitTrim: '#F39221',
    outfitStyle: 'saree',
    hair: '#3A2C2B',
    hairStyle: 'gajra_bun',
    facialHair: 'none',
    glasses: 'cat_eye',
    bindi: 'long',
    earrings: 'jhumkas',
    prop: 'beads',
  },
  mohan_kaka: {
    skin: '#C4845E',
    skinShadow: '#A26643',
    outfit: '#DDD0B4',
    outfitTrim: '#5C3A38',
    outfitStyle: 'kurta_vest',
    hair: '#5A5355',
    hairStyle: 'salt_pepper',
    facialHair: 'walrus',
    glasses: 'thick_square',
    bindi: 'none',
    earrings: 'none',
    prop: 'newspaper',
  },
  lucky_cousin: {
    skin: '#D99E79',
    skinShadow: '#B97E5B',
    outfit: '#194B57',
    outfitTrim: '#FFD470',
    outfitStyle: 'blazer_kurta',
    hair: '#1D1518',
    hairStyle: 'quiff',
    facialHair: 'stubble',
    glasses: 'aviator_tint',
    bindi: 'none',
    earrings: 'none',
    prop: 'phone',
  },
  geeta_buaji: {
    skin: '#E1AB87',
    skinShadow: '#C28B68',
    outfit: '#E06019',
    outfitTrim: '#F5B81D',
    outfitStyle: 'saree',
    hair: '#2E1E1D',
    hairStyle: 'puffy_bun',
    facialHair: 'none',
    glasses: 'round_gold',
    bindi: 'round',
    earrings: 'jhumkas',
    prop: 'plate',
  },
  sharma_ji: {
    skin: '#CE8E67',
    skinShadow: '#AD6F4A',
    outfit: '#6D1420',
    outfitTrim: '#FFD470',
    outfitStyle: 'sherwani',
    hair: '#E5DFDA',
    hairStyle: 'safa',
    facialHair: 'handlebar',
    glasses: 'round_gold',
    bindi: 'tilak',
    earrings: 'none',
    prop: 'trophy',
  },
};

function renderWeddingCanopySVG() {
  const garlandXs = [32, 92, 152, 220, 288, 348, 408];
  const garlands = garlandXs
    .map((x, idx) => {
      const len = idx % 2 === 0 ? 52 : 66;
      const delay = (idx * 0.28).toFixed(2);
      const puffs = [];
      for (let y = 26; y <= len; y += 11) {
        const fill = y % 22 === 4 ? '#E86A17' : '#F5B81D';
        puffs.push(`<circle cx="${x}" cy="${y}" r="5.5" fill="${fill}" stroke="#7D3B08" stroke-width="0.9"/>`);
      }
      return `
        <g class="canopy-garland" style="transform-origin: ${x}px 18px; animation-delay: -${delay}s;">
          <path d="M${x - 6},20 Q${x},12 ${x + 6},20 L${x},25 Z" fill="#136F48" stroke="#0C4A2F" stroke-width="0.8"/>
          <line x1="${x}" y1="22" x2="${x}" y2="${len + 6}" stroke="#7D3B08" stroke-width="1.3"/>
          ${puffs.join('')}
          <circle cx="${x}" cy="${len + 7}" r="3.4" fill="#A81824" stroke="#E5C16C" stroke-width="1"/>
        </g>`;
    })
    .join('');

  const topBulbs = [22, 60, 100, 140, 180, 220, 260, 300, 340, 380, 418]
    .map((x, i) => {
      const y = i % 2 === 0 ? 11 : 17;
      const delay = (i * 0.22).toFixed(2);
      return `<circle class="fairy-bulb" style="animation-delay:-${delay}s" cx="${x}" cy="${y}" r="3.4" fill="#FFD470"/>`;
    })
    .join('');

  return `
    <svg viewBox="0 0 440 96" width="100%" height="100%" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
      <defs>
        <linearGradient id="toranGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#6B1422"/>
          <stop offset="100%" stop-color="#3B0B14"/>
        </linearGradient>
      </defs>
      <g opacity="0.22" stroke="#E5C16C" fill="none" stroke-width="1.2">
        <circle cx="14" cy="14" r="34"/>
        <circle cx="14" cy="14" r="24" stroke-dasharray="3 3"/>
        <circle cx="426" cy="14" r="34"/>
        <circle cx="426" cy="14" r="24" stroke-dasharray="3 3"/>
      </g>
      <path d="M0,0 L440,0 L440,20 Q412,32 385,20 Q357,32 330,20 Q302,32 275,20 Q247,32 220,20 Q192,32 165,20 Q137,32 110,20 Q82,32 55,20 Q27,32 0,20 Z" fill="url(#toranGrad)" stroke="#C6922C" stroke-width="2"/>
      <path d="M0,16 Q220,27 440,16" fill="none" stroke="#E5C16C" stroke-width="1" stroke-dasharray="4 4" opacity="0.7"/>
      ${garlands}
      ${topBulbs}
    </svg>`;
}

function renderCrestSVG() {
  return `
    <svg viewBox="0 0 128 110" width="116" height="100" aria-hidden="true">
      <defs>
        <radialGradient id="crestGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#FFD470" stop-opacity="0.55"/>
          <stop offset="100%" stop-color="#FFD470" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <circle cx="64" cy="56" r="50" fill="url(#crestGlow)"/>
      <circle cx="64" cy="56" r="42" fill="#4A121C" stroke="#C6922C" stroke-width="3"/>
      <circle cx="64" cy="56" r="35" fill="none" stroke="#E5C16C" stroke-width="1.2" stroke-dasharray="4 3"/>
      <!-- Marigold wreath dots -->
      <g fill="#F39221" stroke="#7D3B08" stroke-width="0.9">
        <circle cx="64" cy="14" r="5.2"/><circle cx="88" cy="21" r="4.8"/><circle cx="102" cy="42" r="4.8"/>
        <circle cx="102" cy="68" r="4.8"/><circle cx="88" cy="89" r="4.8"/><circle cx="64" cy="96" r="5.2"/>
        <circle cx="40" cy="89" r="4.8"/><circle cx="26" cy="68" r="4.8"/><circle cx="26" cy="42" r="4.8"/>
        <circle cx="40" cy="21" r="4.8"/>
      </g>
      <!-- Festive Kalash & Coconut -->
      <path d="M51,48 Q64,34 77,48" fill="none" stroke="#136F48" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M46,45 Q55,39 60,48 M82,45 Q73,39 68,48" fill="none" stroke="#136F48" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="64" cy="45" rx="8" ry="9" fill="#9E5B28" stroke="#231214" stroke-width="1.6"/>
      <path d="M48,53 C46,72 52,82 64,82 C76,82 82,72 80,53 Z" fill="#F39221" stroke="#231214" stroke-width="2"/>
      <rect x="49" y="50" width="30" height="6" rx="3" fill="#E5C16C" stroke="#231214" stroke-width="1.6"/>
      <!-- Swastik-free sacred lotus/diya emblem -->
      <circle cx="64" cy="67" r="6" fill="#FBF4E4" stroke="#A81824" stroke-width="1.6"/>
      <circle cx="64" cy="67" r="2.5" fill="#A81824"/>
      <circle cx="20" cy="24" r="2.2" fill="#FFD470"/>
      <circle cx="109" cy="26" r="2.2" fill="#FFD470"/>
    </svg>`;
}

function renderHairBack(style, color) {
  if (style === 'gajra_bun' || style === 'puffy_bun' || style === 'silver_bun') {
    const gajra =
      style === 'gajra_bun'
        ? `<g fill="#FBF4E4" stroke="#136F48" stroke-width="0.9">
             <circle cx="98" cy="36" r="4"/><circle cx="105" cy="42" r="4"/><circle cx="106" cy="50" r="4"/>
           </g>`
        : '';
    return `<circle cx="97" cy="46" r="15" fill="${color}" stroke="#231214" stroke-width="2.2"/>${gajra}`;
  }
  if (style === 'braid') {
    return `
      <path d="M51,62 Q43,95 47,125" fill="none" stroke="${color}" stroke-width="11" stroke-linecap="round"/>
      <path d="M51,62 Q43,95 47,125" fill="none" stroke="#231214" stroke-width="1.5" stroke-dasharray="6 5"/>
      <circle cx="47" cy="126" r="4.5" fill="#E86A17" stroke="#231214" stroke-width="1.5"/>`;
  }
  if (style === 'long_wavy') {
    return `<path d="M44,54 Q39,90 48,124 L112,124 Q121,90 116,54 Z" fill="${color}" stroke="#231214" stroke-width="2.2"/>`;
  }
  if (style === 'curls') {
    return `
      <g fill="${color}" stroke="#231214" stroke-width="2">
        <circle cx="46" cy="62" r="10"/><circle cx="45" cy="77" r="9"/>
        <circle cx="114" cy="62" r="10"/><circle cx="115" cy="77" r="9"/>
      </g>`;
  }
  return '';
}

function renderHairFront(style, color, isBoss) {
  if (style === 'safa' || isBoss) {
    return `
      <path d="M42,56 Q44,24 80,22 Q116,24 118,56 Q96,46 80,50 Q62,46 42,56 Z" fill="#A81824" stroke="#231214" stroke-width="2.2"/>
      <path d="M46,49 Q80,35 114,49" fill="none" stroke="#FFD470" stroke-width="3.2"/>
      <path d="M52,39 Q82,29 108,41" fill="none" stroke="#E86A17" stroke-width="2.4"/>
      <path d="M88,24 L95,12 L101,25 Z" fill="#FFD470" stroke="#231214" stroke-width="1.8"/>
      <circle cx="95" cy="24" r="4.5" fill="#136F48" stroke="#FFD470" stroke-width="1.4"/>`;
  }
  if (style === 'bald_tufts') {
    return `
      <ellipse cx="80" cy="40" rx="16" ry="5" fill="#FFFFFF" opacity="0.22"/>
      <path d="M46,58 Q43,48 51,48 Q50,58 51,64 Z" fill="${color}" stroke="#231214" stroke-width="1.8"/>
      <path d="M114,58 Q117,48 109,48 Q110,58 109,64 Z" fill="${color}" stroke="#231214" stroke-width="1.8"/>`;
  }
  if (style === 'quiff' || style === 'slick_part') {
    return `<path d="M46,60 Q45,28 82,28 Q114,29 114,59 Q104,44 79,45 Q58,45 46,60 Z" fill="${color}" stroke="#231214" stroke-width="2.2"/>`;
  }
  if (style === 'salt_pepper') {
    return `
      <path d="M47,58 Q49,31 80,31 Q111,31 113,58 Q96,44 80,46 Q62,44 47,58 Z" fill="${color}" stroke="#231214" stroke-width="2.2"/>
      <path d="M62,38 Q78,34 95,40" fill="none" stroke="#DAD2CC" stroke-width="2.2" stroke-linecap="round"/>`;
  }
  return `
    <path d="M47,59 Q48,29 80,29 Q112,29 113,59 Q95,44 80,48 Q64,44 47,59 Z" fill="${color}" stroke="#231214" stroke-width="2.2"/>
    <line x1="80" y1="30" x2="80" y2="47" stroke="#E5C16C" stroke-width="1.3" opacity="0.65"/>`;
}

function renderOutfit(style, color, trim) {
  const baseBody = `<path d="M26,158 C27,120 48,108 80,108 C112,108 133,120 134,158 Z" fill="${color}" stroke="#231214" stroke-width="2.4"/>`;
  if (style === 'saree') {
    return `
      ${baseBody}
      <path d="M36,158 L98,111 L115,116 L60,158 Z" fill="${trim}" stroke="#231214" stroke-width="1.8" opacity="0.92"/>
      <path d="M68,110 Q80,126 92,110" fill="#FBF4E4" opacity="0.25"/>`;
  }
  if (style === 'kurta_vest' || style === 'blazer_kurta') {
    return `
      ${baseBody}
      <path d="M68,109 L80,145 L92,109" fill="#FBF4E4" stroke="#231214" stroke-width="1.8"/>
      <line x1="80" y1="122" x2="80" y2="154" stroke="${trim}" stroke-width="2.2"/>
      <circle cx="80" cy="128" r="2" fill="#231214"/>
      <circle cx="80" cy="138" r="2" fill="#231214"/>`;
  }
  return `
    ${baseBody}
    <path d="M68,108 L80,130 L92,108" fill="${trim}" stroke="#231214" stroke-width="1.8"/>
    <path d="M40,158 Q55,126 55,112" fill="none" stroke="${trim}" stroke-width="3" stroke-linecap="round"/>`;
}

function renderFacialFeatures(mood, skinShadow) {
  if (mood === 'fooled') {
    return `
      <!-- Happy raised brows -->
      <path d="M56,60 Q64,53 72,60" fill="none" stroke="#231214" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M88,60 Q96,53 104,60" fill="none" stroke="#231214" stroke-width="2.4" stroke-linecap="round"/>
      <!-- Delighted crescent ^ ^ eyes -->
      <path d="M58,74 Q65,65 72,74" fill="none" stroke="#231214" stroke-width="2.7" stroke-linecap="round"/>
      <path d="M88,74 Q95,65 102,74" fill="none" stroke="#231214" stroke-width="2.7" stroke-linecap="round"/>
      <!-- Rosy delighted flush -->
      <ellipse cx="56" cy="82" rx="6.5" ry="3.6" fill="#E86A17" opacity="0.32"/>
      <ellipse cx="104" cy="82" rx="6.5" ry="3.6" fill="#E86A17" opacity="0.32"/>
      <!-- Nose -->
      <path d="M80,73 Q83,81 78,84" fill="none" stroke="${skinShadow}" stroke-width="2" stroke-linecap="round"/>
      <!-- Wide impressed beaming grin -->
      <path d="M66,91 Q80,104 94,91 Z" fill="#8E222E" stroke="#231214" stroke-width="2" stroke-linejoin="round"/>
      <path d="M70,92 Q80,95 90,92" fill="none" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round"/>
      <!-- Golden charm sparkles -->
      <g transform="translate(123,24)">
        <circle cx="0" cy="0" r="10" fill="#136F48" stroke="#FFD470" stroke-width="1.8"/>
        <path d="M0,-6 L1.8,-1.8 L6,0 L1.8,1.8 L0,6 L-1.8,1.8 L-6,0 L-1.8,-1.8 Z" fill="#FFD470"/>
      </g>`;
  }
  if (mood === 'caught') {
    return `
      <!-- Narrowed suspicious glare brows -->
      <path d="M55,61 L73,67" fill="none" stroke="#231214" stroke-width="2.8" stroke-linecap="round"/>
      <path d="M105,61 L87,67" fill="none" stroke="#231214" stroke-width="2.8" stroke-linecap="round"/>
      <!-- Sharp squinting side-eye -->
      <ellipse cx="65" cy="73" rx="6.2" ry="4.4" fill="#FFFFFF" stroke="#231214" stroke-width="2"/>
      <ellipse cx="95" cy="73" rx="6.2" ry="4.4" fill="#FFFFFF" stroke="#231214" stroke-width="2"/>
      <circle cx="67" cy="73" r="2.6" fill="#A81824"/>
      <circle cx="97" cy="73" r="2.6" fill="#A81824"/>
      <!-- Nose -->
      <path d="M80,73 Q83,81 78,84" fill="none" stroke="${skinShadow}" stroke-width="2" stroke-linecap="round"/>
      <!-- Caught smirk / scold -->
      <path d="M68,94 Q80,88 92,94" fill="none" stroke="#231214" stroke-width="2.5" stroke-linecap="round"/>
      <!-- Exclamation badge -->
      <g transform="translate(122,22)">
        <circle cx="0" cy="0" r="11" fill="#A81824" stroke="#231214" stroke-width="2"/>
        <text x="0" y="4.5" text-anchor="middle" fill="#FBF4E4" font-size="14" font-weight="900">!</text>
      </g>`;
  }
  // Default: 'asking'
  return `
    <!-- Inquisitive raised eyebrow -->
    <path d="M56,64 Q64,59 72,63" fill="none" stroke="#231214" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M88,61 Q96,55 104,61" fill="none" stroke="#231214" stroke-width="2.4" stroke-linecap="round"/>
    <!-- Curious eyes -->
    <circle cx="65" cy="72" r="5.6" fill="#FFFFFF" stroke="#231214" stroke-width="2"/>
    <circle cx="95" cy="72" r="5.6" fill="#FFFFFF" stroke="#231214" stroke-width="2"/>
    <circle cx="66" cy="72" r="2.6" fill="#231214"/>
    <circle cx="96" cy="72" r="2.6" fill="#231214"/>
    <circle cx="67" cy="70.6" r="0.9" fill="#FFFFFF"/>
    <circle cx="97" cy="70.6" r="0.9" fill="#FFFFFF"/>
    <!-- Nose -->
    <path d="M80,73 Q83,81 78,84" fill="none" stroke="${skinShadow}" stroke-width="2" stroke-linecap="round"/>
    <!-- Probing half-smile -->
    <path d="M71,92 Q82,97 91,90" fill="none" stroke="#231214" stroke-width="2.3" stroke-linecap="round"/>
    <g transform="translate(124,25)">
      <circle cx="0" cy="0" r="10" fill="#F5B81D" stroke="#231214" stroke-width="1.8"/>
      <text x="0" y="4" text-anchor="middle" fill="#231214" font-size="12" font-weight="900">?</text>
    </g>`;
}

function renderGlasses(type) {
  if (type === 'round_gold') {
    return `
      <g stroke="#C6922C" stroke-width="2" fill="none">
        <circle cx="65" cy="72" r="9.5"/><circle cx="95" cy="72" r="9.5"/>
        <line x1="74.5" y1="72" x2="85.5" y2="72"/>
      </g>`;
  }
  if (type === 'thick_square') {
    return `
      <g stroke="#231214" stroke-width="2.2" fill="none">
        <rect x="54" y="64" width="21" height="15" rx="3.5"/>
        <rect x="85" y="64" width="21" height="15" rx="3.5"/>
        <line x1="75" y1="70" x2="85" y2="70"/>
      </g>`;
  }
  if (type === 'cat_eye') {
    return `
      <g stroke="#7A1830" stroke-width="2.1" fill="none">
        <path d="M52,65 L75,67 L73,79 Q62,81 55,75 Z"/>
        <path d="M108,65 L85,67 L87,79 Q98,81 105,75 Z"/>
        <line x1="75" y1="68" x2="85" y2="68"/>
      </g>`;
  }
  if (type === 'aviator_tint') {
    return `
      <g stroke="#231214" stroke-width="1.9">
        <path d="M54,66 H75 Q74,80 64,80 Q54,80 54,66 Z" fill="#2B5278" fill-opacity="0.32"/>
        <path d="M85,66 H106 Q106,80 96,80 Q86,80 85,66 Z" fill="#2B5278" fill-opacity="0.32"/>
        <line x1="75" y1="67" x2="85" y2="67"/>
      </g>`;
  }
  if (type === 'half_rim') {
    return `
      <g stroke="#5C3A38" stroke-width="1.8" fill="none">
        <path d="M55,72 Q55,80 65,80 Q74,80 74,72"/>
        <path d="M86,72 Q86,80 95,80 Q105,80 105,72"/>
        <line x1="74" y1="72" x2="86" y2="72"/>
      </g>`;
  }
  return '';
}

function renderFacialHair(type, hairColor) {
  if (type === 'handlebar') {
    return `<path d="M62,88 Q72,82 80,87 Q88,82 98,88 Q91,92 80,88 Q69,92 62,88 Z" fill="${hairColor}" stroke="#231214" stroke-width="1.5"/>`;
  }
  if (type === 'walrus') {
    return `<path d="M65,86 Q80,82 95,86 Q93,93 80,90 Q67,93 65,86 Z" fill="${hairColor}" stroke="#231214" stroke-width="1.5"/>`;
  }
  if (type === 'neat_stache') {
    return `<path d="M68,87 Q80,84 92,87 Q86,90 80,88 Q74,90 68,87 Z" fill="${hairColor}" stroke="#231214" stroke-width="1.3"/>`;
  }
  if (type === 'stubble') {
    return `<path d="M53,84 Q56,105 80,107 Q104,105 107,84" fill="none" stroke="#231214" stroke-width="2" stroke-dasharray="1.5 3" opacity="0.35"/>`;
  }
  return '';
}

function renderProp(prop) {
  if (prop === 'chai_cup') {
    return `
      <g transform="translate(115,112)">
        <path d="M0,4 Q6,-2 3,-8 M8,4 Q14,-2 11,-8" fill="none" stroke="#7A5A48" stroke-width="1.6" stroke-linecap="round" opacity="0.65"/>
        <rect x="-2" y="6" width="20" height="19" rx="4" fill="#FBF4E4" stroke="#231214" stroke-width="2"/>
        <path d="M18,10 Q24,10 24,15 Q24,20 18,20" fill="none" stroke="#231214" stroke-width="2"/>
        <rect x="0" y="7" width="16" height="4" rx="2" fill="#B66B2B"/>
      </g>`;
  }
  if (prop === 'laddoo') {
    return `
      <g transform="translate(120,122)">
        <ellipse cx="7" cy="17" rx="14" ry="5" fill="#E5C16C" stroke="#231214" stroke-width="1.8"/>
        <circle cx="3" cy="11" r="6" fill="#F39221" stroke="#231214" stroke-width="1.7"/>
        <circle cx="12" cy="11" r="6" fill="#E86A17" stroke="#231214" stroke-width="1.7"/>
        <circle cx="7" cy="4" r="5.5" fill="#F5B81D" stroke="#231214" stroke-width="1.7"/>
      </g>`;
  }
  if (prop === 'phone') {
    return `
      <g transform="translate(116,112) rotate(-10)">
        <rect x="0" y="0" width="19" height="30" rx="4" fill="#231214" stroke="#C6922C" stroke-width="1.6"/>
        <rect x="2.5" y="3" width="14" height="22" rx="2" fill="#8CD7C6"/>
        <line x1="5" y1="8" x2="14" y2="8" stroke="#231214" stroke-width="1.4"/>
        <line x1="5" y1="13" x2="12" y2="13" stroke="#231214" stroke-width="1.4"/>
      </g>`;
  }
  if (prop === 'newspaper' || prop === 'notebook') {
    const cover = prop === 'newspaper' ? '#FBF4E4' : '#136F48';
    return `
      <g transform="translate(112,115) rotate(6)">
        <rect x="0" y="0" width="24" height="26" rx="2.5" fill="${cover}" stroke="#231214" stroke-width="1.8"/>
        <line x1="4" y1="6" x2="20" y2="6" stroke="#231214" stroke-width="2"/>
        <line x1="4" y1="12" x2="19" y2="12" stroke="#5C3A38" stroke-width="1.5"/>
        <line x1="4" y1="17" x2="16" y2="17" stroke="#5C3A38" stroke-width="1.5"/>
      </g>`;
  }
  if (prop === 'plate') {
    return `
      <g transform="translate(115,123)">
        <ellipse cx="10" cy="14" rx="16" ry="7" fill="#FBF4E4" stroke="#231214" stroke-width="2"/>
        <circle cx="5" cy="12" r="4" fill="#A81824"/>
        <circle cx="14" cy="12" r="4" fill="#F39221"/>
      </g>`;
  }
  if (prop === 'beads') {
    return `
      <g transform="translate(120,122)" fill="#8A4B23" stroke="#231214" stroke-width="1.2">
        <circle cx="6" cy="4" r="3.5"/><circle cx="12" cy="8" r="3.5"/><circle cx="12" cy="16" r="3.5"/>
        <circle cx="6" cy="20" r="3.5"/><circle cx="0" cy="16" r="3.5"/><circle cx="0" cy="8" r="3.5"/>
      </g>`;
  }
  if (prop === 'hand_fan') {
    return `
      <g transform="translate(118,118)">
        <path d="M12,24 L2,8 Q12,-2 22,8 Z" fill="#E86A17" stroke="#231214" stroke-width="1.8"/>
        <line x1="12" y1="24" x2="12" y2="33" stroke="#7D3B08" stroke-width="2.4"/>
      </g>`;
  }
  if (prop === 'trophy') {
    return `
      <g transform="translate(115,112)">
        <path d="M4,4 H20 L17,18 Q12,23 7,18 Z" fill="#FFD470" stroke="#231214" stroke-width="1.8"/>
        <rect x="10" y="20" width="4" height="6" fill="#C6922C" stroke="#231214" stroke-width="1.4"/>
        <rect x="6" y="26" width="12" height="5" rx="1.5" fill="#7D3B08" stroke="#231214" stroke-width="1.5"/>
      </g>`;
  }
  return '';
}

function renderRelativeFaceSVG(relativeId, mood = 'asking', isBoss = false) {
  const cfg = CHARACTER_STYLES[relativeId] || CHARACTER_STYLES.sweety_bua;
  const bgHalo = isBoss
    ? `<circle cx="80" cy="80" r="74" fill="#4A121C" stroke="#FFD470" stroke-width="3.5"/>
       <circle cx="80" cy="80" r="66" fill="none" stroke="#F5B81D" stroke-width="2" stroke-dasharray="6 4"/>`
    : `<circle cx="80" cy="80" r="74" fill="#F2E4C8" stroke="#C6922C" stroke-width="3"/>
       <circle cx="80" cy="80" r="68" fill="none" stroke="#E5C16C" stroke-width="1" stroke-dasharray="4 4"/>`;

  const earringSvg =
    cfg.earrings === 'jhumkas'
      ? `<g fill="#E5C16C" stroke="#231214" stroke-width="1.5">
           <path d="M44,81 L40,91 L48,91 Z"/><circle cx="44" cy="93" r="2.2" fill="#A81824"/>
           <path d="M116,81 L112,91 L120,91 Z"/><circle cx="116" cy="93" r="2.2" fill="#A81824"/>
         </g>`
      : cfg.earrings === 'pearl'
        ? `<circle cx="44" cy="82" r="3" fill="#FBF4E4" stroke="#231214" stroke-width="1.4"/>
           <circle cx="116" cy="82" r="3" fill="#FBF4E4" stroke="#231214" stroke-width="1.4"/>`
        : '';

  const bindiSvg =
    cfg.bindi === 'round'
      ? `<circle cx="80" cy="56" r="2.8" fill="#A81824"/>`
      : cfg.bindi === 'long'
        ? `<rect x="78.6" y="51" width="2.8" height="8" rx="1.4" fill="#A81824"/>`
        : cfg.bindi === 'small'
          ? `<circle cx="80" cy="57" r="2" fill="#A81824"/>`
          : cfg.bindi === 'tilak'
            ? `<path d="M80,50 L82,59 L78,59 Z" fill="#F39221" stroke="#A81824" stroke-width="0.6"/>`
            : '';

  return `
    <svg viewBox="0 0 160 160" width="100%" height="100%" role="img" aria-label="${relativeId.replace(/_/g, ' ')} portrait (${mood})">
      <defs>
        <clipPath id="portraitClip-${relativeId}-${mood}">
          <circle cx="80" cy="80" r="71"/>
        </clipPath>
      </defs>
      ${bgHalo}
      <g clip-path="url(#portraitClip-${relativeId}-${mood})">
        ${renderHairBack(cfg.hairStyle, cfg.hair)}
        ${renderOutfit(cfg.outfitStyle, cfg.outfit, cfg.outfitTrim)}
        <!-- Neck -->
        <rect x="70" y="99" width="20" height="17" rx="6" fill="${cfg.skinShadow}" stroke="#231214" stroke-width="2"/>
        <!-- Ears -->
        <circle cx="47" cy="75" r="7.5" fill="${cfg.skin}" stroke="#231214" stroke-width="2"/>
        <circle cx="113" cy="75" r="7.5" fill="${cfg.skin}" stroke="#231214" stroke-width="2"/>
        ${earringSvg}
        <!-- Head -->
        <rect x="49" y="42" width="62" height="66" rx="28" fill="${cfg.skin}" stroke="#231214" stroke-width="2.4"/>
        <!-- Warm cheek blush -->
        <ellipse cx="58" cy="82" rx="6" ry="3.2" fill="#E06D68" opacity="0.28"/>
        <ellipse cx="102" cy="82" rx="6" ry="3.2" fill="#E06D68" opacity="0.28"/>
        ${bindiSvg}
        ${renderFacialFeatures(mood, cfg.skinShadow)}
        ${renderFacialHair(cfg.facialHair, cfg.hair)}
        ${renderGlasses(cfg.glasses)}
        ${renderHairFront(cfg.hairStyle, cfg.hair, isBoss)}
        ${renderProp(cfg.prop)}
      </g>
    </svg>`;
}

function renderBuffetStallSVG() {
  return `
    <svg viewBox="0 0 240 156" width="220" height="142" role="img" aria-label="Festive Chaat and Gulab Jamun buffet counter open">
      <!-- Warm backdrop glow -->
      <ellipse cx="120" cy="86" rx="108" ry="62" fill="#FFD470" fill-opacity="0.18"/>
      <!-- Rising steam curls -->
      <path d="M68,68 Q62,56 70,46 M95,64 Q102,52 94,42 M148,66 Q142,54 150,44 M176,68 Q182,56 174,46" fill="none" stroke="#FBF4E4" stroke-width="2.2" stroke-linecap="round" opacity="0.72"/>
      <!-- Poles -->
      <rect x="26" y="42" width="6" height="96" fill="#C6922C" stroke="#231214" stroke-width="1.8"/>
      <rect x="208" y="42" width="6" height="96" fill="#C6922C" stroke="#231214" stroke-width="1.8"/>
      <!-- Striped Awning -->
      <path d="M16,44 L28,16 H212 L224,44 Z" fill="#A81824" stroke="#231214" stroke-width="2.2"/>
      <path d="M44,16 L38,44 H62 L66,16 Z M92,16 L88,44 H112 L114,16 Z M138,16 L138,44 H162 L160,16 Z M184,16 L188,44 H212 L202,16 Z" fill="#F39221" stroke="#231214" stroke-width="1.4"/>
      <rect x="42" y="13" width="156" height="17" rx="5" fill="#4A121C" stroke="#E5C16C" stroke-width="1.6"/>
      <text x="120" y="25" text-anchor="middle" fill="#FFD470" font-size="8.6" font-weight="800" letter-spacing="0.9">SHAADI CHAAT COUNTER</text>
      <!-- Buffet Table & Platters -->
      <rect x="22" y="88" width="196" height="52" rx="6" fill="#4A121C" stroke="#231214" stroke-width="2.2"/>
      <rect x="18" y="82" width="204" height="11" rx="4" fill="#E5C16C" stroke="#231214" stroke-width="2"/>
      <!-- Decorative Table Drape -->
      <path d="M24,94 Q56,118 88,94 Q120,118 152,94 Q184,118 216,94" fill="none" stroke="#F5B81D" stroke-width="2.5"/>
      <!-- Golgappa Platter -->
      <ellipse cx="64" cy="80" rx="26" ry="6" fill="#FBF4E4" stroke="#231214" stroke-width="1.8"/>
      <circle cx="52" cy="75" r="5.5" fill="#E89A3C" stroke="#231214" stroke-width="1.4"/>
      <circle cx="64" cy="73" r="6" fill="#F39221" stroke="#231214" stroke-width="1.4"/>
      <circle cx="76" cy="75" r="5.5" fill="#E89A3C" stroke="#231214" stroke-width="1.4"/>
      <circle cx="64" cy="67" r="5.5" fill="#F5B81D" stroke="#231214" stroke-width="1.4"/>
      <!-- Mint Chutney Bowl -->
      <path d="M104,76 H134 L129,84 H109 Z" fill="#136F48" stroke="#231214" stroke-width="1.8"/>
      <ellipse cx="119" cy="76" rx="14" ry="3.5" fill="#32B275" stroke="#231214" stroke-width="1.4"/>
      <!-- Gulab Jamun Chafing Bowl -->
      <ellipse cx="174" cy="80" rx="27" ry="6.5" fill="#C6922C" stroke="#231214" stroke-width="1.8"/>
      <circle cx="163" cy="75" r="5.5" fill="#632613" stroke="#231214" stroke-width="1.4"/>
      <circle cx="174" cy="74" r="5.8" fill="#7D3219" stroke="#231214" stroke-width="1.4"/>
      <circle cx="185" cy="75" r="5.5" fill="#632613" stroke="#231214" stroke-width="1.4"/>
      <circle cx="174" cy="68" r="5.2" fill="#8B391E" stroke="#231214" stroke-width="1.4"/>
      <!-- OPEN Sign -->
      <rect x="72" y="106" width="96" height="22" rx="6" fill="#136F48" stroke="#FFD470" stroke-width="1.8"/>
      <text x="120" y="120.5" text-anchor="middle" fill="#FBF4E4" font-size="10" font-weight="900">CHAAT OPEN!</text>
    </svg>`;
}

    return { renderWeddingCanopySVG, renderCrestSVG, renderRelativeFaceSVG, renderBuffetStallSVG };
  },
  "src/audio/sfx.js": function(__require) {
let audioCtx = null;
let muted = false;

function getContext() {
  if (muted) return null;
  try {
    if (typeof window === 'undefined') return null;
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return null;
    if (!audioCtx) {
      audioCtx = new AudioCtor();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  } catch {
    return null;
  }
}

function playTone(freq, duration, options = {}) {
  try {
    const ctx = getContext();
    if (!ctx) return;
    const {
      type = 'triangle',
      volume = 0.14,
      delay = 0,
      endFreq = null,
      attack = 0.01,
    } = options;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq && endFreq > 0) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  } catch {
    // Ignore audio errors in restricted sandboxes
  }
}

function unlockAudio() {
  try {
    const ctx = getContext();
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
  } catch {
    // No-op
  }
}

function setMuted(nextMuted) {
  muted = Boolean(nextMuted);
}

function isMuted() {
  return muted;
}

function playStart() {
  playTone(392, 0.11, { type: 'triangle', volume: 0.15, delay: 0 });
  playTone(493.88, 0.11, { type: 'triangle', volume: 0.15, delay: 0.09 });
  playTone(587.33, 0.18, { type: 'triangle', volume: 0.17, delay: 0.18 });
}

function playPopIn() {
  playTone(320, 0.08, { type: 'sine', volume: 0.08, endFreq: 520 });
}

function playCorrect(combo = 1) {
  const step = Math.min(combo, 8) * 28;
  playTone(523.25 + step, 0.09, { type: 'triangle', volume: 0.14, delay: 0 });
  playTone(659.25 + step, 0.14, { type: 'triangle', volume: 0.15, delay: 0.07 });
}

function playWrong() {
  playTone(230, 0.14, { type: 'sawtooth', volume: 0.12, endFreq: 160, delay: 0 });
  playTone(155, 0.2, { type: 'sawtooth', volume: 0.11, endFreq: 110, delay: 0.1 });
}

function playPhoneCall() {
  for (let i = 0; i < 4; i += 1) {
    playTone(i % 2 === 0 ? 880 : 1046.5, 0.07, {
      type: 'sine',
      volume: 0.13,
      delay: i * 0.08,
    });
  }
}

function playTick() {
  playTone(760, 0.035, { type: 'square', volume: 0.045 });
}

function playBossIntro() {
  playTone(196, 0.18, { type: 'sawtooth', volume: 0.14, delay: 0 });
  playTone(233.08, 0.18, { type: 'sawtooth', volume: 0.13, delay: 0.14 });
  playTone(293.66, 0.28, { type: 'sawtooth', volume: 0.15, delay: 0.28 });
  playTone(146.83, 0.36, { type: 'triangle', volume: 0.16, delay: 0.28 });
}

function playVictory() {
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((n, idx) => {
    playTone(n, idx === notes.length - 1 ? 0.34 : 0.12, {
      type: 'triangle',
      volume: 0.16,
      delay: idx * 0.1,
    });
  });
}

function playGameOver() {
  const notes = [392, 349.23, 311.13, 246.94];
  notes.forEach((n, idx) => {
    playTone(n, idx === notes.length - 1 ? 0.35 : 0.14, {
      type: 'triangle',
      volume: 0.14,
      delay: idx * 0.12,
    });
  });
}

    return { unlockAudio, setMuted, isMuted, playStart, playPopIn, playCorrect, playWrong, playPhoneCall, playTick, playBossIntro, playVictory, playGameOver };
  },
  "src/engine/gameLogic.js": function(__require) {
const {
  RELATIVES,
  QUESTIONS,
  EXCUSES,
  SHARMA_JI_BOSS,
  END_TITLES,
  WHATSAPP_TEMPLATES,
} = __require("src/data/gameData.js");

const SURVIVAL_SECONDS = 60;
const INITIAL_IZZAT = 100;
const MAX_IZZAT = 100;
const COOLDOWN_TURNS = 3;
const BOSS_STREAK_TARGET = 3;
const WRONG_IZZAT_LOSS = 22;
const REUSE_IZZAT_LOSS = 25;
const BOSS_IZZAT_LOSS = 25;
const FAKE_CALL_POINTS = 120;

function shuffleArray(items, rng = Math.random) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function getQuestionDuration(elapsedSeconds, isBoss = false) {
  if (isBoss) return 4.5;
  if (elapsedSeconds < 20) return 6.5;
  if (elapsedSeconds < 40) return 5.2;
  return 4.0;
}

function nextFromQueue(queue, sourceItems, lastId, rng = Math.random) {
  let workingQueue = queue;
  if (!workingQueue || workingQueue.length === 0) {
    workingQueue = shuffleArray(sourceItems, rng);
    if (workingQueue.length > 1 && workingQueue[0].id === lastId) {
      const swapIdx = 1 + Math.floor(rng() * (workingQueue.length - 1));
      [workingQueue[0], workingQueue[swapIdx]] = [workingQueue[swapIdx], workingQueue[0]];
    }
  }
  const [nextItem, ...restQueue] = workingQueue;
  return { nextItem, restQueue };
}

function generateExcuseOptions(
  targetPersonality,
  topic,
  recentExcuseIds = [],
  rng = Math.random
) {
  const activeCooldownIds = recentExcuseIds.slice(-COOLDOWN_TURNS);
  const cooldownSet = new Set(activeCooldownIds);

  const topicFreshMatches = EXCUSES.filter(
    (ex) => ex.bestFor === targetPersonality && !cooldownSet.has(ex.id) && ex.topics.includes(topic)
  );
  const anyFreshMatches = EXCUSES.filter(
    (ex) => ex.bestFor === targetPersonality && !cooldownSet.has(ex.id)
  );
  const winnerPool = topicFreshMatches.length > 0 ? topicFreshMatches : anyFreshMatches;
  if (winnerPool.length === 0) {
    throw new Error(`No fresh matching excuse found for personality=${targetPersonality}`);
  }
  const winner = winnerPool[Math.floor(rng() * winnerPool.length)];

  const decoys = [];
  const usedIds = new Set([winner.id]);

  // Occasionally include 1 recently used excuse as a realistic memory trap
  if (activeCooldownIds.length > 0 && rng() < 0.45) {
    const trapPool = EXCUSES.filter((ex) => cooldownSet.has(ex.id) && !usedIds.has(ex.id));
    if (trapPool.length > 0) {
      const topicTraps = trapPool.filter((ex) => ex.topics.includes(topic));
      const chosenTrapPool = topicTraps.length > 0 ? topicTraps : trapPool;
      const trap = chosenTrapPool[Math.floor(rng() * chosenTrapPool.length)];
      decoys.push(trap);
      usedIds.add(trap.id);
    }
  }

  const freshDecoyTopic = shuffleArray(
    EXCUSES.filter(
      (ex) =>
        ex.bestFor !== targetPersonality &&
        !cooldownSet.has(ex.id) &&
        !usedIds.has(ex.id) &&
        ex.topics.includes(topic)
    ),
    rng
  );
  const freshDecoyOther = shuffleArray(
    EXCUSES.filter(
      (ex) =>
        ex.bestFor !== targetPersonality &&
        !cooldownSet.has(ex.id) &&
        !usedIds.has(ex.id) &&
        !ex.topics.includes(topic)
    ),
    rng
  );

  for (const candidate of [...freshDecoyTopic, ...freshDecoyOther]) {
    if (decoys.length >= 2) break;
    decoys.push(candidate);
    usedIds.add(candidate.id);
  }

  if (decoys.length < 2) {
    const emergencyPool = shuffleArray(
      EXCUSES.filter((ex) => !usedIds.has(ex.id)),
      rng
    );
    for (const candidate of emergencyPool) {
      if (decoys.length >= 2) break;
      decoys.push(candidate);
      usedIds.add(candidate.id);
    }
  }

  return shuffleArray([winner, ...decoys], rng).map((ex) => ({
    ...ex,
    onCooldown: cooldownSet.has(ex.id),
  }));
}

function createInitialState() {
  return {
    phase: 'start',
    score: 0,
    izzat: INITIAL_IZZAT,
    survivalRemaining: SURVIVAL_SECONDS,
    combo: 0,
    bestCombo: 0,
    dodgedCount: 0,
    fakeCallsLeft: 1,
    recentExcuseIds: [],
    bossStreak: 0,
    relativeQueue: [],
    questionQueue: [],
    bossQuestionQueue: [],
    lastRelativeId: null,
    lastQuestionId: null,
    lastBossQuestionId: null,
    currentRelative: null,
    currentQuestion: null,
    currentOptions: [],
    questionTotalSec: 6.5,
    questionRemainingSec: 6.5,
    won: false,
    caughtBy: null,
    turnLocked: false,
  };
}

function drawNextEncounter(state, rng = Math.random) {
  if (state.phase === 'boss') {
    const { nextItem: nextBossQ, restQueue: nextBossQueue } = nextFromQueue(
      state.bossQuestionQueue,
      SHARMA_JI_BOSS.questions,
      state.lastBossQuestionId,
      rng
    );
    const options = generateExcuseOptions(
      nextBossQ.personality,
      nextBossQ.topic,
      state.recentExcuseIds,
      rng
    );
    const duration = getQuestionDuration(SURVIVAL_SECONDS, true);
    return {
      ...state,
      bossQuestionQueue: nextBossQueue,
      lastBossQuestionId: nextBossQ.id,
      currentRelative: SHARMA_JI_BOSS,
      currentQuestion: nextBossQ,
      currentOptions: options,
      questionTotalSec: duration,
      questionRemainingSec: duration,
      turnLocked: false,
    };
  }

  const { nextItem: nextRel, restQueue: nextRelQueue } = nextFromQueue(
    state.relativeQueue,
    RELATIVES,
    state.lastRelativeId,
    rng
  );
  const { nextItem: nextQ, restQueue: nextQQueue } = nextFromQueue(
    state.questionQueue,
    QUESTIONS,
    state.lastQuestionId,
    rng
  );
  const options = generateExcuseOptions(
    nextRel.personality,
    nextQ.topic,
    state.recentExcuseIds,
    rng
  );
  const elapsed = SURVIVAL_SECONDS - state.survivalRemaining;
  const duration = getQuestionDuration(elapsed, false);

  return {
    ...state,
    relativeQueue: nextRelQueue,
    questionQueue: nextQQueue,
    lastRelativeId: nextRel.id,
    lastQuestionId: nextQ.id,
    currentRelative: nextRel,
    currentQuestion: nextQ,
    currentOptions: options,
    questionTotalSec: duration,
    questionRemainingSec: duration,
    turnLocked: false,
  };
}

function startNewRun(rng = Math.random) {
  const base = {
    ...createInitialState(),
    phase: 'playing',
  };
  return drawNextEncounter(base, rng);
}

function enterBossRound(state, rng = Math.random) {
  const bossReady = {
    ...state,
    phase: 'boss',
    survivalRemaining: 0,
    bossStreak: 0,
    turnLocked: false,
  };
  return drawNextEncounter(bossReady, rng);
}

function submitExcuseChoice(state, optionIndex) {
  const chosen = state.currentOptions[optionIndex];
  if (!chosen) {
    throw new Error(`Invalid option index ${optionIndex}`);
  }

  const isBoss = state.phase === 'boss';
  const activeCooldown = state.recentExcuseIds.slice(-COOLDOWN_TURNS);
  const isRepeated = activeCooldown.includes(chosen.id);
  const nextRecentIds = [...state.recentExcuseIds, chosen.id].slice(-COOLDOWN_TURNS);
  const targetPersonality = isBoss
    ? state.currentQuestion.personality
    : state.currentRelative.personality;

  let nextState = {
    ...state,
    recentExcuseIds: nextRecentIds,
    turnLocked: true,
  };

  let outcome;
  let pointsDelta = 0;
  let izzatDelta = 0;
  let reactionLine = '';

  if (isRepeated) {
    outcome = 'caught_repeat';
    izzatDelta = -REUSE_IZZAT_LOSS;
    nextState.combo = 0;
    nextState.izzat = Math.max(0, state.izzat - REUSE_IZZAT_LOSS);
    if (isBoss) nextState.bossStreak = 0;
    reactionLine = chosen.reuseCaughtLine;
  } else if (chosen.bestFor === targetPersonality) {
    outcome = 'fooled';
    const nextCombo = state.combo + 1;
    const speedRatio =
      state.questionTotalSec > 0
        ? Math.max(0, Math.min(1, state.questionRemainingSec / state.questionTotalSec))
        : 0;
    const speedBonus = Math.round(speedRatio * 40);
    pointsDelta = 100 + speedBonus + Math.min(nextCombo, 6) * 15;
    nextState.combo = nextCombo;
    nextState.bestCombo = Math.max(state.bestCombo, nextCombo);
    nextState.dodgedCount = state.dodgedCount + 1;
    nextState.score = state.score + pointsDelta;
    if (isBoss) {
      nextState.bossStreak = state.bossStreak + 1;
    }
    reactionLine =
      isBoss && nextState.bossStreak >= BOSS_STREAK_TARGET
        ? SHARMA_JI_BOSS.victoryLine
        : chosen.successReaction;
  } else {
    outcome = 'wrong';
    izzatDelta = isBoss ? -BOSS_IZZAT_LOSS : -WRONG_IZZAT_LOSS;
    nextState.combo = 0;
    nextState.izzat = Math.max(0, state.izzat + izzatDelta);
    if (isBoss) nextState.bossStreak = 0;
    reactionLine = isBoss ? SHARMA_JI_BOSS.caughtLine : chosen.wrongReaction;
  }

  if (nextState.izzat <= 0) {
    nextState.phase = 'ended';
    nextState.won = false;
    nextState.caughtBy = {
      relative: isBoss ? SHARMA_JI_BOSS : state.currentRelative,
      line: reactionLine,
      isBoss,
    };
  } else if (isBoss && nextState.bossStreak >= BOSS_STREAK_TARGET) {
    nextState.phase = 'ended';
    nextState.won = true;
    nextState.caughtBy = null;
  }

  return {
    state: nextState,
    outcome,
    pointsDelta,
    izzatDelta,
    reactionLine,
    chosenExcuse: chosen,
  };
}

function handleQuestionTimeout(state) {
  const isBoss = state.phase === 'boss';
  const izzatDelta = isBoss ? -BOSS_IZZAT_LOSS : -WRONG_IZZAT_LOSS;
  const nextIzzat = Math.max(0, state.izzat + izzatDelta);
  const reactionLine = isBoss
    ? SHARMA_JI_BOSS.caughtLine
    : 'Itni der chup rahe toh pakde gaye beta! Jawab do!';

  let nextState = {
    ...state,
    combo: 0,
    izzat: nextIzzat,
    bossStreak: isBoss ? 0 : state.bossStreak,
    turnLocked: true,
  };

  if (nextIzzat <= 0) {
    nextState.phase = 'ended';
    nextState.won = false;
    nextState.caughtBy = {
      relative: isBoss ? SHARMA_JI_BOSS : state.currentRelative,
      line: reactionLine,
      isBoss,
    };
  }

  return {
    state: nextState,
    outcome: 'timeout',
    pointsDelta: 0,
    izzatDelta,
    reactionLine,
  };
}

function triggerFakePhoneCall(state) {
  if (state.fakeCallsLeft <= 0) {
    return { used: false, state };
  }
  const isBoss = state.phase === 'boss';
  const nextBossStreak = isBoss ? state.bossStreak + 1 : state.bossStreak;
  const nextState = {
    ...state,
    fakeCallsLeft: state.fakeCallsLeft - 1,
    score: state.score + FAKE_CALL_POINTS,
    dodgedCount: state.dodgedCount + 1,
    bossStreak: nextBossStreak,
    turnLocked: true,
  };

  if (isBoss && nextBossStreak >= BOSS_STREAK_TARGET) {
    nextState.phase = 'ended';
    nextState.won = true;
    nextState.caughtBy = null;
  }

  return {
    used: true,
    state: nextState,
    pointsDelta: FAKE_CALL_POINTS,
    reactionLine: isBoss
      ? 'Arre urgent CEO call aa gayi uncle, ek second!'
      : 'Excuse me, urgent office call aa rahi hai!',
  };
}

function advanceClock(state, deltaSec) {
  if (state.turnLocked || (state.phase !== 'playing' && state.phase !== 'boss')) {
    return { state, triggerBossIntro: false, timedOutQuestion: false };
  }
  const nextSurvival =
    state.phase === 'playing'
      ? Math.max(0, state.survivalRemaining - deltaSec)
      : state.survivalRemaining;
  const nextQuestionRem = Math.max(0, state.questionRemainingSec - deltaSec);

  const nextState = {
    ...state,
    survivalRemaining: nextSurvival,
    questionRemainingSec: nextQuestionRem,
  };

  if (state.phase === 'playing' && nextSurvival <= 0 && state.izzat > 0) {
    return { state: nextState, triggerBossIntro: true, timedOutQuestion: false };
  }
  if (nextQuestionRem <= 0) {
    return { state: nextState, triggerBossIntro: false, timedOutQuestion: true };
  }
  return { state: nextState, triggerBossIntro: false, timedOutQuestion: false };
}

function getEndTitle(score, won) {
  const candidates = END_TITLES.filter(
    (entry) => entry.wonRequired === Boolean(won) && score >= entry.minScore
  );
  if (candidates.length === 0) {
    return END_TITLES[0];
  }
  return candidates[candidates.length - 1];
}

function getSurvivedSeconds(state) {
  return Math.max(0, Math.min(SURVIVAL_SECONDS, Math.round(SURVIVAL_SECONDS - state.survivalRemaining)));
}

function buildWhatsAppShareUrl(state, currentLocation = null, rng = Math.random) {
  const endRank = getEndTitle(state.score, state.won);
  const template = WHATSAPP_TEMPLATES[Math.floor(rng() * WHATSAPP_TEMPLATES.length)];
  const survived = getSurvivedSeconds(state);
  let message = template
    .replace('{score}', String(state.score))
    .replace('{title}', endRank.title)
    .replace('{survived}', String(survived))
    .replace('{dodged}', String(state.dodgedCount));

  if (
    currentLocation &&
    typeof currentLocation.href === 'string' &&
    (currentLocation.protocol === 'http:' || currentLocation.protocol === 'https:')
  ) {
    const cleanUrl =
      currentLocation.origin && currentLocation.pathname
        ? `${currentLocation.origin}${currentLocation.pathname}`
        : currentLocation.href;
    message += ` Play here: ${cleanUrl}`;
  }

  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}

    return { SURVIVAL_SECONDS, INITIAL_IZZAT, MAX_IZZAT, COOLDOWN_TURNS, BOSS_STREAK_TARGET, WRONG_IZZAT_LOSS, REUSE_IZZAT_LOSS, BOSS_IZZAT_LOSS, FAKE_CALL_POINTS, shuffleArray, getQuestionDuration, nextFromQueue, generateExcuseOptions, createInitialState, drawNextEncounter, startNewRun, enterBossRound, submitExcuseChoice, handleQuestionTimeout, triggerFakePhoneCall, advanceClock, getEndTitle, getSurvivedSeconds, buildWhatsAppShareUrl };
  },
  "src/main.js": function(__require) {
const { PERSONALITIES, SHARMA_JI_BOSS } = __require("src/data/gameData.js");
const {
  renderWeddingCanopySVG,
  renderCrestSVG,
  renderRelativeFaceSVG,
  renderBuffetStallSVG,
} = __require("src/art/weddingArt.js");
const {
  unlockAudio,
  setMuted,
  isMuted,
  playStart,
  playPopIn,
  playCorrect,
  playWrong,
  playPhoneCall,
  playTick,
  playBossIntro,
  playVictory,
  playGameOver,
} = __require("src/audio/sfx.js");
const {
  SURVIVAL_SECONDS,
  BOSS_STREAK_TARGET,
  createInitialState,
  startNewRun,
  drawNextEncounter,
  enterBossRound,
  submitExcuseChoice,
  handleQuestionTimeout,
  triggerFakePhoneCall,
  advanceClock,
  getEndTitle,
  getSurvivedSeconds,
  buildWhatsAppShareUrl,
} = __require("src/engine/gameLogic.js");

const els = {
  canopy: document.getElementById('wedding-canopy'),
  confettiLayer: document.getElementById('confetti-layer'),
  startCrest: document.getElementById('start-crest'),
  screenStart: document.getElementById('screen-start'),
  screenPlay: document.getElementById('screen-play'),
  screenEnd: document.getElementById('screen-end'),
  btnStart: document.getElementById('btn-start'),
  btnMute: document.getElementById('btn-mute'),
  muteButtons: Array.from(document.querySelectorAll('[data-mute-btn]')),
  muteIcons: Array.from(document.querySelectorAll('[data-mute-icon]')),
  muteIcon: document.getElementById('mute-icon'),

  hudIzzatBadge: document.getElementById('hud-izzat-badge'),
  hudIzzatTrack: document.getElementById('hud-izzat-track'),
  hudIzzatFill: document.getElementById('hud-izzat-fill'),
  hudScore: document.getElementById('hud-score'),
  hudCombo: document.getElementById('hud-combo'),
  hudChaatFill: document.getElementById('hud-chaat-fill'),
  hudTimer: document.getElementById('hud-timer'),
  bossBanner: document.getElementById('boss-banner'),
  bossPips: document.getElementById('boss-pips'),

  relativeCard: document.getElementById('relative-card'),
  feedbackChip: document.getElementById('feedback-chip'),
  relativePortrait: document.getElementById('relative-portrait'),
  relativeName: document.getElementById('relative-name'),
  relativeRelation: document.getElementById('relative-relation'),
  personalityClue: document.getElementById('personality-clue'),
  questionText: document.getElementById('question-text'),
  reactionBubble: document.getElementById('reaction-bubble'),
  questionTimerFill: document.getElementById('question-timer-fill'),

  excuseButtons: Array.from(document.querySelectorAll('.excuse-btn')),
  btnFakeCall: document.getElementById('btn-fake-call'),
  fakeCallLabel: document.getElementById('fake-call-label'),

  overlayPhone: document.getElementById('overlay-phone'),
  overlayBoss: document.getElementById('overlay-boss'),
  bossIntroPortrait: document.getElementById('boss-intro-portrait'),

  endStatusKicker: document.getElementById('end-status-kicker'),
  endScore: document.getElementById('end-score'),
  endRankTitle: document.getElementById('end-rank-title'),
  endRankSubtitle: document.getElementById('end-rank-subtitle'),
  statSurvived: document.getElementById('stat-survived'),
  statDodged: document.getElementById('stat-dodged'),
  statCombo: document.getElementById('stat-combo'),
  endSpotlight: document.getElementById('end-spotlight'),
  endVisual: document.getElementById('end-visual'),
  endSpotlightLabel: document.getElementById('end-spotlight-label'),
  endSpotlightName: document.getElementById('end-spotlight-name'),
  endSpotlightQuote: document.getElementById('end-spotlight-quote'),
  btnPlayAgain: document.getElementById('btn-play-again'),
  btnShareWa: document.getElementById('btn-share-wa'),
};

let state = createInitialState();
let rafId = null;
let lastFrameMs = null;
let lastTickSecond = null;
const pendingTimers = new Set();

function scheduleTimer(fn, delayMs) {
  const id = window.setTimeout(() => {
    pendingTimers.delete(id);
    fn();
  }, delayMs);
  pendingTimers.add(id);
  return id;
}

function clearAllTimers() {
  for (const id of pendingTimers) {
    window.clearTimeout(id);
  }
  pendingTimers.clear();
}

function stopLoop() {
  if (rafId !== null) {
    window.cancelAnimationFrame(rafId);
    rafId = null;
  }
  lastFrameMs = null;
}

function showScreen(screenName) {
  els.screenStart.hidden = screenName !== 'start';
  els.screenPlay.hidden = screenName !== 'play';
  els.screenEnd.hidden = screenName !== 'end';
}

function clearFeedbackUI() {
  els.feedbackChip.hidden = true;
  els.feedbackChip.textContent = '';
  els.feedbackChip.className = 'feedback-chip';
  els.reactionBubble.hidden = true;
  els.reactionBubble.textContent = '';
  els.reactionBubble.className = 'reaction-bubble';
  els.relativeCard.classList.remove('is-shake', 'is-pop');
}

function updateHud() {
  const izzatPct = Math.max(0, Math.min(100, Math.round(state.izzat)));
  els.hudIzzatBadge.textContent = `${izzatPct}%`;
  els.hudIzzatFill.style.width = `${izzatPct}%`;
  els.hudIzzatFill.classList.toggle('is-danger', izzatPct <= 35);
  els.hudIzzatTrack.setAttribute('aria-valuenow', String(izzatPct));

  els.hudScore.textContent = String(state.score);
  els.hudCombo.textContent = `x${state.combo}`;

  const elapsed = SURVIVAL_SECONDS - state.survivalRemaining;
  const chaatPct = Math.max(0, Math.min(100, (elapsed / SURVIVAL_SECONDS) * 100));
  els.hudChaatFill.style.width = `${chaatPct.toFixed(1)}%`;

  if (state.phase === 'boss' || state.phase === 'boss_intro') {
    els.hudTimer.textContent = '🚨 BOSS';
    els.bossBanner.hidden = false;
    const filled = '●'.repeat(state.bossStreak);
    const empty = '○'.repeat(Math.max(0, BOSS_STREAK_TARGET - state.bossStreak));
    els.bossPips.textContent = `${filled}${empty}`.split('').join(' ');
    els.bossPips.setAttribute(
      'aria-label',
      `Boss streak ${state.bossStreak} of ${BOSS_STREAK_TARGET}`
    );
  } else {
    const secs = Math.max(0, Math.ceil(state.survivalRemaining));
    els.hudTimer.textContent = `🍲 ${secs}s`;
    els.bossBanner.hidden = true;
  }

  const qPct =
    state.questionTotalSec > 0
      ? Math.max(0, Math.min(100, (state.questionRemainingSec / state.questionTotalSec) * 100))
      : 0;
  els.questionTimerFill.style.width = `${qPct.toFixed(1)}%`;
  els.questionTimerFill.classList.toggle('is-urgent', state.questionRemainingSec <= 2.0);
}

function renderEncounter() {
  const isBoss = state.phase === 'boss';
  const rel = state.currentRelative;
  const q = state.currentQuestion;
  if (!rel || !q) return;

  clearFeedbackUI();
  void els.relativeCard.offsetWidth;
  els.relativeCard.classList.add('is-pop');
  els.relativeCard.classList.toggle('is-boss-card', isBoss);

  els.relativePortrait.innerHTML = renderRelativeFaceSVG(rel.id, 'asking', isBoss);
  els.relativeName.textContent = rel.name;
  els.relativeRelation.textContent = rel.relation;

  if (isBoss) {
    const p = PERSONALITIES[q.personality];
    els.personalityClue.className = 'personality-badge badge-boss';
    els.personalityClue.textContent = `🏆 Boss • ${q.clueTip} (${p.emoji} ${p.label})`;
  } else {
    const p = PERSONALITIES[rel.personality];
    els.personalityClue.className = `personality-badge ${p.badgeClass}`;
    els.personalityClue.textContent = `${p.emoji} ${p.label} • ${p.clueTip}`;
  }

  els.questionText.textContent = `“${q.text}”`;

  els.excuseButtons.forEach((btn, idx) => {
    const opt = state.currentOptions[idx];
    const textEl = btn.querySelector('.excuse-text');
    const cooldownEl = btn.querySelector('.cooldown-pill');
    btn.classList.remove('is-correct', 'is-wrong');
    btn.disabled = false;
    if (opt) {
      textEl.textContent = opt.text;
      cooldownEl.hidden = !opt.onCooldown;
    }
  });

  els.btnFakeCall.disabled = state.fakeCallsLeft <= 0;
  els.fakeCallLabel.textContent = `Fake Phone Call (${state.fakeCallsLeft} left)`;
  lastTickSecond = null;
  updateHud();
}

function showBeatFeedback({ chipText, chipClass, reactionText, reactionClass, mood }) {
  const isBoss = state.phase === 'boss' || state.caughtBy?.isBoss;
  els.relativeCard.classList.remove('is-pop');
  if (state.currentRelative) {
    els.relativePortrait.innerHTML = renderRelativeFaceSVG(
      state.currentRelative.id,
      mood,
      Boolean(isBoss)
    );
  }
  els.feedbackChip.textContent = chipText;
  els.feedbackChip.className = `feedback-chip ${chipClass}`;
  els.feedbackChip.hidden = false;

  els.reactionBubble.textContent = `“${reactionText}”`;
  els.reactionBubble.className = `reaction-bubble ${reactionClass}`;
  els.reactionBubble.hidden = false;

  if (mood === 'caught') {
    els.relativeCard.classList.remove('is-pop');
    void els.relativeCard.offsetWidth;
    els.relativeCard.classList.add('is-shake');
  }
}

function spawnVictoryConfetti() {
  els.confettiLayer.innerHTML = '';
  const prefersReduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  const colors = ['#F39221', '#FFD470', '#E86A17', '#A81824', '#136F48'];
  for (let i = 0; i < 24; i += 1) {
    const petal = document.createElement('span');
    petal.className = 'confetti-petal';
    petal.style.left = `${(i * 4.2 + Math.random() * 4) % 98}%`;
    petal.style.background = colors[i % colors.length];
    petal.style.animationDelay = `${(i * 0.08).toFixed(2)}s`;
    els.confettiLayer.appendChild(petal);
  }
}

function finishGame() {
  stopLoop();
  clearAllTimers();
  els.overlayPhone.hidden = true;
  els.overlayBoss.hidden = true;

  const rank = getEndTitle(state.score, state.won);
  els.endScore.textContent = String(state.score);
  els.endRankTitle.textContent = rank.title;
  els.endRankSubtitle.textContent = rank.subtitle;
  els.statSurvived.textContent = `${getSurvivedSeconds(state)}s`;
  els.statDodged.textContent = String(state.dodgedCount);
  els.statCombo.textContent = `x${state.bestCombo}`;

  if (state.won) {
    els.endStatusKicker.textContent = 'CHAAT COUNTER UNLOCKED!';
    els.endSpotlight.classList.add('is-victory');
    els.endVisual.classList.remove('is-portrait');
    els.endVisual.innerHTML = renderBuffetStallSVG();
    els.endSpotlightLabel.textContent = 'SHARMA JI DEFEATED';
    els.endSpotlightName.textContent = 'Chaat & Gulab Jamun Open!';
    els.endSpotlightQuote.textContent = `“${SHARMA_JI_BOSS.victoryLine}”`;
    spawnVictoryConfetti();
    playVictory();
  } else {
    els.confettiLayer.innerHTML = '';
    const catcher = state.caughtBy || {
      relative: state.currentRelative || SHARMA_JI_BOSS,
      line: 'Pakde gaye!',
      isBoss: false,
    };
    els.endStatusKicker.textContent = catcher.isBoss
      ? 'STOPPED AT THE CHAAT GATE!'
      : 'CAUGHT IN THE MANDAP!';
    els.endSpotlight.classList.remove('is-victory');
    els.endVisual.classList.add('is-portrait');
    els.endVisual.innerHTML = renderRelativeFaceSVG(
      catcher.relative.id,
      'caught',
      Boolean(catcher.isBoss)
    );
    els.endSpotlightLabel.textContent = 'CAUGHT BY';
    els.endSpotlightName.textContent = catcher.relative.name;
    els.endSpotlightQuote.textContent = `“${catcher.line}”`;
    playGameOver();
  }

  els.btnShareWa.href = buildWhatsAppShareUrl(state, window.location);
  showScreen('end');
}

function triggerBossIntroFlow() {
  stopLoop();
  state = {
    ...state,
    phase: 'boss_intro',
    survivalRemaining: 0,
    turnLocked: true,
  };
  updateHud();
  els.bossIntroPortrait.innerHTML = renderRelativeFaceSVG('sharma_ji', 'caught', true);
  els.overlayBoss.hidden = false;
  playBossIntro();

  scheduleTimer(() => {
    els.overlayBoss.hidden = true;
    state = enterBossRound(state);
    renderEncounter();
    playPopIn();
    startLoop();
  }, 1500);
}

function proceedAfterBeat() {
  if (state.phase === 'ended') {
    finishGame();
    return;
  }
  if (state.phase === 'playing' && state.survivalRemaining <= 0 && state.izzat > 0) {
    triggerBossIntroFlow();
    return;
  }
  state = drawNextEncounter(state);
  renderEncounter();
  playPopIn();
  startLoop();
}

function onChooseExcuse(optionIndex) {
  if (state.turnLocked || (state.phase !== 'playing' && state.phase !== 'boss')) return;
  unlockAudio();
  stopLoop();

  const result = submitExcuseChoice(state, optionIndex);
  state = result.state;

  els.excuseButtons.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === optionIndex) {
      btn.classList.add(result.outcome === 'fooled' ? 'is-correct' : 'is-wrong');
    }
  });
  els.btnFakeCall.disabled = true;

  if (result.outcome === 'fooled') {
    playCorrect(state.combo);
    showBeatFeedback({
      chipText: `+${result.pointsDelta} pts`,
      chipClass: 'is-good',
      reactionText: result.reactionLine,
      reactionClass: 'is-good',
      mood: 'fooled',
    });
  } else {
    playWrong();
    const chipLabel =
      result.outcome === 'caught_repeat'
        ? `Caught! Repeated (${result.izzatDelta} Izzat)`
        : `${result.izzatDelta} Izzat!`;
    showBeatFeedback({
      chipText: chipLabel,
      chipClass: result.outcome === 'caught_repeat' ? 'is-warn' : 'is-bad',
      reactionText: result.reactionLine,
      reactionClass: 'is-bad',
      mood: 'caught',
    });
  }

  updateHud();
  scheduleTimer(proceedAfterBeat, 760);
}

function onQuestionTimedOut() {
  stopLoop();
  const result = handleQuestionTimeout(state);
  state = result.state;

  els.excuseButtons.forEach((btn) => {
    btn.disabled = true;
  });
  els.btnFakeCall.disabled = true;

  playWrong();
  showBeatFeedback({
    chipText: `Time up! ${result.izzatDelta} Izzat`,
    chipClass: 'is-bad',
    reactionText: result.reactionLine,
    reactionClass: 'is-bad',
    mood: 'caught',
  });
  updateHud();
  scheduleTimer(proceedAfterBeat, 760);
}

function onTriggerFakeCall() {
  if (
    state.turnLocked ||
    state.fakeCallsLeft <= 0 ||
    (state.phase !== 'playing' && state.phase !== 'boss')
  ) {
    return;
  }
  unlockAudio();
  stopLoop();

  const res = triggerFakePhoneCall(state);
  if (!res.used) {
    startLoop();
    return;
  }
  state = res.state;
  els.excuseButtons.forEach((btn) => {
    btn.disabled = true;
  });
  els.btnFakeCall.disabled = true;
  els.fakeCallLabel.textContent = `Fake Phone Call (${state.fakeCallsLeft} left)`;
  updateHud();

  playPhoneCall();
  els.overlayPhone.hidden = false;

  scheduleTimer(() => {
    els.overlayPhone.hidden = true;
    proceedAfterBeat();
  }, 850);
}

function tickFrame(nowMs) {
  if (lastFrameMs === null) {
    lastFrameMs = nowMs;
  }
  const deltaSec = Math.min(0.1, Math.max(0, (nowMs - lastFrameMs) / 1000));
  lastFrameMs = nowMs;

  if (!document.hidden && !state.turnLocked && (state.phase === 'playing' || state.phase === 'boss')) {
    const res = advanceClock(state, deltaSec);
    state = res.state;
    updateHud();

    if (state.questionRemainingSec <= 2.0 && state.questionRemainingSec > 0) {
      const secBucket = Math.ceil(state.questionRemainingSec);
      if (secBucket !== lastTickSecond) {
        lastTickSecond = secBucket;
        playTick();
      }
    }

    if (res.triggerBossIntro) {
      triggerBossIntroFlow();
      return;
    }
    if (res.timedOutQuestion) {
      onQuestionTimedOut();
      return;
    }
  }

  rafId = window.requestAnimationFrame(tickFrame);
}

function startLoop() {
  stopLoop();
  if (document.hidden) return;
  lastFrameMs = performance.now();
  rafId = window.requestAnimationFrame(tickFrame);
}

function beginRun() {
  unlockAudio();
  stopLoop();
  clearAllTimers();
  els.confettiLayer.innerHTML = '';
  els.overlayPhone.hidden = true;
  els.overlayBoss.hidden = true;

  state = startNewRun();
  showScreen('play');
  renderEncounter();
  playStart();
  startLoop();
}

function syncMuteButton() {
  const mutedNow = isMuted();
  els.muteButtons.forEach((btn) => {
    btn.setAttribute('aria-pressed', String(mutedNow));
    btn.setAttribute('aria-label', mutedNow ? 'Unmute sound effects' : 'Mute sound effects');
  });
  els.muteIcons.forEach((iconEl) => {
    iconEl.textContent = mutedNow ? '🔇' : '🔊';
  });
}

function toggleMute() {
  unlockAudio();
  setMuted(!isMuted());
  syncMuteButton();
}

function handleKeyDown(event) {
  if (event.metaKey || event.ctrlKey || event.altKey) return;
  const key = event.key.toLowerCase();

  if (key === 'm') {
    toggleMute();
    return;
  }

  if (state.phase === 'playing' || state.phase === 'boss') {
    if (key === '1' || key === '2' || key === '3') {
      event.preventDefault();
      onChooseExcuse(Number(key) - 1);
      return;
    }
    if (key === 'c' || event.code === 'Space') {
      event.preventDefault();
      if (event.code === 'Space' && document.activeElement && document.activeElement.blur) {
        document.activeElement.blur();
      }
      onTriggerFakeCall();
    }
  }
}

function init() {
  els.canopy.innerHTML = renderWeddingCanopySVG();
  els.startCrest.innerHTML = renderCrestSVG();
  syncMuteButton();
  showScreen('start');

  els.btnStart.addEventListener('click', beginRun);
  els.btnPlayAgain.addEventListener('click', beginRun);
  els.muteButtons.forEach((btn) => {
    btn.addEventListener('click', toggleMute);
  });
  els.btnFakeCall.addEventListener('click', onTriggerFakeCall);
  els.excuseButtons.forEach((btn, idx) => {
    btn.addEventListener('click', () => onChooseExcuse(idx));
  });

  document.addEventListener('keydown', handleKeyDown);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopLoop();
    } else if (!state.turnLocked && (state.phase === 'playing' || state.phase === 'boss')) {
      startLoop();
    }
  });
}

init();

    return {  };
  }
  };
  var __cache = {};
  function __require(id) {
    if (__cache[id]) return __cache[id];
    var factory = __factories[id];
    if (!factory) throw new Error('Missing bundled module: ' + id);
    var mod = factory(__require);
    __cache[id] = mod;
    return mod;
  }
  __require('src/main.js');
})();