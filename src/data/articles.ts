import { Article, Language } from './types';
import { rumiArticles } from './rumiArticles';
import { rumiArticlesNew } from './rumiArticlesNew';
import { rumiArticlesBatch3 } from './rumiArticlesBatch3';
import { hadithArticlesNew } from './hadithArticlesNew';
import { newScholarlyArticles } from './newScholarlyArticles';
import { topicWiseHadithBatch1 } from './topicWiseHadithBatch1';
import { topicWiseHadithBatch2 } from './topicWiseHadithBatch2';
import { classicalEthicsBatch1 } from './classicalEthicsBatch1';
import { gscTargetedBlogsBatch1 } from './gscTargetedBlogsBatch1';

const baseArticles: Article[] = [
  {
    id: 'art-1',
    slug: 'masawat-e-islami-aur-khasail-e-nabawi',
    titleUrdu: 'سیرتِ نبوی ﷺ میں مساوات اور تواضع کے سنہرے واقعات',
    titleRoman: 'Masawat-e-Islami aur Khasail-e-Nabawi ﷺ: Equality and Humility in Prophetic Seerat',
    titleEnglish: 'Islamic Equality and the Sublime Humility of Prophet Muhammad ﷺ',
    category: 'khasail-e-nabawi',
    author: 'ادارہ اخلاقی باتیں',
    authorUrdu: 'ادارہ اخلاقی باتیں',
    authorEnglish: 'Akhlaqi Baatein Research Team',
    readTime: '6 منٹ',
    readTimeUrdu: '۶ منٹ مطالعہ',
    readTimeEnglish: '6 min read',
    publishedAt: '2026-10-15',
    summaryUrdu: 'حضور اکرم ﷺ کی حیاتِ طیبہ میں تواضع، سادگی اور انسانی مساوات کا بے مثال عملی نمونہ۔ خندق کھودنے سے لے کر خطبہ حجۃ الوداع تک کے ایمان افروز واقعات۔',
    summaryRoman: 'Huzoor Akram ﷺ ki hayat-e-tayyaba mein tawazoh, saadgi aur insani masawat ka be-misaal amli namoona. Khandaq khodne se le kar Khutba Hujjat-ul-Wida tak ke waqiat.',
    summaryEnglish: 'The peerless model of humility, simplicity, and universal human equality in the life of Prophet Muhammad ﷺ, from the Trench of Madinah to the Farewell Pilgrimage.',
    content: [
      {
        heading: 'Introduction',
        headingUrdu: 'مقدمہ: انسانی مساوات کا نبوی انقلاب',
        headingRoman: 'Muqaddama: Insani Masawat ka Inqilab',
        headingEnglish: 'Introduction: The Prophetic Revolution of Human Equality',
        bodyUrdu: `جب حضور نبی کریم ﷺ اس دنیا میں تشریف لائے تو عرب کا معاشرہ نسل پرستی، طبقاتی تفریق اور غرورِ جاہلیت کے اندھیروں میں ڈوبا ہوا تھا۔ قبیلہ قریش خود کو دوسروں سے افضل سمجھتا تھا اور غلاموں کو انسان کا درجہ تک نہیں دیا جاتا تھا۔ 
حضور ﷺ نے اس نسلی و طبقاتی گھمنڈ کو جڑ سے اکھاڑ پھینکا اور دنیا کو بتایا کہ تمام انسان ایک ہی آدمؑ کی اولاد ہیں اور بارگاہِ الٰہی میں برتری کا واحد معیار صرف تقویٰ اور پاکیزہ کردار ہے۔`,
        bodyRoman: `Jab Huzoor Nabi Kareem ﷺ is duniya mein tashreef laye to Arab ka muashra nasal-parasti, tabaqati tafreeq aur ghuroor-e-jahiliyyat ke andheron mein dooba hua tha. Qabeela Quraish khud ko doosron se afzal samajhta tha aur ghulamon ko insan ka darja tak nahi diya jata tha.
Huzoor ﷺ ne is nasli o tabaqati ghumand ko jarr se ukhaarr phenka aur duniya ko bataya ke tamam insan aik hi Adam (A.S) ki aulad hain aur bargah-e-ilahi mein bartari ka wahid meyar sirf taqwa aur pakeeza kirdar hai.`,
        bodyEnglish: `When Prophet Muhammad ﷺ was sent to humanity, pre-Islamic Arabian society was immersed in tribal chauvinism, racial pride, and severe class discrimination. The ruling elite deemed themselves naturally superior, while marginalized souls and slaves were denied basic human dignity.
The Prophet ﷺ uprooted this entrenched racial vanity, proclaiming to the world that all human beings descend from the same parentage of Adam (A.S), and that true nobility before God resides strictly in piety, integrity, and good character.`
      },
      {
        heading: 'Battle of the Trench',
        headingUrdu: 'غزوہ خندق اور پتھر توڑنے کا تاریخی منظر',
        headingRoman: 'Ghazwa Khandaq aur Amli Tawazoh',
        headingEnglish: 'The Battle of the Trench and Exemplary Humility in Labor',
        bodyUrdu: `جب مدینہ منورہ پر دس ہزار کا لشکر حملہ آور ہوا اور صحابہ کرامؓ شدید سردی اور فاقہ کشی کے عالم میں خندق کھود رہے تھے، تو رسول اللہ ﷺ نے کسی محل یا خیمے میں بیٹھ کر حکم نہیں دیا بلکہ عام مزدوروں کی طرح اپنے مبارک ہاتھوں سے کدال چلائی اور مٹی اٹھائی۔
صحابہ کرامؓ نے دیکھا کہ شدید بھوک کی وجہ سے حضور ﷺ کے شکمِ مبارک پر دو پتھر بندھے ہوئے تھے۔ جب خندق میں ایک سخت چٹان آ گئی جسے صحابہ توڑنے سے قاصر رہے، تو حضور ﷺ نے خود کدال اٹھائی اور ضرب لگا کر اسے ریزہ ریزہ کر دیا۔ یہ وہ عملی مساوات تھی جس نے غلام اور آقا کے فرق کو ہمیشہ کے لیے مٹا دیا۔`,
        bodyRoman: `Jab Madinah Munawwarah par das hazar ka lashkar hamla-awar hua aur Sahaba Karam (R.A) shadeed sardi aur faqa-kashi ke aalam mein khandaq khod rahe thay, to Rasool Allah ﷺ ne kisi mahal ya khaimay mein baith kar hukum nahi diya balkay aam mazdooron ki tarah apne mubarak hathon se kudal chalai aur mitti uthai.
Sahaba Karam (R.A) ne dekha ke shadeed bhook ki wajah se Huzoor ﷺ ke shikam-e-mubarak par do patthar bandhe hue thay. Jab khandaq mein aik sakht chattan aa gayi jisay sahaba todne se qasir rahe, to Huzoor ﷺ ne khud kudal uthai aur zarb laga kar usay reza reza kar diya. Yeh woh amli masawat thi jis ne ghulam aur aqa ke farq ko hamesha ke liye mita diya.`,
        bodyEnglish: `When an allied army of ten thousand marched upon Madinah and the Companions (R.A) were digging the defensive trench amidst freezing winds and hunger, the Prophet ﷺ did not oversee from the warmth of a pavilion. Instead, he toiled shoulder-to-shoulder with his companions, swinging a pickaxe and carrying baskets of dirt with his own blessed hands.
When a massive boulder impeded excavation, the Prophet ﷺ struck it himself, shattering the stone. This practical solidarity dissolved all hierarchies between leader and follower, master and servant.`
      },
      {
        heading: 'Farewell Sermon',
        headingUrdu: 'خطبہ حجۃ الوداع کا تاریخی چارٹر',
        headingRoman: 'Khutba Hujjat-ul-Wida ka Manshoor',
        headingEnglish: 'The Farewell Pilgrimage: The Universal Charter of Human Rights',
        bodyUrdu: `میدانِ عرفات میں ایک لاکھ سے زائد صحابہ کرام کے سامنے آپ ﷺ نے انسانی حقوق کا ابدی منشور عطا کرتے ہوئے فرمایا:
"اے لوگو! تم سب کا رب ایک ہے اور تمہارا باپ (آدم) ایک ہے۔ سن لو! کسی عربی کو کسی عجمی پر، اور کسی عجمی کو کسی عربی پر، نہ کسی گورے کو کالے پر، اور نہ کسی کالے کو گورے پر کوئی فضیلت حاصل ہے، مگر تقویٰ کے سبب۔"
یہ وہ انقلاب تھا جس نے سیدنا بلال حبشیؓ، سیدنا سلمان فارسیؓ اور سیدنا صہیب رومیؓ کو قریش کے سرداروں کی پہلی صف میں لا کھڑا کیا۔`,
        bodyRoman: `Maidan-e-Arafat mein aik lakh se zayed sahaba karam ke samne aap ﷺ ne insani huqooq ka abadi manshoor ata karte hue farmaya:
"Aye logo! Tum sab ka Rab aik hai aur tumhara baap (Adam) aik hai. Sun lo! Kisi Arabi ko kisi Ajami par, aur kisi Ajami ko kisi Arabi par, na kisi goray ko kalay par, aur na kisi kalay ko goray par koi fazeelat حاصل hai, magar taqwa ke sabab."
Yeh woh inqilab tha jis ne Bilal Habshi (R.A) aur Salman Farsi (R.A) ko Quraish ke sardaron ke barabar khara kiya.`,
        bodyEnglish: `Before a gathering exceeding one hundred thousand pilgrims on the plains of Arafat, Prophet Muhammad ﷺ delivered the universal charter of human equality:
"O people! Verily your Lord is One and your father is one. An Arab has no superiority over a non-Arab, nor does a non-Arab have superiority over an Arab; a white person has no superiority over a black person, nor does a black person have superiority over a white person, except through God-consciousness."
This divine truth elevated Bilal the Abyssinian, Salman the Persian, and Suhayb the Roman to the foremost ranks of leadership alongside the nobility of Quraish.`
      },
      {
        heading: 'Humility in Daily Household Life',
        headingUrdu: 'گھریلو زندگی اور روزمرہ معمولات میں سادگی و تواضع',
        headingRoman: 'Gharelu Zindagi aur Rozmarrah Mamoolat mein Saadgi o Tawazoh',
        headingEnglish: 'Simplicity and Humility in Everyday Household Life',
        bodyUrdu: `ریاستِ مدینہ کے سربراہ اور دو جہانوں کے سردار ہونے کے باوجود حضور اکرم ﷺ کی گھریلو زندگی سادگی اور عاجزی کا پیکر تھی۔ ام المومنین حضرت عائشہ صدیقہؓ سے جب پوچھا گیا کہ رسول اللہ ﷺ گھر میں کیا کرتے تھے تو آپؓ نے فرمایا کہ وہ اپنے اہلِ خانہ کی خدمت میں مصروف رہتے، اپنے کپڑے خود سی لیتے، اپنے جوتے خود مرمت فرما لیتے اور بکری کا دودھ خود دوہ لیتے تھے (صحیح بخاری)۔
جب کوئی مہمان یا صحابی مجلس میں تشریف لاتے تو آپ ﷺ ان کے لیے مخصوص امتیاز یا بلند نشست نہیں رکھتے تھے، بلکہ جہاں جگہ ملتی وہیں تشریف فرما ہو جاتے۔ حتیٰ کہ باہر سے آنے والا اجنبی شخص صحابہؓ کے درمیان بیٹھے حضور ﷺ کو پہچان نہیں پاتا تھا اور پوچھتا تھا کہ آپ میں سے محمد ﷺ کون ہیں۔ یہ سادگی اس بات کا ثبوت تھی کہ اسلام میں عزت کا معیار ظاہری شان و شوکت نہیں بلکہ عاجزی اور حسنِ اخلاق ہے۔`,
        bodyRoman: `Riyasat-e-Madinah ke sarbarah hone ke bawajood Huzoor Akram ﷺ ki gharelu zindagi nihayat saadgi aur aajzi ka namoona thi. Umm-ul-Momineen Hazrat Aisha Siddiqa (R.A) farmati hain ke Rasool Allah ﷺ ghar mein ahl-e-khana ki khidmat mein masroof rehte, apne kapray khud see lete aur jootay khud marammat farma lete thay (Sahih Bukhari).
Majlis mein bhi Aap ﷺ kisi khaas oonchi nashist par nahi baithte thay balkay jahan jagah milti wahin tashreef farma ho jate, yahan tak ke bahir se aane wala ajnabi shakhs poochta ke aap mein se Muhammad ﷺ kaun hain.`,
        bodyEnglish: `Despite serving as the head of state in Madinah and the final Messenger of God, Prophet Muhammad ﷺ led a household life marked by extraordinary modesty. When asked what the Prophet ﷺ did at home, Aisha (R.A) replied that he served his family, mended his own sandals, patched his own garments, and attended to everyday chores until the call to prayer sounded (Sahih al-Bukhari).
In public gatherings, he sat wherever space was available rather than occupying an elevated throne, to the point that visiting travelers often had to ask which person in the circle was the Messenger of Allah ﷺ.`
      },
      {
        heading: 'Modern Lessons for Muslim Society',
        headingUrdu: 'آج کے معاشرے کے لیے نبوی مساوات کے عملی اسباق',
        headingRoman: 'Aaj ke Muashray ke liye Nabawi Masawat ke Amli Asbaaq',
        headingEnglish: 'Practical Lessons of Prophetic Equality for Modern Society',
        bodyUrdu: `آج جب ہمارے معاشرے میں ذات پات، زبان، علاقائیت اور مالی حیثیت کی بنیاد پر فاصلے بڑھ رہے ہیں، سیرتِ نبوی ﷺ ہمیں ایک روشن لائحہ عمل عطا کرتی ہے۔ اپنے ماتحت ملازمین، گھریلو خادمین اور محنت کش طبقے کے ساتھ عزت و احترام سے پیش آنا، ان کی اجرت وقت پر ادا کرنا اور انہیں اپنے برابر انسان سمجھنا حقیقی ایمانی تقاضا ہے۔
اگر ہر مسلمان اپنے گھر، دفتر اور محلے میں تکبر کے بجائے تواضع اور تعصب کے بجائے اخوت کو اپنا لے تو نفرتیں خود بخود محبت اور بھائی چارے میں تبدیل ہو جائیں گی۔ یہی وہ اخلاقی انقلاب ہے جس نے چودہ سو سال قبل بکھری ہوئی انسانیت کو یکجا کیا تھا۔`,
        bodyRoman: `Aaj jab hamare muashray mein zaat-paat, zaban aur daulat ki buniyad par faaslay barh rahe hain, Seerat-e-Nabawi ﷺ hamein wazeh rasta dikhati hai. Apne mulazimeen, ghar ke khadimon aur mazdooron ke sath izzat se pesh aana aur unki ujrat waqt par ada karna iman ka taqaza hai.
Agar har Musalman ghar aur daftar mein takabbur ki jagah aajzi aur taasub ki jagah mohabbat ko apna le to pura muashra aman ka gehwara ban sakta hai.`,
        bodyEnglish: `In a contemporary world still fractured by status, class, and tribalism, the Prophetic model offers an urgent corrective. Honoring employees, domestic workers, and laborers, paying wages promptly, and discarding superiority complexes are direct expressions of living faith.
When believers replace arrogance with humility in their homes and workplaces, social resentment gives way to mutual dignity and lasting brotherhood.`
      }
    ],
    keyTakeaways: [
      'حقیقی برتری خاندان، مال یا رنگ سے نہیں بلکہ پاکیزہ اخلاق اور تقویٰ سے حاصل ہوتی ہے۔',
      'گھر کے کام کاج اور محنت مزدوری میں عار محسوس نہ کرنا سنتِ نبوی ہے۔',
      'قیادت کا اصل حسن تکبر میں نہیں بلکہ عاجزی اور خادمانہ رویے میں پنہاں ہے۔',
      'معاشرتی تفریق کو ختم کر کے کمزوروں کو عزت دینا ہر مؤمن کی اخلاقی ذمہ داری ہے۔'
    ],
    keyTakeawaysRoman: [
      'Haqeeqi bartari nasal ya daulat se nahi balkay taqwa aur achay kirdar se milti hai.',
      'Ghar ke kaam aur mehnat mazdoori mein sharm mehsoos na karna Sunnat-e-Nabawi hai.',
      'Qiyadat ka asal husn aajzi aur awam ki khidmat mein hai.',
      'Kamzoron ko izzat dena aur tabaqati farq mitana har momin par lazim hai.'
    ],
    keyTakeawaysEnglish: [
      'Genuine human worth is measured solely by piety, moral integrity, and compassion.',
      'Engaging in manual labor and household service is a timeless prophetic tradition.',
      'Authentic leadership is defined by selfless humility and service to others.',
      'Dismantling social prejudice and honoring the vulnerable is a religious obligation.'
    ],
    tags: ['Seerat-un-Nabi', 'Masawat', 'Tawazoh', 'Akhlaq']
  },
  {
    id: 'art-2',
    slug: 'hazrat-umar-farooq-ki-raat-ki-gasht-aur-adal',
    titleUrdu: 'حضرت عمر فاروقؓ کا عدل، رات کا گشت اور رعایا کی خبرگیری',
    titleRoman: 'Hazrat Umar Farooq (R.A) ka Adal aur Raat ka Gasht: Justice and Accountability',
    titleEnglish: 'The Justice and Night Patrols of Caliph Umar ibn al-Khattab (R.A)',
    category: 'aqwal-e-sahaba',
    author: 'ادارہ اخلاقی باتیں',
    authorUrdu: 'ادارہ اخلاقی باتیں',
    authorEnglish: 'Akhlaqi Baatein Research Team',
    readTime: '7 منٹ',
    readTimeUrdu: '۷ منٹ مطالعہ',
    readTimeEnglish: '7 min read',
    publishedAt: '2026-10-18',
    summaryUrdu: 'امیر المومنین حضرت عمر فاروق رضی اللہ عنہ کی مدینہ کے گلی کوچوں میں راتوں کی گشت، دیگچی پکاتی بیوہ کی مدد اور حکمرانوں کے کڑے احتساب کی داستان۔',
    summaryRoman: 'Ameer-ul-Momineen Hazrat Umar Farooq (R.A) ki Madinah ke gali koochon mein raaton ki gasht aur bhookay bachon ki khabar-geeri.',
    summaryEnglish: 'The nocturnal patrols of the Second Caliph through the outskirts of Madinah, carrying flour upon his own shoulders to relieve a starving widow and her children.',
    content: [
      {
        heading: 'Night Vigilance',
        headingUrdu: 'راتوں کا گشت اور دردِ دل کی کیفیت',
        headingRoman: 'Raat ki Gasht aur Raaya ki Fikr',
        headingEnglish: 'Nocturnal Patrols and Keen Sense of Accountability',
        bodyUrdu: `سیدنا عمر بن خطاب رضی اللہ عنہ جب مسلمانوں کے خلیفہ بنے تو انہوں نے حکومت کو عیش و عشرت کا ذریعہ نہیں بلکہ ایک خوفناک ذمہ داری سمجھا۔ آپ اکثر راتوں کو مدینہ منورہ اور اس کے مضافات میں اکیلے گشت کیا کرتے تھے۔
آپ کا مشہور فرمان تھا: "اگر فرات کے کنارے ایک کتا بھی پیاسا یا بھوکا مر جائے تو مجھے ڈر ہے کہ قیامت کے دن اللہ عمر سے اس کی بازپرس فرمائے گا۔"`,
        bodyRoman: `Sayyidna Umar bin Khattab (R.A) jab Musalmanon ke khalifa bane to unhon ne hukumat ko aish-o-ishrat ka zariya nahi balkay aik khaufnak zimmedari samjha. Aap aksar raaton ko Madinah Munawwarah ke muzafat mein gasht kiya karte thay.
Aap ka farman tha: "Agar Furaat ke kinare aik kutta bhi pyasa mar jaye to mujhe darr hai ke qayamat ke din Allah Umar se baaz-purs farmaye ga."`,
        bodyEnglish: `When Umar ibn al-Khattab (R.A) assumed the caliphate, he viewed governance not as a throne of luxury, but as an overwhelming sacred trust. He regularly walked through the streets and desert outskirts of Madinah at night to personally observe the condition of his people.
He famously declared: "If a stray dog were to die of hunger on the banks of the Euphrates, I fear that Allah would hold Umar accountable for it on the Day of Judgment."`
      },
      {
        heading: 'The Starving Children',
        headingUrdu: 'بیت المال سے بوری کندھے پر اٹھانا',
        headingRoman: 'Bait-ul-Maal se Bojh Uthana',
        headingEnglish: 'Bearing the Burden from the Public Treasury',
        bodyUrdu: `جب حضرت عمرؓ نے ایک خیمے میں بچوں کو بھوک سے روتے دیکھا اور ماں کو پانی میں کنکر ڈال کر بہلاتے پایا، تو آپ فوراً بیت المال گئے اور آٹے و گھی کی بوری خود اٹھائی۔
جب غلام اسلم نے بوری اٹھانا چاہی تو خلیفہ نے روتے ہوئے فرمایا: "کیا قیامت کے دن تم عمر کا بوجھ اٹھاؤ گے؟" آپ نے خود کھانا تیار کیا اور بچوں کو اپنے ہاتھوں سے کھلایا۔`,
        bodyRoman: `Jab Hazrat Umar (R.A) ne aik baywah ke bachon ko bhook se rotay dekha to foran Bait-ul-Maal se aatay ki bori apne kandhay par uthai.
Ghulam ne kaha ke bojh main uthata hoon, to Umar (R.A) ne farmaya: "Kya qayamat ke din tum Umar ka bojh uthao ge?" Unhon ne khud khana paka kar bachon ko khilaya.`,
        bodyEnglish: `Upon discovering a destitute mother boiling pebbles in water merely to lull her weeping children to sleep, Caliph Umar rushed to the treasury. He loaded a heavy sack of flour and provisions upon his own back.
When his servant Aslam offered to carry the sack, Umar wept and answered: "Will you carry my sins on the Day of Judgment?" He walked the distance himself, stoked the fire, prepared the food, and waited until the children smiled.`
      },
      {
        heading: 'Accountability of Governors and Officials',
        headingUrdu: 'گورنروں اور سرکاری عہدیداروں کا کڑا احتساب',
        headingRoman: 'Governors aur Sarkari Ohdedaron ka Kara Ehtisab',
        headingEnglish: 'Strict Accountability of Governors and Public Officials',
        bodyUrdu: `حضرت عمر فاروقؓ کا عدل صرف عام شہریوں تک محدود نہ تھا بلکہ آپ نے حکومتی گورنروں اور ریاستی عمال کے لیے تاریخ کا سخت ترین نظامِ احتساب قائم فرمایا۔ کسی بھی گورنر کی تقرری کے وقت اس کے تمام ذاتی اثاثوں کی فہرست تیار کی جاتی تھی اور عہدے سے فراغت پر دوبارہ جانچ کی جاتی کہ کہیں سرکاری منصب سے ناجائز فائدہ تو نہیں اٹھایا گیا۔
آپ گورنروں سے چار باتوں کا عہد لیتے تھے: باریک عیش و عشرت والا لباس نہیں پہنیں گے، چھنا ہوا شاہی آٹا نہیں کھائیں گے، ترکی گھوڑے پر غرور کی سواری نہیں کریں گے، اور اپنے دروازے پر دربان مقرر نہیں کریں گے تاکہ کوئی مظلوم یا حاجت مند کسی بھی وقت براہِ راست اپنی شکایت پیش کر سکے۔ حج کے موقع پر تمام گورنروں کو جمع کر کے عوام کے سامنے ان کے خلاف شکایات سنی جاتیں اور فوری انصاف فراہم کیا جاتا تھا۔`,
        bodyRoman: `Hazrat Umar Farooq (R.A) ka adal sirf aam logon tak mehdood na tha balkay aap ne sarkari governors aur ohdedaron ke liye tareekh ka sakht tareen ehtisab nizam qaim farmaya. Kisi bhi governor ki taqarruri ke waqt us ke zaati asason ki fehrist banai jati thi taake koi mansab se najayaz faida na utha sake.
Aap governors ko sakht hidayat dete thay ke apne darwaze par darban na bithayein taake koi bhi mazloom bila-khauf apni shikayat pesh kar sake, aur Hajj ke mauqay par khule aam awam ke samne un ka ehtisab hota tha.`,
        bodyEnglish: `Caliph Umar's (R.A) sense of justice applied most rigorously to state officials. Before appointing any governor, he recorded an inventory of their personal assets so that unexplained enrichment during public office could be audited and returned to the public treasury.
He instructed governors never to place gatekeepers at their doors that might block the poor or oppressed from seeking immediate redress. During the annual pilgrimage season, he summoned provincial leaders to answer publicly before ordinary citizens.`
      },
      {
        heading: 'Supremacy of Law and Social Welfare',
        headingUrdu: 'قانون کی بالادستی اور فلاحی ریاست کا قیام',
        headingRoman: 'Qanoon ki Baladasti aur Falahi Riyasat ka Qiyam',
        headingEnglish: 'Rule of Law and Founding the Islamic Welfare State',
        bodyUrdu: `عہدِ فاروقی کی ایک روشن مثال مصر کے گورنر حضرت عمرو بن العاصؓ کے بیٹے کا مشہور واقعہ ہے۔ جب ایک قبطی (غیر مسلم مصری شہری) نے گھوڑ دوڑ میں گورنر کے بیٹے کو ہرا دیا اور بیٹے نے غصے میں اسے کوڑا مارا تو وہ مظلوم شکایت لے کر مدینہ پہنچا۔ حضرت عمرؓ نے گورنر اور ان کے بیٹے دونوں کو طلب کیا، مظلوم کے ہاتھ میں کوڑا دیا اور اس کا پورا بدلہ دلوایا، اور پھر وہ سنہرا جملہ ارشاد فرمایا جو آج بھی انسانی حقوق کی تاریخ میں جگمگا رہا ہے: "تم نے لوگوں کو کب سے اپنا غلام بنا لیا حالانکہ ان کی ماؤں نے انہیں آزاد جنا تھا!"
اسی طرح آپؓ نے بوڑھوں، معذوروں، یتیموں اور غیر مسلم نادار شہریوں تک کے لیے بیت المال سے مستقل وظائف مقرر فرمائے۔ ایک مرتبہ ایک بوڑھے ذمی (غیر مسلم شہری) کو بھیک مانگتے دیکھا تو فوری طور پر اس کا جزیہ معاف کر دیا اور بیت المال سے اس کا ماہانہ وظیفہ جاری کرایا، یہ فرماتے ہوئے کہ یہ انصاف نہیں کہ ہم اس کی جوانی میں ٹیکس لیں اور بڑھاپے میں اسے بے سہارا چھوڑ دیں۔`,
        bodyRoman: `Ahd-e-Farooqi mein qanoon ke samne ameer aur ghareeb, governor aur aam shehri sab barabar thay. Jab Misr ke governor ke betay ne aik aam Qibti shehri par zulm kiya to Hazrat Umar (R.A) ne dono ko Madinah talab kar ke mazloom ko pura insaf dilwaya aur farmaya: "Tum ne logon ko kab se ghulam bana liya halanke un ki maon ne unhein azaad jana tha!"
Aap ne budhay, yateem aur ghair-Muslim nadaar shehriyon ke liye bhi Bait-ul-Maal se wazaif muqarrar farmaye aur aik misali falahi riyasat ki buniyad rakhi.`,
        bodyEnglish: `Under Umar's (R.A) administration, no family lineage or official rank stood above the law. When the son of a provincial governor struck an ordinary Egyptian citizen after losing a race, Umar summoned both father and son to Madinah, granted the citizen full legal restitution, and delivered his immortal rebuke: "Since when have you enslaved people whom their mothers bore free?"
He further pioneered social welfare stipends for infants, widows, the elderly, and impoverished non-Muslim citizens alike—remarking that it was unjust to collect civic dues from a citizen in youth and abandon them in old age.`
      },
      {
        heading: 'Lessons for Modern Leadership and Personal Responsibility',
        headingUrdu: 'موجودہ دور کے حکمرانوں اور ہر فرد کے لیے عملی اسباق',
        headingRoman: 'Maujooda Daur ke liye Amli Asbaaq',
        headingEnglish: 'Enduring Lessons for Leaders and Citizens Today',
        bodyUrdu: `حضرت عمر فاروقؓ کی سیرت صرف حکمرانوں کے لیے نہیں بلکہ ہر اس شخص کے لیے مشعلِ راہ ہے جس کے سپرد کوئی بھی ذمہ داری ہو—خواہ وہ گھر کا سربراہ ہو، استاد ہو، دفتر کا منیجر ہو یا کاروبار کا مالک۔ ذمہ داری کا احساس، ماتحتوں کے حقوق کی پاسداری، قانون کا احترام اور خدا کے سامنے جوابدہی کا خوف وہ چار ستون ہیں جن پر ایک کامیاب اور خوشحال معاشرہ تعمیر ہوتا ہے۔`,
        bodyRoman: `Hazrat Umar Farooq (R.A) ki seerat sirf hukmaranon ke liye nahi balkay ghar ke sarbarah, ustad, manager aur har zimmedar fard ke liye mashal-e-rah hai. Adal, amanat, zimmedari ka ehsas aur Allah ke samne jawab-dehi ka khauf hi ek behtareen muashray ki buniyad hain.`,
        bodyEnglish: `The legacy of Umar ibn al-Khattab (R.A) speaks not only to heads of state, but to parents, teachers, managers, and every individual entrusted with authority. Integrity, fairness toward subordinates, respect for the law, and mindfulness of accountability before God remain the timeless pillars of thriving communities.`
      }
    ],
    keyTakeaways: [
      'حکمرانی اور منصب طاقت کا نشہ نہیں بلکہ آخرت کی سخت جوابدہی ہے۔',
      'عوام کے دکھ درد کو خود جا کر دیکھنا ہی سچی حکمرانی ہے۔',
      'انسان کو اپنے فرائض کا بوجھ خود اٹھانا چاہیے اور عاجزی کا دامن نہیں چھوڑنا چاہیے۔'
    ],
    keyTakeawaysRoman: [
      'Hukumat aish nahi balkay aakhirat ki sakht jawab-dehi hai.',
      'Awam ke dukh dard ko khud dekhna hi sachi qiyadat hai.',
      'Apne faraiz ka bojh khud uthana chahiye.'
    ],
    keyTakeawaysEnglish: [
      'Public authority is a profound spiritual burden, not a tool for self-indulgence.',
      'A true leader directly witnesses the struggles of the most vulnerable.',
      'Humility in duty is the ultimate ornament of righteous justice.'
    ],
    tags: ['Hazrat-Umar', 'Farooqi-Adal', 'Bait-ul-Maal', 'Khilafat']
  },
  {
    id: 'art-3',
    slug: 'hamsaye-ke-huqooq-islami-taleemat',
    titleUrdu: 'اسلام میں ہمسائے (پڑوسی) کے حقوق اور ہماری ذمہ داریاں',
    titleRoman: 'Islam mein Hamsaye ke Huqooq: Rights of Neighbors in Islamic Teachings',
    titleEnglish: 'The Rights of Neighbors in Islamic Teachings & Modern Social Ethics',
    category: 'irshadat-e-nabawi',
    author: 'ادارہ اخلاقی باتیں',
    authorUrdu: 'ادارہ اخلاقی باتیں',
    authorEnglish: 'Akhlaqi Baatein Research Team',
    readTime: '5 منٹ',
    readTimeUrdu: '۵ منٹ مطالعہ',
    readTimeEnglish: '5 min read',
    publishedAt: '2026-10-19',
    summaryUrdu: 'پڑوسیوں کے چالیس گھروں تک حقوق، حضرت جبریلؑ کی مسلسل وصیت اور مسلم و غیر مسلم ہمسایوں کے ساتھ حسنِ سلوک کی جامع رہنمائی۔',
    summaryRoman: 'Parosion ke 40 gharon tak huqooq, Hazrat Jibreel (A.S) ki musalsal wasiyyat aur husn-e-sulook.',
    summaryEnglish: 'Comprehensive guidance on honoring neighbors up to forty households, regardless of faith, and guarding their privacy and peace.',
    content: [
      {
        heading: 'The Sacred Counsel',
        headingUrdu: 'حضرت جبریلؑ کی وصیت اور میراث کا گمان',
        headingRoman: 'Jibreel A.S ki Wasiyyat',
        headingEnglish: 'The Continuous Counsel of Archangel Gabriel',
        bodyUrdu: `رسول اللہ ﷺ نے ارشاد فرمایا: "حضرت جبریل علیہ السلام مجھے پڑوسی کے حقوق کی اس قدر کثرت اور تاکید کے ساتھ وصیت فرماتے رہے کہ مجھے گمان ہونے لگا کہ شاید وہ پڑوسی کو وراثت اور جائیداد کا حصہ دار بنا دیں گے۔" (صحیح بخاری: 6014، صحیح مسلم: 2624)
اسلام ایک کامل معاشرتی دین ہے جو محض انفرادی عبادات پر اکتفا نہیں کرتا بلکہ گھر کی دہلیز سے باہر نکل کر گلی محلے میں امن، محبت، باہمی اعتماد اور ہمدردی کی فضا قائم کرتا ہے۔ قرآنِ مجید میں سورۃ النساء (آیت 36) میں اللہ تعالیٰ نے والدین اور رشتہ داروں کے فوراً بعد رشتہ دار پڑوسی اور اجنبی پڑوسی کے ساتھ احسان اور حسنِ سلوک کا حکم دیا ہے۔`,
        bodyRoman: `Rasool Allah ﷺ ne farmaya: "Hazrat Jibreel (A.S) mujhe parosi ke huqooq ki is qadar takeed karte rahe ke mujhe gumaan hone laga ke shayad woh parosi ko wirasat mein hissa-daar bana dein ge." (Sahih Bukhari: 6014, Sahih Muslim: 2624)
Islam sirf infiradi ibadat ka nahi balkay pakeeza muashrat ka deen hai. Surah An-Nisa (4:36) mein Allah Ta'ala ne walidain aur rishtedaron ke baad rishtedar aur ghair-rishtedar dono parosion ke sath ihsan aur bhalai ka wazeh hukum diya hai.`,
        bodyEnglish: `The Messenger of Allah ﷺ said: "The Angel Gabriel continued to enjoin me with regard to the neighbor with such insistence that I began to think he would make the neighbor an inheritor in one's estate." (Sahih al-Bukhari 6014; Sahih Muslim 2624)
Islam is a deeply social faith that extends compassion beyond private worship into the neighborhood street. In Surah An-Nisa (4:36), immediately after devotion to God and kindness to parents, the Quran commands excellence toward both the neighbor who is kin and the neighbor who is a stranger.`
      },
      {
        heading: 'Three Categories of Neighbors in Islam',
        headingUrdu: 'اسلام میں پڑوسیوں کی تین اقسام اور ان کے درجات',
        headingRoman: 'Islam mein Parosion ki 3 Aqsaam aur Un ke Darjat',
        headingEnglish: 'The Three Categories of Neighbors in Islamic Ethics',
        bodyUrdu: `علمائے کرام اور فقہاء نے احادیثِ مبارکہ کی روشنی میں پڑوسی کی تین قسمیں بیان فرمائی ہیں:
اول: وہ پڑوسی جو مسلمان بھی ہو اور رشتہ دار بھی — اس کے تین حقوق ہیں: پڑوسی ہونے کا حق، رشتہ داری کا حق، اور اسلام کا حق۔
دوم: وہ پڑوسی جو مسلمان ہو مگر رشتہ دار نہ ہو — اس کے دو حقوق ہیں: پڑوسی ہونے کا حق اور اخوتِ اسلامی کا حق۔
سوم: غیر مسلم پڑوسی — اس کا بھی پڑوسی اور انسان ہونے کا پورا حق ہے، جس میں سلامتی، تحفظ، حسنِ سلوک، بیماری میں عیادت اور مشکل وقت میں مدد شامل ہے۔
حضرت عبداللہ بن عمروؓ کے گھر جب بکری ذبح ہوئی تو انہوں نے بار بار اپنے خادم سے پوچھا: "کیا تم نے ہمارے یہودی پڑوسی کو اس میں سے تحفہ بھیجا؟" اور پھر حضرت جبریلؑ والی حدیث سنائی۔ یہ اسلامی رواداری اور حسنِ معاشرت کا لازوال عملی نمونہ ہے۔`,
        bodyRoman: `Ulema ne ahadith ki roshni mein parosion ki teen aqsaam bayan ki hain: pehla woh jo Musalman bhi ho aur rishtedar bhi (3 huqooq), doosra Musalman parosi (2 huqooq), aur teesra ghair-Muslim parosi jis ka insani aur parosi hone ka mukammal haq hai.
Hazrat Abdullah bin Amr (R.A) ke ghar jab bakri zibah hui to unhon ne bar bar pucha ke kya hamare Yahoodi parosi ko gosht bheja gaya hai — yeh Islami rawadari aur husn-e-sulook ki behtareen misal hai.`,
        bodyEnglish: `Classical scholars classify neighbors into three distinct tiers based on Prophetic traditions: the neighbor who is both Muslim and a relative (holding three rights), the Muslim neighbor (holding two rights), and the non-Muslim neighbor (holding the full inviolable right of neighborliness and human dignity).
When a sheep was slaughtered in the household of the Companion Abdullah ibn Amr (R.A), he repeatedly asked his servant whether a portion had been gifted to their Jewish neighbor, citing the Prophet's ﷺ emphasis on Jibreel's counsel—a shining model of practical civic kindness.`
      },
      {
        heading: 'Protecting Neighbors from Harm and Sharing Blessings',
        headingUrdu: 'پڑوسی کو تکلیف سے بچانا اور خوشی و غمی میں شریک ہونا',
        headingRoman: 'Parosi ko Takleef se Bachana aur Khushi Ghami mein Shareek Hona',
        headingEnglish: 'Shielding Neighbors from Harm and Sharing Daily Kindness',
        bodyUrdu: `صحیح بخاری (حدیث 6016) میں رسول اللہ ﷺ نے تین مرتبہ قسم کھا کر فرمایا: "اللہ کی قسم وہ مومن نہیں، اللہ کی قسم وہ مومن نہیں، اللہ کی قسم وہ مومن نہیں!" صحابہؓ نے عرض کیا: یا رسول اللہ کون؟ فرمایا: "جس کا پڑوسی اس کی شرارتوں اور ایذا رسانی سے محفوظ نہ ہو۔"
دوسری جانب حضور اکرم ﷺ نے حضرت ابوذرؓ کو نصیحت فرمائی: "اے ابوذر! جب تم شوربا پکاؤ تو اس میں پانی تھوڑا زیادہ کر لو اور اپنے پڑوسیوں کا خیال رکھو۔" (صحیح مسلم: 2625)۔ نیز فرمایا کہ وہ شخص کامل مومن نہیں جو خود پیٹ بھر کر سو جائے جبکہ اس کا پڑوسی اس کے پہلو میں بھوکا ہو۔ اس سے واضح ہوتا ہے کہ پڑوسی کے ساتھ بھلائی کے لیے دولت مند ہونا شرط نہیں بلکہ حساس دل اور ایثار کا جذبہ کافی ہے۔`,
        bodyRoman: `Sahih Bukhari (6016) mein Rasool Allah ﷺ ne teen martaba qasam kha kar farmaya ke woh shakhs kamil momin nahi jis ka parosi us ki takleef aur shararat se mehfooz na ho.
Sahih Muslim (2625) mein Aap ﷺ ne Hazrat Abu Dharr (R.A) se farmaya ke jab salan pakao to us mein shorba barha lo aur apne parosion ka khayal rakho. Yeh taleem sikhata hai ke hamdardi ke liye ameer hona zaroori nahi balkay khalis dil kafi hai.`,
        bodyEnglish: `In Sahih al-Bukhari (6016), Prophet Muhammad ﷺ swore thrice: "By Allah, he does not truly believe—whose neighbor is not safe from his harm." This severe warning underscores that outward religiosity cannot compensate for mistreating those living beside us.
Conversely, the Prophet ﷺ advised Abu Dharr (R.A): "When you cook stew, add a little extra water and look after your neighbors" (Sahih Muslim 2625). True generosity does not require wealth; sharing even a humble meal builds unbreakable bonds of trust.`
      },
      {
        heading: 'Modern Urban Neighborhood Etiquette',
        headingUrdu: 'دورِ حاضر کے شہری ماحول میں پڑوسی کے عملی حقوق',
        headingRoman: 'Daur-e-Hazir ke Shehri Mahol mein Parosi ke Amli Huqooq',
        headingEnglish: 'Practical Neighborly Duties in Modern Cities and Apartments',
        bodyUrdu: `آج کل فلیٹوں، سوسائٹیوں اور گنجان شہروں میں لوگ برسوں ایک ہی دیوار کے ساتھ رہتے ہیں مگر ایک دوسرے کا نام تک نہیں جانتے۔ دورِ حاضر میں پڑوسی کے عملی حقوق میں یہ باتیں شامل ہیں:
۱۔ گلی یا گیٹ کے سامنے گاڑی یا موٹر سائیکل اس طرح پارک نہ کرنا جس سے پڑوسی کا راستہ رکے۔
۲۔ رات کے وقت اونچی آواز میں موسیقی، شور شرابے یا مرمت کے کام سے پڑوسی کے آرام اور بیماروں کی نیند میں خلل نہ ڈالنا۔
۳۔ اپنے گھر کا کوڑا کرکٹ، پانی یا دھواں پڑوسی کی طرف نہ پھینکنا اور ان کی نجی زندگی (پرائیویسی) کا مکمل احترام کرنا۔
۴۔ خوشی کے مواقع پر مبارکباد دینا، بیماری میں عیادت کرنا، سفر کے دوران ان کے گھر کی حفاظت کا خیال رکھنا اور ان کے بچوں پر شفقت کرنا۔`,
        bodyRoman: `Aaj kal shehron aur apartments mein parosion ke amli huqooq mein shamil hai: gari aisi jagah park na karna jis se unka rasta ruke, raat ko shor ya tez awaaz se unki neend kharab na karna, kachra ya pani unki taraf na phenkna, unki privacy ka ehtiram karna, aur khushi ghami ya bimari mein unka haal poochna.`,
        bodyEnglish: `In modern apartments and busy urban neighborhoods, prophetic neighborliness translates into concrete everyday habits: never blocking a neighbor's driveway or gate, keeping noise low at night so elders and children can rest, keeping shared hallways and drains clean, respecting household privacy, and checking in during illness, travel, or moments of celebration.`
      }
    ],
    keyTakeaways: [
      'چالیس گھروں تک کے پڑوسی ہمارے اخلاقی اور سماجی دائرے میں شامل ہیں۔',
      'پڑوسی کے مذہب سے قطع نظر اس کی عزت، حفاظت اور خبرگیری ہر مؤمن کا اخلاقی فریضہ ہے۔',
      'راستہ نہ روکنا، شور سے بچنا اور پرائیویسی کا احترام جدید شہری زندگی میں پڑوسی کا بنیادی حق ہے۔',
      'کھانے یا خوشی کے موقع پر معمولی سا تحفہ بھیجنا دلوں میں محبت اور برکت پیدا کرتا ہے۔'
    ],
    keyTakeawaysRoman: [
      '40 gharon tak ke parosi hamare samaji dairey mein shamil hain.',
      'Parosi chahay ghair-Muslim ho, us ki izzat aur hifazat karna lazmi hai.',
      'Rasta na rokna, shor se bachna aur privacy ka khayal rakhna daur-e-hazir ka ahem haq hai.',
      'Khane ya khushi mein parosi ko yaad rakhna mohabbat aur barkat barhata hai.'
    ],
    keyTakeawaysEnglish: [
      'The radius of neighborhood ethics extends generously across one\'s surrounding community.',
      'Honoring and shielding neighbors is mandatory regardless of their faith or background.',
      'Respecting parking space, quiet hours, cleanliness, and privacy are vital modern duties.',
      'Sharing even a modest dish or greeting fosters lasting warmth and trust.'
    ],
    tags: ['Hamsaya', 'Parosi', 'Huqooq-ul-Ibaad', 'Muashrat']
  },
  {
    id: 'art-4',
    slug: 'pyari-sunnatain-aur-adab-e-zindagi-faizan-e-sunnat',
    titleUrdu: 'پیاری سنتیں اور آدابِ زندگی: فیضانِ سنت کی روشنی میں روزمرہ رہنمائی',
    titleRoman: 'Pyari Sunnatain aur Adab-e-Zindagi: Daily Sunnah Etiquette Inspired by Faizan-e-Sunnat',
    titleEnglish: 'Prophetic Manners & Daily Etiquette: Practical Sunnah Guidance for Everyday Life',
    category: 'khasail-e-nabawi',
    author: 'ادارہ اخلاقی باتیں',
    authorUrdu: 'ادارہ اخلاقی باتیں',
    authorEnglish: 'Akhlaqi Baatein Research Team',
    readTime: '8 منٹ',
    readTimeUrdu: '۸ منٹ مطالعہ',
    readTimeEnglish: '8 min read',
    publishedAt: '2026-11-01',
    summaryUrdu: 'سنتِ نبوی ﷺ کے مطابق کھانے پینے، سلام و کلام، سونے جاگنے اور باہمی حسنِ سلوک کے سنہرے آداب جو زندگی میں روحانی سکون اور برکت کا باعث بنتے ہیں۔',
    summaryRoman: 'Sunnat-e-Nabawi ﷺ ke mutabiq khane peene, salam o kalam, sonay jagne aur baahmi husn-e-suluk ke sunehre adab jo zindagi mein barkat laate hain.',
    summaryEnglish: 'A comprehensive guide to daily prophetic Sunnahs—from eating, greeting, sleeping, and speaking to interpersonal courtesy—that illuminate personal character.',
    content: [
      {
        heading: 'Virtue of Sunnah',
        headingUrdu: 'سنتِ نبوی ﷺ کی فضیلت اور روحِ شریعت',
        headingRoman: 'Sunnat-e-Nabawi ﷺ ki Fazeelat aur Rooh',
        headingEnglish: 'The Spiritual Essence and Virtue of the Prophetic Sunnah',
        bodyUrdu: `دینِ اسلام صرف چند عبادات کے مجموعے کا نام نہیں بلکہ یہ پیدائش سے لے کر وفات تک انسانی زندگی کے ہر ہر گوشے پر محیط ایک مکمل ضابطہ حیات ہے۔ اس ضابطے کو عملی شکل میں سمجھنے اور اپنانے کا واحد اور محفوظ ترین راستہ سرورِ کائنات، فخرِ موجودات حضرت محمد مصطفیٰ ﷺ کی سنتِ مبارکہ کی پیروی ہے۔ قرآنی حکم "لَقَدْ كَانَ لَكُمْ فِي رَسُولِ اللَّهِ أُسْوَةٌ حَسَنَةٌ" (بے شک تمہارے لیے رسول اللہ ﷺ کی ذات میں بہترین نمونہ ہے) اس حقیقت کا اعلان ہے کہ شریعت کی اصل روح اخلاقِ نبوی کے سانچے میں ڈھل جانے میں ہے۔
سنت پر عمل پیرا ہونے والا انسان ہر سانس میں ثواب کماتا ہے۔ جب ایک بندہ مؤمن اپنے معمولاتِ زندگی—جیسے کھانا پینا، لباس پہننا، گفتگو کرنا اور سونا جاگنا—کو سنتِ نبوی کے مطابق ڈھال لیتا ہے تو اس کی دنیاوی عادات بھی بندگی اور عبادت میں تبدیل ہو جاتی ہیں۔ یہی وہ فیضانِ سنت ہے جو دلوں کو منور اور معاشرے کو پرامن بناتا ہے۔`,
        bodyRoman: `Deen-e-Islam sirf chand ibadat ke majmooay ka naam nahi balkay yeh paidaish se le kar wafat tak insani zindagi ke har har goshey par muheet aik mukammal zabita-e-hayat hai. Is zabitay ko amli shakal mein apnane ka wahid aur mehfooz tareen rasta Sarwar-e-Kainat Hazrat Muhammad Mustafa ﷺ ki Sunnat-e-Mubarakah ki pairwi hai. Qurani farman "Laqad kana lakum fee rasoolillahi uswatun hasanah" is haqeeqat ka ailaan hai ke shariat ki asal rooh akhlaq-e-Nabawi ke saanchay mein dhal janay mein hai.
Sunnat par amal karne wala insan har saans mein sawab kamata hai. Jab aik momin apne mamoolat-e-zindagi—jaisay khana peena, libas pehanna, guftugu karna aur sona jagna—ko Sunnat ke mutabiq dhall leta hai to us ki aam aadaat bhi ibadat ban jati hain. Yehi woh Faizan-e-Sunnat hai jo dilon ko sukoon aur muashray ko aman bakhshta hai.`,
        bodyEnglish: `Islam is not merely a compendium of ritualistic devotions; it is an all-encompassing code of existence governing every single facet of human life from birth until departure. The purest and safest vehicle for internalizing this comprehensive framework is devout adherence to the Sunnah of Prophet Muhammad ﷺ. The timeless Quranic proclamation, "Indeed, in the Messenger of Allah you have an excellent example," affirms that the very essence of spiritual law resides in molding one's character upon the Prophetic exemplar.
When an adherent aligns their daily habits—such as dining, dressing, conversing, and resting—with the Prophetic tradition, mundane routines are elevated into acts of continuous worship. This perpetual grace transforms human consciousness and weaves tranquility into the societal fabric.`
      },
      {
        heading: 'Etiquette of Dining',
        headingUrdu: 'کھانے پینے کے مسنون آداب اور سائنسی و طبی حکمت',
        headingRoman: 'Khane Peene ke Masnoon Adab aur Hikmat',
        headingEnglish: 'Prophetic Dining Etiquette and Its Wholesome Wisdom',
        bodyUrdu: `کلاسیکی کتب اور احادیثِ طیبہ میں کھانے پینے کے جو آداب سکھائے گئے ہیں وہ حفظانِ صحت اور تہذیب کا شاہکار ہیں۔ رسول اللہ ﷺ کھانے سے قبل دونوں ہاتھ مبارک کلائیوں تک دھوتے، دسترخوان بچھا کر دوزانو یا ایک زانو موڑ کر بیٹھتے، اور بسم اللہ پڑھ کر دائیں ہاتھ سے کھانا شروع فرماتے۔ اپنے سامنے سے کھانا کھانا اور لقمہ چھوٹا رکھنا سنتِ مؤکدہ ہے۔
حضور اکرم ﷺ نے کبھی کھانے میں عیب نہیں نکالا؛ اگر پسند آتا تو تناول فرماتے ورنہ خاموشی سے چھوڑ دیتے۔ کھانے کے بعد انگلیوں کو چاٹنا، برتن کو صاف کرنا اور اللہ کا شکر ادا کرنا (الحمد للہ الذی اطعمنا وسقانا) نہ صرف رزق کی بے پناہ برکت کا سبب ہے بلکہ جدید طبی تحقیقات کے مطابق کھانے کے درمیان یا فوراً بعد بے تحاشا ٹھنڈا پانی پینے کی ممانعت اور بیٹھ کر تین سانس میں پانی پینا معدے کے امراض اور دل کے دورے سے بچاتا ہے۔`,
        bodyRoman: `Ahadees-e-Tayyaba aur classic kutub mein khane peene ke jo adab sikhaye gaye hain woh sehat aur tehzeeb ka shahkar hain. Rasool Allah ﷺ khane se qabal dono haath dhote, dastarkhwan bichha kar baithte, aur Bismillah parh kar daayen (right) haath se khana shuru farmate. Apne aagay se khana aur luqma chhota rakhna sunnat hai.
Huzoor ﷺ ne kabhi khane mein aib nahi nikala; agar pasand aata to tanawul farmate warna khamosh rehte. Khane ke baad bartan saaf karna aur Allah ka shukr ada karna rizq mein barkat laata hai. Paani hamesha baith kar, dekh kar aur teen saans mein peena meday (stomach) aur dil ki beemariyon se hifazat farmata hai.`,
        bodyEnglish: `The dining manners recorded in classical Shamail literature represent the pinnacle of hygiene and refinement. The Messenger of Allah ﷺ routinely washed both hands prior to dining, used a dining mat on the floor, sat in a humble posture, and initiated the meal with the remembrance of God (Bismillah) utilizing his right hand. Consuming what was directly in front of him and chewing small morsels was his consistent discipline.
He never criticized food; if he enjoyed a dish, he partook, and if disinclined, he left it without disparagement. Concluding the meal with heartfelt praise to God sanctifies sustenance. Modern gastroenterology confirms that drinking water while seated, unhurriedly in three pauses, prevents gastrointestinal stress and metabolic imbalance.`
      },
      {
        heading: 'Speech and Smiling',
        headingUrdu: 'کلام، سلام اور مسکراہٹ کے سماجی اثرات',
        headingRoman: 'Salam, Guftugu aur Muskurahat ke Adab',
        headingEnglish: 'Etiquette of Speech, Universal Greeting, and the Grace of a Smile',
        bodyUrdu: `حضور نبی کریم ﷺ کا ارشادِ گرامی ہے: "تم میں سے بہتر وہ ہے جو کھانا کھلائے اور ہر جانے پہچانے اور انجان شخص کو سلام کرے۔" سلام صرف رسمی کلمات کا نام نہیں بلکہ یہ سامنے والے کے لیے سلامتی اور دعائے خیر کا پروانہ ہے۔ پہل کرنا تکبر کا علاج اور عاجزی کی علامت ہے۔
آپ ﷺ جب گفتگو فرماتے تو نہایت ٹھہر ٹھہر کر، شستہ اور جامع الفاظ میں فرماتے تاکہ سننے والا اسے بآسانی حفظ کر سکے۔ ضرورت کے وقت بات کو تین مرتبہ دہراتے اور کبھی کسی کی بات نہیں کاٹتے تھے۔ آپ ﷺ کا روئے انور ہمیشہ مسکراہٹ سے جگمگاتا رہتا تھا۔ ارشاد فرمایا: "اپنے بھائی کے سامنے تمہارا مسکرا دینا بھی تمہارے لیے صدقہ ہے۔" غصے کو پی جانا، بدزبانی اور طعنہ زنی سے زبان کو پاک رکھنا سنت کا وہ بنیادی درس ہے جو گھریلو جھگڑوں اور سماجی انتشار کا مکمل خاتمہ کرتا ہے۔`,
        bodyRoman: `Nabi Kareem ﷺ ka farman hai: "Behtareen insan woh hai jo khana khilaye aur har shakhs ko salam kare chahay usay janta ho ya na janta ho." Salam aapas mein muhabbat barhata hai aur pehal karna takabbur ko khatam karta hai.
Aap ﷺ guftugu nihayat thehar thehar kar farmate taake sunne wala samajh sakay. Zaroorat ke waqt baat ko teen martaba dohratay aur kisi ki baat nahi kaattay thay. Aap ﷺ ka chehra hamesha muskurata rehta tha. Farmaya: "Apne bhai ko dekh kar muskurana bhi sadqa hai." Ghusse par qaboo rakhna aur gaali galoch se parhez karna sunnat ki buniyadi taleem hai.`,
        bodyEnglish: `Prophet Muhammad ﷺ instructed: "The best among you are those who feed others and spread peaceful greetings to both those they recognize and strangers." Greeting with peace dismantles ego and fosters warmth across community lines.
His speech was measured, eloquent, and succinct; he spoke clearly so listeners could effortlessly retain his guidance, repeating vital points thrice when necessary without interrupting others. His countenance was universally remembered as radiant and smiling. He taught, "Smiling in the face of your brother is an act of charity." Subduing anger and abstaining from backbiting and vulgarity remain the bedrock of Prophetic relational ethics.`
      },
      {
        heading: 'Sleep and Spiritual Protection',
        headingUrdu: 'سونے، بیدار ہونے اور شب و روز کی حفاظت کی سنتیں',
        headingRoman: 'Sonay Jagne aur Hifazat ki Sunnatain',
        headingEnglish: 'Traditions of Rest, Waking, and Nocturnal Spiritual Sanctuary',
        bodyUrdu: `شب بیداری اور نیند کے حوالے سے بھی سنتِ نبوی انسانی جسم و روح کے لیے بہترین توازن پیش کرتی ہے۔ عشاء کی نماز کے بعد بلاضرورت فضول گپ شپ اور تاخیر سے سونے کو ناپسند فرمایا گیا ہے۔ باوضو ہو کر بستر کو تین بار جھاڑنا، دائیں کروٹ پر لیٹنا اور دایاں ہاتھ رخسار کے نیچے رکھ کر سونے کی دعائیں پڑھنا اور معوذتین (سورۃ الفلق اور سورۃ الناس) پڑھ کر پورے جسم پر دم کرنا روح و جسم کو شیطانی وسوسوں اور برے خوابوں سے محفوظ رکھتا ہے۔
صبح بیدار ہوتے ہی کلمہ شکر ادا کرنا (الحمد للہ الذی احیانا بعد ما اماتنا والیہ النشور)، مسواک کا استعمال کرنا، اور نمازِ فجر کے لیے مستعدی سے کھڑے ہونا دن کے آغاز کو برکت اور توانائی سے بھر دیتا ہے۔ یہ معمولات انسان کی ذہنی صحت کو مضبوط اور ڈپریشن سے محفوظ رکھتے ہیں۔`,
        bodyRoman: `Neend aur aaram ke baray mein bhi Sunnat-e-Nabawi behtareen tawazun deti hai. Isha ki namaz ke baad bila-wajah jaagne aur fazool guftugu ko napasand farmaya gaya. Ba-wazu ho kar bistar jhaarna, daayen karwat (right side) par letna aur sonay ki duaen parhna roohani hifazat ka sabab hai.
Subah bedar hotay hi Allah ka shukr ada karna, miswak karna aur Namaz-e-Fajr ke liye tayyar hona din mein azeem barkat laata hai. Yeh aadat insan ko susti aur zehni dabao (depression) se bachati hai.`,
        bodyEnglish: `Prophetic wisdom provides a masterclass in circadian rhythm and restorative rest. Lingering late after the night prayer in idle speech was actively discouraged. Preparing for rest with ritual purity, dusting the bed linen, resting upon the right side with the right hand beneath the cheek, and reciting the protective litanies along with the concluding chapters of the Quran wraps the sleeper in spiritual safety.
Awakening with thanksgiving, cleansing the mouth with a miswak, and greeting the dawn with deliberate prayers energizes the soul and maintains sharp cognitive and psychological well-being throughout the day.`
      },
      {
        heading: 'Practical Application',
        headingUrdu: 'خلاصہ و عملی تطبیق: فیضانِ سنت سے کردار سازی',
        headingRoman: 'Khulasa aur Amli Zindagi: Kirdar Sazi',
        headingEnglish: 'Practical Takeaway: Character Transformation Through the Sunnah',
        bodyUrdu: `سنتِ نبوی ﷺ پر عمل کرنا درحقیقت اپنی پوری زندگی کو خالقِ کائنات کی رضا اور محبوبِ خدا ﷺ کے نقشِ قدم پر قربان کر دینے کا نام ہے۔ یہ کوئی عارضی تقریب نہیں بلکہ روزمرہ کے فیصلے، اخلاق کی صفائی اور معاملات کی شفافیت ہے۔ جب ہم اپنے گھروں میں سنت کا ماحول پیدا کریں گے تو ہماری نسلیں حیا، شائستگی، سچائی اور ایثار کی خوگر بنیں گی۔
ہمیں چاہیے کہ روزانہ کم از کم ایک نئی سنت سیکھ کر اس پر استقامت کے ساتھ عمل کرنے کا عزم کریں اور اپنی نیت کو خالص کر کے رضائے الٰہی کی جستجو کریں۔`,
        bodyRoman: `Sunnat par amal karna dar-haqeeqat apni zindagi ko Allah aur Us ke Rasool ﷺ ki marzi ke mutabiq dhalna hai. Jab hum apne gharon mein Sunnat ka mahol banayein ge to hamari aane wali naslein haya, sachai aur izzat se parwan charhein gi.
Hamein chahiye ke rozana aik nayi Sunnat seekhein aur us par ba-qaidgi se amal karein taake hamari dunya aur aakhirat dono sanwar jayein.`,
        bodyEnglish: `Living by the Sunnah is the ultimate conscious devotion of one's existence to the divine will through the exemplary path of Prophet Muhammad ﷺ. It is not an occasional ceremony, but a continuous stream of mindful decisions, transparent dealing, and genuine empathy.
By embedding these prophetic principles within our households, we cultivate generations grounded in modesty, resilience, honesty, and noble service to humanity.`
      }
    ],
    keyTakeaways: [
      'سنتِ نبوی ﷺ پر عمل کرنے سے روزمرہ کے تمام دنیاوی کام بھی عبادت کا درجہ پا لیتے ہیں۔',
      'کھانے پینے، بیٹھنے اور پانی پینے کے مسنون آداب نہ صرف سنت ہیں بلکہ صحت کے لیے شفا ہیں۔',
      'ہر شخص کو خندہ پیشانی سے سلام کرنا اور مسکرا کر ملنا تکبر کا خاتمہ اور محبت کا ذریعہ ہے۔',
      'سونے سے پہلے اور بیدار ہونے کے بعد کی مسنون دعائیں انسان کو ذہنی دباؤ اور بے چینی سے بچاتی ہیں۔'
    ],
    keyTakeawaysRoman: [
      'Sunnat par amal karne se aam mamoolat bhi ibadat ban jatay hain.',
      'Khane peene ke masnoon tareeqay sehat aur lambi umar ke liye behtareen hain.',
      'Muskura kar salam karna aapas ki ranjishon ko mita deta hai.',
      'Bawazu sona aur masnoon duaen parhna sukoon-e-qalb ka zariya hain.'
    ],
    keyTakeawaysEnglish: [
      'Embodying the Sunnah elevates routine worldly activities into meritorious spiritual devotions.',
      'Prophetic dining protocols are scientifically verified safeguards for physical wellness.',
      'Warm smiling and universal peaceful greetings dismantle arrogance and cultivate social unity.',
      'Conscious nocturnal and morning litanies fortify mental tranquility and alleviate distress.'
    ],
    tags: ['Sunnat', 'Faizan-e-Sunnat', 'Khasail-e-Nabawi', 'Adab', 'Akhlaq']
  },
  {
    id: 'art-5',
    slug: 'quran-o-hadith-mein-sabr-o-shukr-ka-falsafa',
    titleUrdu: 'قرآن و حدیث میں صبر اور شکر کا فلسفہ: آزمائش سے فتح تک کا روحانی سفر',
    titleRoman: 'Quran o Hadith mein Sabr o Shukr ka Falsafa: The Twin Wings of Faith',
    titleEnglish: 'The Philosophy of Patience (Sabr) and Gratitude (Shukr) in the Quran and Hadith',
    category: 'ahkam-e-khuda',
    author: 'ادارہ اخلاقی باتیں',
    authorUrdu: 'ادارہ اخلاقی باتیں',
    authorEnglish: 'Akhlaqi Baatein Research Team',
    readTime: '9 منٹ',
    readTimeUrdu: '۹ منٹ مطالعہ',
    readTimeEnglish: '9 min read',
    publishedAt: '2026-11-03',
    summaryUrdu: 'ایمان کے دو نصف—صبر اور شکر۔ مصائب کے وقت ضبطِ نفس اور نعمتوں کے ملنے پر شکر گزاری کی حقیقت، قرآنی آیات اور ارشاداتِ نبوی ﷺ کی تفصیلی روشنی میں۔',
    summaryRoman: 'Iman ke do nisf—Sabr aur Shukr. Masaib ke waqt zabt-e-nafs aur naimaton ke milnay par shukr-guzari ki haqeeqat Quran o Hadith ki roshni mein.',
    summaryEnglish: 'An in-depth theological and ethical examination of Sabr and Shukr as the dual pillars of spiritual resilience and contentment in Islam.',
    content: [
      {
        heading: 'Two Halves of Faith',
        headingUrdu: 'صبر اور شکر: ایمان کے دو مضبوط بازو',
        headingRoman: 'Sabr aur Shukr: Iman ke Do Mazboot Baazu',
        headingEnglish: 'Sabr and Shukr: The Complementary Wings of Faith',
        bodyUrdu: `عظیم مفسرین اور اکابرینِ امت نے فرمایا ہے کہ "ایمان کے دو حصے ہیں: آدھا صبر ہے اور آدھا شکر۔" انسانی زندگی کبھی مصائب و تکالیف کے امتحانات سے گزرتی ہے اور کبھی آسائشوں اور نعمتوں کے فراوانی سے۔ اگر بندہ تنگی اور تکلیف میں ضبط و رضا کا دامن تھام لے تو وہ صبر ہے، اور اگر فراخی اور خوشحالی میں اللہ کے احسانات کا معترف ہو کر اس کی اطاعت میں جھک جائے تو وہ شکر ہے۔
صحیح مسلم کی مشہور حدیث میں رسول اللہ ﷺ نے ارشاد فرمایا: "مؤمن کا معاملہ بھی عجیب ہے! اس کے ہر معاملے میں خیر ہی خیر ہے؛ اگر اسے خوشی اور فراخی ملے تو وہ شکر کرتا ہے جو اس کے لیے خیر ہے، اور اگر اسے تکلیف اور رنج پہنچے تو وہ صبر کرتا ہے، اور یہ بھی اس کے لیے خیر ہے۔ اور یہ فضیلت صرف اور صرف صاحبِ ایمان کو حاصل ہے۔"`,
        bodyRoman: `Ulema aur mufassireen farmate hain ke "Iman ke do hissay hain: aadha sabr aur aadha shukr." Insani zindagi mein kabhi dukh aur aazmaish aati hai aur kabhi khushhali aur naimatein. Agar tangi mein sabr kare to azeem ajar hai, aur agar aasaish mein shukr ada kare to barkat hai.
Hadees-e-Mubarakah mein farmaya gaya: "Momin ka ajeeb maamla hai! Us ke har haal mein bhalai hai. Khushi miley to shukr karta hai to khair hai, aur takleef miley to sabr karta hai to khair hai. Aur yeh sharaf momin ke siwa kisi ko naseeb nahi."`,
        bodyEnglish: `Classical Islamic scholars have noted that faith consists of two equal halves: one half is patience (Sabr) and the other half is gratitude (Shukr). The human journey alternates perpetually between seasons of testing and seasons of abundance. When afflicted by trial, remaining steadfast in God's decree constitutes Sabr; when enriched by ease, recognizing the ultimate Benefactor through obedience constitutes Shukr.
The Prophet ﷺ reflected upon this uniquely blessed condition: "Remarkable is the state of the believer, for there is good in every circumstance. If blessed with joy, he expresses gratitude, which is good for him; and if stricken with hardship, he perseveres with patience, which is also good for him—and this belongs exclusively to the believer."`
      },
      {
        heading: 'Quranic Dimensions of Sabr',
        headingUrdu: 'صبر کا قرآنی مفہوم اور اس کی تین بنیادی اقسام',
        headingRoman: 'Sabr ka Qurani Mafhoom aur 3 Aqsaam',
        headingEnglish: 'The Quranic Paradigm of Sabr and Its Threefold Structure',
        bodyUrdu: `قرآنِ مجید میں صبر کا ذکر نوے سے زائد مرتبہ آیا ہے، اور صابرین کو بے حساب اجر اور خود اللہ کی معیت کی خوشخبری سنائی گئی ہے: "إِنَّ اللَّهَ مَعَ الصَّابِرِينَ" (بے شک اللہ صبر کرنے والوں کے ساتھ ہے)۔ علمائے اخلاق نے صبر کی تین واضح اقسام بیان فرمائی ہیں:
۱۔ الصبر علی الطاعۃ: نیکی، عبادت اور احکامِ خداوندی کی بجا آوری پر نفس کی کاہلی اور سستی کے خلاف جمے رہنا۔
۲۔ الصبر عن المعصیۃ: گناہ کی خواہش، حرام لذت اور برائی کے مواقع کے سامنے نفسِ امارہ کو لگام دینا اور تقویٰ پر قائم رہنا۔
۳۔ الصبر علی المصیبۃ: بیماری، مالی نقصان، عزیزوں کی وفات اور ناگہانی صدمات پر چیخ و پکار اور شکوہ کیے بغیر زبان پر کلمہ استرجاع (إِنَّا لِلَّهِ وَإِنَّا إِلَيْهِ رَاجِعُونَ) لانا اور رضائے الٰہی پر راضی رہنا۔`,
        bodyRoman: `Quran-e-Pak mein sabr ka zikr 90 se zayed dafa aaya hai. Allah farmata hai: "Innal-laha ma'as-sabireen" (Beshak Allah sabr karne walon ke saath hai). Sabr ki teen buniyadi aqsaam hain:
1. Sabr alat-Ta'at: Ibadat aur neki par mustaqil-mizaji se qayam rehna.
2. Sabr anil-Masiyat: Gunah aur haram khwahishat ke samnay nafs ko rokay rakhna.
3. Sabr alal-Museebat: Kisi aazmaish, beemari ya nuqsan par shikwa kiye baghair "Inna lillahi wa inna ilayhi raji'oon" parhna aur Allah ki raza par raazi rehna.`,
        bodyEnglish: `The Holy Quran extols Sabr in over ninety distinct passages, promising an immeasurable recompense and divine intimacy: "Indeed, Allah is with the patient." Muslim ethicists divide Sabr into three fundamental dimensions:
1. Sabr in Devotion (Al-Sabr ala al-Ta'ah): Steadfastly maintaining worship, justice, and moral obligations despite spiritual fatigue or worldly distractions.
2. Sabr against Transgression (Al-Sabr an al-Ma'siyah): Resisting illicit temptations and restraining lower desires when presented with forbidden gains.
3. Sabr during Calamity (Al-Sabr ala al-Musibah): Maintaining dignified composure during illness, bereavement, or financial catastrophe without despair, professing: "Truly to Allah we belong, and truly to Him we return."`
      },
      {
        heading: 'Essence of Gratitude',
        headingUrdu: 'شکر کی حقیقت: نعمتوں کی پاسداری اور کفران سے بچاؤ',
        headingRoman: 'Shukr ki Haqeeqat: Naimat ki Qadardani',
        headingEnglish: 'The Reality of Shukr: Honoring Blessings and Guarding Against Ingratitude',
        bodyUrdu: `اللہ تعالیٰ کا ابدی قانون ہے: "لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ ۖ وَلَئِن كَفَرْتُمْ إِنَّ عَذَابِي لَشَدِيدٌ" (اگر تم شکر ادا کرو گے تو میں تمہیں اور زیادہ دوں گا، اور اگر ناشکری کرو گے تو یقیناً میرا عذاب بہت سخت ہے)۔ شکر صرف زبان سے "شکر ہے" کہہ دینے کا نام نہیں بلکہ اس کے تین ستون ہیں:
پہلا قلب سے اعتراف کہ جو کچھ بھی حاصل ہے وہ محض فضلِ ربی ہے میری ذاتی مہارت یا عقل کا کمال نہیں۔ دوسرا زبان سے اللہ کی حمد و ثناء بیان کرنا۔ اور تیسرا اپنے اعضاء و جوارح اور مال کو انہی کاموں میں استعمال کرنا جن سے اللہ راضی ہو، نہ کہ اس کی دی ہوئی نعمتوں کو گناہ، تکبر اور دوسروں کی حق تلفی میں برباد کرنا۔ نعمت کو اللہ کی نافرمانی میں استعمال کرنا کفرانِ نعمت کی بدترین شکل ہے۔`,
        bodyRoman: `Allah Ta'ala ka farman hai: "La'in shakartum la-azeedannakum" (Agar tum shukr ada karo ge to mein zaroor mazeed naimaton se nawazoon ga). Shukr ke teen rukan hain:
Pehla dil se tasleem karna ke har naimat sirf Rab ki ata hai. Doosra zuban se Hamd o Sana bayan karna. Teesri ahem baat yeh ke us naimat ko gunah ya ghuroor mein istemal na karna balkay neki aur khidmat-e-khalq mein lagana.`,
        bodyEnglish: `The Almighty establishes an immutable spiritual theorem: "If you are grateful, I will surely increase you; but if you are ungrateful, indeed, My punishment is severe." Authentic gratitude rests upon three pillars:
First, internal realization in the heart that every breath, intellect, and provision is an unearned bounty from God. Second, verbal praise and thanksgiving upon the tongue. Third, channeling blessed endowments—health, wealth, and status—exclusively into righteous avenues rather than pride, oppression, or vain pursuits.`
      },
      {
        heading: 'Contemporary Healing',
        headingUrdu: 'جدید دور کے اضطراب اور ذہنی دباؤ کا روحانی علاج',
        headingRoman: 'Jadeed Daur ke Iztiraab aur Depression ka Roohani Ilaj',
        headingEnglish: 'The Modern Epidemic of Anxiety and Its Spiritual Remedy',
        bodyUrdu: `آج کا انسان مادی آسائشوں کے انبار میں رہتے ہوئے بھی بے چینی، اضطراب اور ڈپریشن کا شکار ہے۔ اس کا سب سے بڑا سبب شکر کا فقدان اور صبر کی کمی ہے۔ سوشل میڈیا کے جھوٹے دکھاوے اور مسلسل تقابل بازی نے انسان کو اپنی موجودہ نعمتوں سے اندھا کر کے ناموجود چیزوں کی حسرت میں مبتلا کر دیا ہے۔
جب انسان قرآنی اصولِ قناعت کو اپناتا ہے اور دنیاوی معاملات میں اپنے سے کمتر کو دیکھتا ہے، تو اس کا دل شکر کے جذبے سے لبریز ہو جاتا ہے۔ اور جب وہ یہ یقین کر لیتا ہے کہ کائنات کا ہر پتہ اللہ کے علم اور حکمت سے ہلتا ہے، تو بڑی سے بڑی مصیبت بھی اس کے اعصاب کو متزلزل نہیں کر سکتی۔ صبر و شکر کا یہ امتزاج انسان کو ذہنی سکون، باطنی وقار اور سچی خوشی عطا کرتا ہے۔`,
        bodyRoman: `Aaj ke daur mein maadi ashiya ke bawajood log depression aur zehni dabao ka shikar hain. Is ki wajah be-sabri aur na-shukri hai. Doosron ki dolat dekh kar hasad karna dil ka sukoon cheen leta hai.
Jab insan qanaat ikhtiyar karta hai aur aazmaish mein Allah par tawakkul karta hai to usay haqeeqi itminan naseeb hota hai. Sabr o shukr insan ko har haal mein pur-sukoon aur ba-waqar banata hai.`,
        bodyEnglish: `Despite unprecedented material prosperity, contemporary society suffers epidemic levels of anxiety, restlessness, and despair. At its root lies a profound deficit of Sabr and Shukr. The illusion of perfection projected on digital screens breeds perpetual envy, blinding individuals to the ocean of blessings encompassing them.
Cultivating Islamic contentment (Qana'ah) and gazing upon those who have less in material terms awakens boundless gratitude. Embracing the divine reality that all events unfold within omniscient wisdom provides unparalleled psychological grounding, rendering the soul serene, resilient, and anchored.`
      }
    ],
    keyTakeaways: [
      'صبر اور شکر ایمان کے دو بنیادی ستون ہیں جو انسان کے ہر حال کو خیر میں بدل دیتے ہیں۔',
      'قرآن کے مطابق شکر گزاری نعمتوں میں اضافے کا ذریعہ اور ناشکری زوال کا سبب بنتی ہے۔',
      'صبر صرف مصیبت پر نہیں بلکہ عبادت پر جمے رہنے اور گناہ سے رکنے کا نام بھی ہے۔',
      'دنیاوی معاملات میں اپنے سے کمزور کو دیکھنا دل میں شکر اور قناعت پیدا کرتا ہے۔'
    ],
    keyTakeawaysRoman: [
      'Sabr aur shukr momin ki zindagi ke har pehlu ko ba-barkat banate hain.',
      'Shukr karne se rizq aur naimat mein be-panah barkat aati hai.',
      'Gunah se bachna aur neki par jamay rehna bhi azeem sabr hai.',
      'Qanaat ikhtiyar karna zehni dabao aur depression ka behtareen ilaj hai.'
    ],
    keyTakeawaysEnglish: [
      'Patience and gratitude constitute the dual keystones that transmute every trial into grace.',
      'Divine promise assures that genuine gratitude multiplies prosperity while ungratefulness invites loss.',
      'Sabr encompasses not merely bearing sorrow, but rigorous perseverance in goodness and moral restraint.',
      'Gazing upon those with fewer worldly comforts inspires abiding contentment and mental peace.'
    ],
    tags: ['Quran', 'Hadith', 'Sabr', 'Shukr', 'Roohaniat', 'Ahkam-e-Khuda']
  },
  {
    id: 'art-6',
    slug: 'naat-sharif-ki-sharai-o-adabi-ehmiyat-aur-adab',
    titleUrdu: 'نعت شریف کی شرعی و ادبی حیثیت: بارگاہِ رسالت مآب ﷺ میں نذرانۂ محبت کے آداب',
    titleRoman: 'Naat Sharif ki Sharai o Adabi Ehmiyat aur Adab: Sacred Devotional Poetry',
    titleEnglish: 'The Spiritual and Literary Significance of Naat Sharif: Etiquette of Devotional Praise',
    category: 'naat-sharif',
    author: 'ادارہ اخلاقی باتیں',
    authorUrdu: 'ادارہ اخلاقی باتیں',
    authorEnglish: 'Akhlaqi Baatein Research Team',
    readTime: '8 منٹ',
    readTimeUrdu: '۸ منٹ مطالعہ',
    readTimeEnglish: '8 min read',
    publishedAt: '2026-11-05',
    summaryUrdu: 'حضرت حسان بن ثابت رضی اللہ عنہ کی سنت سے لے کر امام احمد رضا خان کے کلام تک—نعت گوئی کی تاریخ، شرعی حدود، اور حبِ رسول ﷺ کا پاکیزہ اظہار۔',
    summaryRoman: 'Hazrat Hassan bin Sabit (R.A) ki sunnat se le kar kalam-e-Raza tak—Naat Goi ki tareekh, sharai hudood aur adab-e-ishq-e-Rasool ﷺ.',
    summaryEnglish: 'From the pulpit of Hassan ibn Thabit (R.A) to classical Urdu masterworks: the history, jurisprudence, and literary beauty of prophetic eulogy.',
    content: [
      {
        heading: 'Historical Foundations',
        headingUrdu: 'نعت شریف کا تاریخی پس منظر اور صحابہ کرامؓ کی مدح سرائی',
        headingRoman: 'Naat Sharif ka Tareekhi Pas-e-Manzar aur Sahaba ki Madah-Sarai',
        headingEnglish: 'Historical Foundations of Prophetic Eulogy in the Companions Era',
        bodyUrdu: `نعت شریف بارگاہِ رسالت مآب ﷺ میں عقیدت، محبت اور تعریف و توصیف پر مبنی منظوم کلام کو کہا جاتا ہے۔ نعت کی تاریخ خود سیرتِ طیبہ جتنی ہی قدیم ہے۔ جب حضور اکرم ﷺ ہجرت فرما کر مدینہ منورہ تشریف لائے تو بنو نجار کی معصوم بچیوں اور اہل مدینہ نے "طَلَعَ الْبَدْرُ عَلَيْنَا مِنْ ثَنِيَّاتِ الْوَدَاعِ" کے پرشوق اشعار سے آپ کا استقبال کیا۔
مسجد نبوی شریف میں شاعرِ رسول سیدنا حسان بن ثابت رضی اللہ عنہ کے لیے خاص منبر رکھا جاتا تھا جس پر کھڑے ہو کر وہ کفار کے طعنوں کا جواب دیتے اور حضور ﷺ کی شان میں اشعار پڑھتے۔ رسول اللہ ﷺ نے ان کے لیے دعا فرمائی: "اے اللہ! روح القدس (حضرت جبرائیل علیہ السلام) کے ذریعے حسان کی مدد فرما!" صحابہ کرام میں حضرت کعب بن زہیرؓ نے جب اپنا مشہور قصیدہ "بانت سعاد" سنایا تو حضور ﷺ نے خوش ہو کر اپنی مبارک چادر (بردہ شریف) ان پر ڈال دی۔ یہ واقعات ثابت کرتے ہیں کہ نعت خوانی صحابہ کی مستند سنت ہے۔`,
        bodyRoman: `Naat Sharif Huzoor ﷺ ki bargah mein manzoom aqeedat o muhabbat ka naam hai. Jab Aap ﷺ Madinah tashreef laye to "Tala'al Badru Alayna" ke sunehre ashaar se istiqbaal kiya gaya.
Masjid-e-Nabawi mein Hazrat Hassan bin Sabit (R.A) ke liye makhsoos mimbar rakha jata tha jahan woh Naat parhte thay. Huzoor ﷺ ne un ke liye dua farmayi: "Aye Allah! Rooh-ul-Qudus (Jibreel A.S) ke zariye Hassan ki madad farma." Hazrat Ka'b bin Zuhair (R.A) ne jab Naat parhi to Aap ﷺ ne apni mubarak chadar unhein inaam mein ata farmayi.`,
        bodyEnglish: `Naat Sharif denotes sacred poetry composed in direct adoration, veneration, and praise of the Holy Prophet Muhammad ﷺ. Its historical genesis is intertwined with the Prophetic mission itself. Upon the historic migration to Madinah, the residents and maidens welcomed him with the immortal verses of "Tala'al-Badru 'Alayna" (The full moon has risen above us from the valleys of Wada').
Within the Prophet's Mosque in Madinah, a dedicated pulpit was erected for Hassan ibn Thabit (R.A), who defended the prophetic honor and sang eulogies. The Prophet ﷺ supplicated for him: "O Allah, support Hassan with the Holy Spirit (Gabriel)!" When Ka'b ibn Zuhayr (R.A) recited his famed ode, the Prophet ﷺ draped his own blessed cloak (Burdah) around him in appreciation, establishing devotional poetry as an honored prophetic tradition.`
      },
      {
        heading: 'Theological Etiquette',
        headingUrdu: 'نعت گوئی اور نعت خوانی کے شرعی و اخلاقی تقاضے',
        headingRoman: 'Naat Goi aur Naat Khwani ke Sharai Taqazay',
        headingEnglish: 'Theological Boundaries and Reverence in Composing and Reciting',
        bodyUrdu: `نعت نگاری پل صراط پر چلنے کے مترادف ہے جہاں ایک طرف شرک اور دوسری طرف تنقیص کا خطرہ موجود ہوتا ہے۔ اس لیے نعت میں دو انتہائی حساس باتوں کا خیال رکھنا شرعاً فرض ہے:
اول یہ کہ حضور اکرم ﷺ کو مقامِ الوہیت اور صفاتِ الٰہی میں شریک نہ سمجھا جائے، کیونکہ خالق اور مخلوق کے درمیان بعد المشرقین کا فرق ہے۔ آپ ﷺ عبدہ و رسولہ ہیں یعنی اللہ کے سب سے کامل بندے اور سب سے افضل رسول ہیں۔
دوم یہ کہ شانِ اقدس میں کسی ایسے کلمے، تخیل یا عامیانہ تشبیہ کا استعمال قطعی حرام ہے جس سے گستاخی، بے ادبی یا کمتر ہونے کا ہلکا سا شائبہ بھی پیدا ہو۔ نعت پڑھتے ہوئے ظاہر و باطن کا باوضو ہونا، باحیا لباس، باوقار لحن، اور تجارتی دکھاوے سے پرہیز کرنا لازمی ہے تا کہ محفل کا ادب و تقدس بحال رہے۔`,
        bodyRoman: `Naat kehna aur parhna nihayat nazuk aur ba-adab maamla hai. Is mein do baton ka khayal rakhna farz hai:
Pehla yeh ke Huzoor ﷺ ko khuda ya Allah ka shareek na thehraya jaye; Aap ﷺ Allah ke afzal tareen banday aur Rasool hain.
Doosra yeh ke shaane-e-risalat mein kisi qisam ki bay-adabi ya ghair-shaishta alfaaz se parhez kiya jaye. Naat hamesha ba-adab, ba-wazu aur khuloos-e-niyyat ke sath parhni chahiye, na ke numayish ya show-baazi ke liye.`,
        bodyEnglish: `Composing sacred eulogy requires consummate theological vigilance; it demands walking a fine tightrope between excessive deification and disrespectful familiarity. Islamic jurisprudence outlines two immutable boundaries:
First, absolute monotheism must remain unblemished. The Prophet ﷺ must never be attributed divine status; he is the supreme creation, the servant and Messenger of Allah (Abduhu wa Rasooluh).
Second, poetry must strictly shun crude, colloquial, or romantic metaphors unsuitable for the majesty of Prophethood. Recitation necessitates pristine etiquette: inward and outward purity, modest attire, reverent intonation, and complete liberation from commercial ostentation.`
      },
      {
        heading: 'Literary Heritage',
        headingUrdu: 'اردو ادب میں نعت کی کلاسیکی روایات اور شاہکار کلام',
        headingRoman: 'Urdu Adab mein Naat ki Classic Riwayat',
        headingEnglish: 'Classical Traditions and Masterpieces of Naat in Urdu Literature',
        bodyUrdu: `اردو زبان نعت گوئی کے میدان میں تمام اسلامی زبانوں میں ممتاز حیثیت رکھتی ہے۔ امیر خسرو، مرزا غالب، الطاف حسین حالی، مولانا ظفر علی خان، علامہ محمد اقبال، اور امام احمد رضا خان بریلوی رحمۃ اللہ علیہم نے اردو شاعری کو نعت کے ایسے لافانی شاہکار عطا کیے ہیں جن کی مثال نہیں ملتی۔
امام احمد رضا خان کا کلام "مصطفیٰ جانِ رحمت پہ لاکھوں سلام" اور "سب سے اولیٰ و اعلیٰ ہمارا نبی" علمی گہرائی، قرآنی اشارات اور والہانہ عشقِ رسول کا ایسا سنگم ہیں جو برصغیر پاک و ہند کے ہر گوشے میں گونجتا ہے۔ علامہ اقبال نے نعت کو خودی، بیداریِ امت اور اخلاقی نشاۃ ثانیہ کا سرچشمہ بنا کر پیش کیا۔ یہ کلام نہ صرف روح کی پیاس بجھاتا ہے بلکہ امت کو اپنے اسلاف کی عظمت کی طرف لوٹنے کا پیغام دیتا ہے۔`,
        bodyRoman: `Urdu zuban mein Naat Goi ka sarmaya be-misaal hai. Ameer Khusro, Allama Iqbal, Maulana Zafar Ali Khan aur Imam Ahmad Raza Khan Barelvi ne aisi shahkar naatein likhein jo sadiyon tak dilon ko garmati rahein gi.
Imam Ahmad Raza Khan ka "Mustafa Jane Rahmat pe Lakhon Salam" aur Allama Iqbal ke ashaar ishq-e-Rasool ﷺ ka shahkar hain. Yeh kalam na sirf roohani sukoon deta hai balkay musalmanon mein ghairat aur kirdar ki pukhtagi paida karta hai.`,
        bodyEnglish: `Urdu literature possesses an unparalleled heritage in prophetic eulogy. Luminaries such as Amir Khusro, Allama Muhammad Iqbal, Maulana Zafar Ali Khan, and Imam Ahmad Raza Khan endowed the language with enduring masterpieces of devotion.
Imam Ahmad Raza's magnum opus, "Mustafa Jane Rahmat Pe Lakhon Salam" (Millions of peace upon Mustafa, the embodiment of mercy), weaves deep theological nuance, Quranic allusions, and intense love. Allama Iqbal framed prophetic love as the wellspring of spiritual rebirth and communal dignity. These classics continue to inspire millions across the globe.`
      },
      {
        heading: 'Moral Transformation',
        headingUrdu: 'عشقِ رسول ﷺ کی شمع اور اخلاقی و عملی انقلاب',
        headingRoman: 'Ishq-e-Rasool ﷺ aur Kirdar ki Tabdeeli',
        headingEnglish: 'Devotion as a Catalyst for Ethical and Moral Transformation',
        bodyUrdu: `نعت شریف سننے اور پڑھنے کا اصل مقصد محض الفاظ کی خوبصورتی یا ترنم سے لطف اندوز ہونا نہیں بلکہ دل میں عشقِ رسول ﷺ کی وہ شمع روشن کرنا ہے جو انسان کی عملی زندگی کو بدل کر رکھ دے۔ سچا عاشقِ رسول وہ ہے جس کے بولنے میں سچائی، معاملات میں دیانت، اخلاق میں نرمی اور زندگی میں سنتِ نبوی کا نور جھلکتا ہو۔
جب کوئی مؤمن نعت کے اشعار پڑھتا یا سنتا ہے تو اس کے دل میں یہ جذبہ بیدار ہونا چاہیے کہ وہ اپنے کردار کو حضور ﷺ کے اسوۂ حسنہ کے سانچے میں ڈھالے۔ سیرت اور نعت کا یہ باہمی رشتہ ہی دراصل نعت خوانی کا حقیقی ثمر اور اخروی نجات کا ذریعہ ہے۔`,
        bodyRoman: `Naat parhne aur sunne ka asal maqsad sirf tarannum sunna nahi balkay apne kirdar ko badalna hai. Sacha aashiq-e-Rasool woh hai jo Huzoor ﷺ ki Sunnat par chale, sach bole, amanat-dar ho aur dilon ko jorna seekhay.
Jab dil mein ishq-e-Rasool ﷺ ki shama jalti hai to insan ki buri aadaat door ho jati hain aur akhlaq roshan ho jata hai. Yehi Naat Sharif ka asal paigham hai.`,
        bodyEnglish: `The ultimate objective of listening to and reciting Naat Sharif transcends melodious rhythm or literary appreciation; it aims to kindle genuine love for the Prophet ﷺ that catalyzes radical ethical transformation. A sincere devotee reflects prophetic integrity in commerce, gentleness in speech, and steadfast commitment to justice.
When sacred lyrics touch the heart, they inspire the believer to align their daily life with the sublime Prophetic model. This organic harmony between poetic devotion and righteous action represents the true fruition of Naat and the path to spiritual elevation.`
      }
    ],
    keyTakeaways: [
      'نعت شریف بارگاہِ رسالت مآب ﷺ میں عقیدت کا ایسا پاکیزہ اظہار ہے جس کی بنیاد سنتِ صحابہؓ پر قائم ہے۔',
      'نعت نگاری میں شرعی حدود کی پابندی، عقیدہ توحید کی حفاظت اور ادب و تعظیم اولین شرط ہے۔',
      'اردو ادب میں نعت کے کلاسیکی شاہکار محبتِ رسول ﷺ اور فکری بیداری کا گراں قدر سرمایہ ہیں۔',
      'نعت خوانی کا حقیقی مقصد کردار کی تطہیر اور عملی زندگی کو سنت کے مطابق سنوارنا ہے۔'
    ],
    keyTakeawaysRoman: [
      'Naat Sharif Sahaba Karam (R.A) ki mustanad sunnat hai.',
      'Shirk aur bay-adabi se bachna Naat Goi ki sakht sharai shart hai.',
      'Kalam-e-Raza aur Iqbal urdu naat ke roshan sitaray hain.',
      'Haqeeqi mohabbat-e-Rasool ﷺ se kirdar aur aamaal sanwarte hain.'
    ],
    keyTakeawaysEnglish: [
      'Naat Sharif is a sanctified medium of prophetic praise firmly rooted in the practice of the noble Companions.',
      'Theological purity, adherence to divine oneness, and deep reverence are foundational to authentic eulogy.',
      'Urdu classical eulogies represent an unparalleled treasure of spiritual awakening and devotion.',
      'The authentic fruit of prophetic praise is ethical refinement and wholehearted alignment with the Sunnah.'
    ],
    tags: ['Naat-Sharif', 'Ishq-e-Rasool', 'Hassan-bin-Sabit', 'Adab', 'Kalam']
  },
  {
    "id": "art-7",
    "slug": "azwaj-e-mutahharat-ummahat-ul-momineen-ke-naam-aur-zikr",
    "titleUrdu": "امہات المومنین (ازواجِ مطہرات رضی اللہ عنہن): تعداد، اسمائے گرامی، قرآنی آیات اور احادیث میں مقام",
    "titleRoman": "Ummahat-ul-Momineen (Azwaj-e-Mutahharat): Tadad, Asma-e-Girami aur Quran o Hadith mein Zikr",
    "titleEnglish": "The Mothers of the Believers (Azwaj-e-Mutahharat): Names, Status in Quran & Hadith, and Profiles",
    "category": "khasail-e-nabawi",
    "author": "ادارہ اخلاقی باتیں",
    "authorUrdu": "ادارہ اخلاقی باتیں",
    "authorEnglish": "Akhlaqi Baatein Editorial Board",
    "readTime": "12 منٹ",
    "readTimeUrdu": "۱۲ منٹ مطالعہ",
    "readTimeEnglish": "12 min read",
    "publishedAt": "2026-11-16",
    "summaryUrdu": "حضور نبی کریم ﷺ کی پاکیزہ ازواجِ مطہرات (امہات المومنین رضی اللہ عنہن) کی متفقہ تعداد، اسمائے گرامی، قرآنی احکامات، احادیث کی روشنی میں فضائل اور حکمتِ تعددِ ازواج کا جامع علمی و تاریخی جائزہ۔",
    "summaryRoman": "Huzoor Nabi Kareem ﷺ ki pakeeza Azwaj-e-Mutahharat (Ummahat-ul-Momineen R.A) ki muttafiqa tadad, asma-e-girami, Qurani ayaat, ahadith ki roshni mein fazail aur hikmat-e-taaddud-e-azwaj ka jamia jaiza.",
    "summaryEnglish": "A comprehensive scholarly guide to the Mothers of the Believers (Azwaj-e-Mutahharat, R.A): their consensus number (11), noble names, Quranic honors, biographical milestones, and the divine wisdom behind multiple marriages.",
    "content": [
      {
        "heading": "Introduction and Quranic Title",
        "headingUrdu": "مقدمہ: امہات المومنین کا قرآنی لقب اور ان کا ارفع مقام",
        "headingRoman": "Muqaddama: Ummahat-ul-Momineen ka Qurani Laqab aur Aala Maqam",
        "headingEnglish": "Introduction: The Quranic Title of the Mothers of the Believers",
        "bodyUrdu": "قرآنِ حکیم نے خاتم النبیین حضرت محمد مصطفیٰ ﷺ کی ازواجِ مطہرات کو تمام اہلِ ایمان کے لیے روحانی مائیں قرار دیا ہے۔ سورۃ الاحزاب کی آیت ۶ میں ارشادِ باری تعالیٰ ہے:\n\"النَّبِيُّ أَوْلَىٰ بِالْمُؤْمِنِينَ مِنْ أَنفُسِهِمْ ۖ وَأَزْوَاجُهُ أُمَّهَاتُهُمْ\"\n(نبی مومنوں کی جانوں پر ان سے بھی زیادہ حق رکھتے ہیں اور آپ ﷺ کی ازواجِ مطہرات ان کی مائیں ہیں)۔\n\nیہ وہ لاثانی اور ابدی شرف ہے جو کائنات کی کسی دوسری خواتین کو حاصل نہیں ہوا۔ شریعتِ اسلامی میں اس قرآنی اعزاز کے دو بنیادی پہلو ہیں:\nاول یہ کہ احترام، تعظیم، محبت اور پاکیزگی کے لحاظ سے ازواجِ مطہرات قیامت تک آنے والے ہر مسلمان مرد اور عورت کی مائیں ہیں۔\nدوم یہ کہ حضور اکرم ﷺ کے وصالِ مبارک کے بعد ان سے کسی کا بھی نکاح کرنا قطعی اور ابدی طور پر حرام قرار دیا گیا، تاکہ ان کی تقدیس اور مقامِ عصمت ہمیشہ قائم و دائم رہے۔ وہ نہ صرف خانوادۂ نبوت کا مقدس حصہ ہیں بلکہ امتِ مسلمہ کے لیے اخلاق، طہارت، حیا اور گھریلو زندگی کی کامل ترین رہبر بھی ہیں۔",
        "bodyRoman": "Quran-e-Hakeem ne Khatam-un-Nabiyyeen Hazrat Muhammad Mustafa ﷺ ki Azwaj-e-Mutahharat ko tamam ahl-e-iman ke liye roohani maaein qarar diya hai. Surah Al-Ahzab (33:6) mein irshad-e-bari tala hai:\n\"An-Nabiyyu awla bil-mu'mineena min anfusihim wa azwajuhu ummahatuhum\"\n(Nabi mominon ki janon par un se bhi zyada haq rakhte hain aur Aap ﷺ ki azwaj un ki maaein hain).\n\nYeh woh lasani sharaf hai jo kainat ki kisi doosri aurat ko naseeb nahi hua. Shariat-e-Islami mein is Qurani ezaaz ke do ahem pehlo hain:\nPehla yeh ke ehtiram, taazeem, ulfat aur pakeezgi ke lehaz se Azwaj-e-Mutahharat qayamat tak aane wale har musalman mard o aurat ki maaein hain.\nDoosra yeh ke Huzoor Akram ﷺ ke wisal-e-mubarak ke baad un se nikah hamesha ke liye haram qarar diya gaya taake un ka maqam-e-taharat hamesha mehfooz rahe. Woh khandan-e-nabuwwat ka taqaddus aur ahl-e-iman ke liye khush-gawar gharelu zindagi ka amli namoona hain.",
        "bodyEnglish": "The Holy Quran confers the eternal and sublime title of 'Ummahat-ul-Momineen' (Mothers of the Believers) exclusively upon the purified wives of the Final Prophet Muhammad ﷺ. In Surah Al-Ahzab (33:6), the Almighty explicitly proclaims:\n\"The Prophet is closer to the believers than their own selves, and his wives are their mothers.\"\n\nThis divine conferment establishes two profound legal and spiritual realities in Islamic theology:\nFirst, in terms of supreme veneration, filial love, moral authority, and spiritual sanctity, they are the eternal mothers of every Muslim man and woman until the end of time.\nSecond, Islamic jurisprudence forever prohibited any subsequent marriage to them after the passing of the Messenger of Allah ﷺ (Surah Al-Ahzab 33:53), preserving their sanctified bond and elevated station. They stand as the definitive exemplars of female scholarship, modesty, spiritual devotion, and familial excellence."
      },
      {
        "heading": "Quranic Injunctions and Authentic Hadiths",
        "headingUrdu": "قرآنِ کریم اور احادیثِ صحیحہ میں ازواجِ مطہرات کا تذکرہ اور فضائل",
        "headingRoman": "Quran o Hadith mein Azwaj-e-Mutahharat ka Zikr aur Fazail",
        "headingEnglish": "Quranic Injunctions and Prophetic Virtues of the Noble Wives",
        "bodyUrdu": "قرآنِ مجید کی متعدد سورتوں میں ازواجِ مطہرات کا خصوصی تذکرہ نازل ہوا۔ \nسورۃ الاحزاب (آیات ۲۸ تا ۳۴) میں اللہ تعالیٰ نے انہیں دنیاوی زیب و زینت کے مقابلے میں اللہ اور اس کے رسول ﷺ کی رضا کو ترجیح دینے کا حکم دیا اور فرمایا:\n\"يَا نِسَاءَ النَّبِيِّ لَسْتُنَّ كَأَحَدٍ مِّنَ النِّسَاءِ إِنِ اتَّقَيْتُنَّ\"\n(اے نبی کی بیویو! تم عام عورتوں کی طرح نہیں ہو اگر تم پرہیزگاری اختیار کرو)۔\nاسی مقام پر آیتِ تطہیر نازل ہوئی جس میں اللہ تعالیٰ نے اہلِ بیتِ نبوت سے ہر قسم کی ناپاکی کو دور رکھنے اور انہیں کامل طہارت عطا فرمانے کا اعلان فرمایا:\n\"إِنَّمَا يُرِيدُ اللَّهُ لِيُذْهِبَ عَنكُمُ الرِّجْسَ أَهْلَ الْبَيْتِ وَيُطَهِّرَكُمْ تَطْهِيرًا\"۔\n\nنیز سورۃ النور (آیات ۱۱ تا ۲۶) میں ام المومنین حضرت عائشہ صدیقہ رضی اللہ عنہا کی پاکدامنی و عفت کی گواہی کے لیے دس سے زائد قرآنی آیات نازل فرمائیں، اور سورۃ التحریم میں ازواجِ مطہرات کے فضل اور خانگی آداب کو واضح کیا گیا۔\n\nاحادیثِ صحیحہ میں حضور اکرم ﷺ نے فرمایا:\n\"خَيْرُكُمْ خَيْرُكُمْ لِأَهْلِهِ وَأَنَا خَيْرُكُمْ لِأَهْلِي\"\n(تم میں سب سے بہترین شخص وہ ہے جو اپنے اہل و عیال کے حق میں سب سے بہتر ہو، اور میں اپنے اہل و عیال کے حق میں تم سب سے زیادہ بہتر ہوں)۔\nحضور ﷺ اپنی ازواج کے ساتھ انتہائی شفقت، لطف و کرم، اور برابری و عدل کا معاملہ فرماتے تھے، جس نے ازواجِ مطہرات کے ذریعے ہزاروں دینی، فقہی اور گھریلو احکامات کو امت تک محفوظ منتقل کرنے کی بنیاد فراہم کی۔",
        "bodyRoman": "Quran-e-Majeed ki mutaaddid suraton mein Azwaj-e-Mutahharat ka zikr-e-khas farmaya gaya hai.\nSurah Al-Ahzab (33:28-34) mein Allah Tala ne unhein aam auraton se munfarid aur aala maqaam dete hue farmaya ke tum aam auraton jaisi nahi ho agar taqwa ikhtiyar karo. Wahin Ayat-e-Tatheer nazil hui jahan Allah ne Ahl-e-Bait se har napaki ko door rakhne aur unhein mukammal pakeezgi ata farmane ka elan farmaya.\n\nSurah An-Nur (24:11-26) mein Umm-ul-Momineen Hazrat Aisha Siddiqa (R.A) ki pakeezgi aur pak-damani ki tasdeeq mein 10 se zayed Qurani ayaat nazil huin jo qayamat tak tilawat ki jati rahein gi.\n\nHadith-e-Mubaraka (Tirmidhi) mein Rasool Allah ﷺ ne farmaya:\n\"Khayrukum khayrukum li-ahlihi wa ana khayrukum li-ahli\"\n(Tum mein behtareen shakhs woh hai jo apne ahl-o-ayal ke haq mein behtar ho, aur mein apne ghar walon ke haq mein tum sab se zyada behtar hoon).\nHuzoor ﷺ ka yeh uswah-e-hasana azwaj-e-mutahharat ke sath husn-e-sulook, masawat aur shafqat ka aala tareen meyar qayam karta hai.",
        "bodyEnglish": "Numerous Quranic passages explicitly address the distinct standing and household of the Prophet's wives.\nIn Surah Al-Ahzab (33:32), Allah Almighty distinguishes them:\n\"O wives of the Prophet! You are not like any other women: if you fear Allah, do not be soft in speech lest he in whose heart is disease should covet, but speak with honorable words.\"\nImmediately following, the renowned 'Verse of Purification' (Ayat at-Tatheer, 33:33) asserts divine preservation:\n\"Allah only intends to remove all impurity from you, O members of the household, and to purify you completely.\"\n\nFurthermore, in Surah An-Nur (24:11-26), the Almighty revealed ten resounding verses completely exonerating Mother of the Believers Aisha (R.A) from slander, establishing an eternal precedent of chastity and legal protection for believers.\n\nIn the authentic Sunan (Jami' at-Tirmidhi), the Messenger of Allah ﷺ declared:\n\"The best of you is the one who is best to his family, and I am the best among you to my family.\"\nHis equitable, loving, and deeply respectful demeanor towards his wives established the cornerstone of Islamic domestic ethics."
      },
      {
        "heading": "Scholarly Consensus on the Eleven Wives",
        "headingUrdu": "ازواجِ مطہرات کی متفقہ تعداد (۱۱ مبارک ہستیاں)",
        "headingRoman": "Azwaj-e-Mutahharat ki Muttafiqa Tadad (11 Mubarak Hastiyan)",
        "headingEnglish": "The Scholarly Consensus on the Eleven Noble Wives",
        "bodyUrdu": "جمہور ائمہ، محدثین اور سیرت نگاروں (جیسے امام ابن ہشام، حافظ ابن کثیر، امام ذہبی اور علامہ شبلی نعمانی) کا اس بات پر مکمل اتفاق ہے کہ حضور اکرم ﷺ کے عقدِ مبارک میں آنے والی ازواجِ مطہرات کی متفقہ تعداد گیارہ (۱۱) ہے۔\n\nان گیارہ ہستیوں کی تاریخی ترتیب اور تفصیل درج ذیل ہے:\n۱. دو ازواجِ مطہرات کا وصال حضور نبی کریم ﷺ کی حیاتِ طیبہ میں ہوا:\n- ام المومنین حضرت خدیجۃ الکبریٰ رضی اللہ عنہا (اعلانِ نبوت کے دسویں سال مکہ مکرمہ میں وصال ہوا)۔\n- ام المومنین حضرت زینب بنت خزیمہ رضی اللہ عنہا (مدینہ منورہ میں نکاح کے محض چند ماہ بعد وصال ہوا)۔\n\n۲. نو ازواجِ مطہرات حضور اکرم ﷺ کے وصالِ مبارک کے وقت حیات تھیں:\nحضرت سودہ بنت زمعہ، حضرت عائشہ صدیقہ، حضرت حفصہ بنت عمر، حضرت ام سلمہ، حضرت زینب بنت جحش، حضرت جویریہ بنت حارث، حضرت ام حبیبہ، حضرت صفیہ بنت حیی، اور حضرت میمونہ بنت حارث (رضوان اللہ علیہن اجمعین)۔\n\nنوٹ: حضرت ماریہ القبطیہ رضی اللہ عنہا (جن کے بطن مبارک سے حضور ﷺ کے فرزند حضرت ابراہیم پیدا ہوئے) اور حضرت ریحانہ رضی اللہ عنہا کے متعلق بعض مؤرخین نے امہات المومنین کے اعزازی زمرے میں تذکرہ کیا ہے، جبکہ علمائے امت نے گیارہ معزز بیبیوں پر بالاتفاق مائیں ہونے کا قطعی اجماع درج کیا ہے۔",
        "bodyRoman": "Jamhoor aimma, muhadditheen aur muarrikheen (jaise Imam Ibn Hisham, Hafiz Ibn Kathir, Imam Dhahabi) ka is par mukammal ittefaq hai ke Huzoor Akram ﷺ ke aqd-e-mubarak mein aane wali Azwaj-e-Mutahharat ki muttafiqa tadad gyarah (11) hai.\n\nIn 11 hastiyon ki tareekhi tafseel:\n1. Do azwaj-e-mutahharat ka wisal Huzoor ﷺ ki hayat-e-tayyaba mein hua:\n- Hazrat Khadija-tul-Kubra (R.A) — Elan-e-nabuwwat ke 10wein saal Makkah Mukarrama mein wisal farmaya.\n- Hazrat Zaynab bint Khuzayma (R.A) — Madinah Munawwarah mein nikah ke mehez 3 se 8 maah baad wisal hua.\n\n2. Nau (9) azwaj-e-mutahharat Huzoor ﷺ ke wisal ke waqt hayat theen:\nHazrat Sawda, Hazrat Aisha, Hazrat Hafsa, Hazrat Umm Salama, Hazrat Zaynab bint Jahsh, Hazrat Juwayriyya, Hazrat Umm Habiba, Hazrat Safiyya, aur Hazrat Maymuna (Radi Allahu Anhunna).\n\nHazrat Maria al-Qibtiyya (R.A) — jin ke batan se Huzoor ﷺ ke sahabzade Hazrat Ibrahim paida hue — aur Hazrat Rayhana (R.A) ko baaz muarrikheen ne azeem ehtiram ke sath azwaj ke daere mein shumar kiya hai, jabkay 11 hastiyon par ummat ka ijma-e-qati hai.",
        "bodyEnglish": "The overwhelming consensus (Ijma') of classical Islamic scholars, traditionists, and prophetic biographers—including Ibn Hisham, Ibn Kathir, Imam adh-Dhahabi, and modern historians—affirms that the Prophet Muhammad ﷺ was married to eleven (11) noble wives.\n\nChronological and biographical distribution:\n1. Two wives passed away during the blessed earthly lifetime of the Prophet ﷺ:\n- Mother of the Believers Khadija bint Khuwaylid (R.A), who passed away in Makkah in the tenth year of the prophetic call ('Year of Sorrow').\n- Mother of the Believers Zaynab bint Khuzayma (R.A), known as 'Umm al-Masakeen' (Mother of the Destitute), who passed away in Madinah only a few months after her marriage.\n\n2. Nine wives survived the Prophet ﷺ at his passing:\nHazrat Sawda bint Zam'a, Hazrat Aisha bint Abi Bakr, Hazrat Hafsa bint Umar, Hazrat Umm Salama (Hind bint Abi Umayya), Hazrat Zaynab bint Jahsh, Hazrat Juwayriyya bint al-Harith, Hazrat Umm Habiba (Ramla bint Abi Sufyan), Hazrat Safiyya bint Huyayy, and Hazrat Maymuna bint al-Harith (may Allah be pleased with them all).\n\nScholarly notes also honorably mention Hazrat Maria al-Qibtiyya (R.A), the mother of the Prophet's son Ibrahim, and Hazrat Rayhana bint Zayd, with the consensus of jurisprudence focusing on the eleven wedded wives as the titular Mothers of the Believers."
      },
      {
        "heading": "Profiles of the Eleven Mothers of the Believers",
        "headingUrdu": "گیارہ ازواجِ مطہرات کا اجمالی و سوانحی تعارف",
        "headingRoman": "Gyarah Azwaj-e-Mutahharat ka Jamia Sawanihi Taaruf",
        "headingEnglish": "Biographical Summaries of the Eleven Mothers of the Believers",
        "bodyUrdu": "یہاں گیارہ ازواجِ مطہرات کا مستند سوانحی خاکہ پیش کیا جا رہا ہے:\n\n۱. حضرت خدیجۃ الکبریٰ بنت خویلد (رضی اللہ عنہا):\nپہلی زوجہ محترمہ۔ اعلانِ نبوت پر سب سے پہلے ایمان لانے والی ہستی۔ ۲۵ برس تک حضور ﷺ کے نکاح میں تنہا رہیں اور تمام مال اسلام کی نصرت میں وقف کر دیا۔ وصال: ۱۰ نبوی (عام الحزن)۔\n\n۲. حضرت سودہ بنت زمعہ (رضی اللہ عنہا):\nہجرتِ حبشہ کرنے والی باہمت بیوہ خاتون۔ حضرت خدیجہ کے بعد سب سے پہلے نکاح کی سعادت پائی اور نبی کریم ﷺ کے گھرانے اور بچیوں کی نگہداشت فرمائی۔ وصال: ۵۴ ہجری۔\n\n۳. حضرت عائشہ صدیقہ بنت ابی بکر (رضی اللہ عنہا):\nحضور اکرم ﷺ کی واحد کنواری زوجہ اور یارِ غار حضرت ابوبکر صدیقؓ کی صاحبزادی۔ فصاحت و بلاغت، فقہ، طب اور حفظِ حدیث کی عظیم الشان امام۔ ۲۲۱۰ سے زائد احادیث مبارکہ آپ سے مروی ہیں۔ وصال: ۵۸ ہجری۔\n\n۴. حضرت حفصہ بنت عمر فاروق (رضی اللہ عنہا):\nامیر المومنین حضرت عمر فاروقؓ کی صاحبزادی۔ غزوہ بدر کے شہید کی بیوہ۔ صوم و صلوٰۃ کی پابند اور قرآن مجید کے پہلے تحریری مصحف کی محافظ۔ وصال: ۴۵ ہجری۔\n\n۵. حضرت زینب بنت خزیمہ (رضی اللہ عنہا):\nغزوہ احد کے شہید کی بیوہ۔ غرباء اور مساکین پر بے پناہ صدقہ و خیرات کرنے کی بدولت زمانہ جاہلیت و اسلام دونوں میں \"ام المساکین\" کے لقب سے مشہور ہوئیں۔ وصال: ۴ ہجری۔\n\n۶. حضرت ام سلمہ ہند بنت ابی امیہ (رضی اللہ عنہا):\nعالی نسب، صاحبِ رائے اور مدبر خاتون۔ ہجرتِ حبشہ و مدینہ کی شریک۔ صلح حدیبیہ کے موقع پر آپ کے مشورے سے امت کی بڑی مشکل حل ہوئی۔ ۳۷۸ احادیث مروی ہیں۔ وصال: ۶۱ ہجری۔\n\n۷. حضرت زینب بنت جحش (رضی اللہ عنہا):\nحضور ﷺ کی پھوپھی زاد بہن۔ ان کا نکاح اللہ تعالیٰ نے براہِ راست آسمان پر قرآن میں نازل فرمایا (سورۃ الاحزاب ۳۷) تاکہ منہ بولے بیٹے کی مطلقہ سے نکاح کا جاہلی رواج ختم ہو۔ انتہائی سخی اور صابر خاتون۔ وصال: ۲۰ ہجری۔\n\n۸. حضرت جویریہ بنت حارث (رضی اللہ عنہا):\nقبیلہ بنو المصطلق کے سردار کی صاحبزادی۔ اس نکاح کی برکت سے بنو المصطلق کے سینکڑوں قیدی بغیر فدیہ کے آزاد کر دیے گئے اور پورا قبیلہ دائرہ اسلام میں داخل ہو گیا۔ وصال: ۵۰ یا ۵۶ ہجری۔\n\n۹. حضرت ام حبیبہ رملہ بنت ابی سفیان (رضی اللہ عنہا):\nقریش کے سردار ابو سفیان کی صاحبزادی جنہوں نے اسلام کی خاطر حبشہ کی کٹھن ہجرت برداشت کی۔ نجاشی بادشاہ نے حضور ﷺ کی طرف سے ان کا نکاح پڑھایا۔ اس رشتے سے قریش کی عداوت نرم پڑ گئی۔ وصال: ۴۴ ہجری۔\n\n۱۰. حضرت صفیہ بنت حیی (رضی اللہ عنہا):\nحضرت ہارون علیہ السلام کی نسل سے خیبر کے سردار کی صاحبزادی۔ ان کے اسلام اور نکاح نے اسلام کی اخلاقی عظمت کو آشکار کیا اور یہودیوں کی خاندانی نفرت کو ختم کیا۔ وصال: ۵۰ ہجری۔\n\n۱۱. حضرت میمونہ بنت حارث (رضی اللہ عنہا):\nحضور اکرم ﷺ کی آخری زوجہ محترمہ۔ ۷ ہجری میں عمرۃ القضاء کے موقع پر نکاح ہوا۔ حضرت ابن عباسؓ کی خالہ۔ انتہائی متقی اور صلہ رحمی کرنے والی خاتون۔ وصال: ۵۱ ہجری بمقام سرف۔",
        "bodyRoman": "Gyarah (11) Azwaj-e-Mutahharat ka mukhtasar mustanad taaruf:\n\n1. Hazrat Khadija-tul-Kubra bint Khuwaylid (R.A):\nPehli zawja-e-muhtarma. Sab se pehle islam qubool kiya. 25 saal tak Huzoor ﷺ ke sath tanha nikah mein rahein. Apna tamam maal deen ke liye waqf kiya. Wisal: 10 Nabawi.\n\n2. Hazrat Sawda bint Zam'a (R.A):\nHijrat-e-Habsha karne wali ba-himmat bewa khatoon. Hazrat Khadija ke baad nikah hua aur unhon ne nabawi gharane ki dekh-bhal farmai. Wisal: 54 Hijri.\n\n3. Hazrat Aisha Siddiqa bint Abi Bakr (R.A):\nHuzoor ﷺ ki wahid kanwari zawja aur Hazrat Abu Bakr Siddiq (R.A) ki sahebzadi. Fiqh, tib aur hifz-e-hadith ki azeem imaam. 2210 se zayed ahadith rawi hain. Wisal: 58 Hijri.\n\n4. Hazrat Hafsa bint Umar (R.A):\nHazrat Umar Farooq (R.A) ki beti. Ghazwa-e-Badr ke shaheed ki bewa. Quran-e-Kareem ke pehle mustanad mus-haf ki muhafiz theen. Wisal: 45 Hijri.\n\n5. Hazrat Zaynab bint Khuzayma (R.A):\nGhazwa-e-Uhud ke shaheed ki bewa. Ghareebon par be-panah sakhawat ki wajah se \"Umm-ul-Masakeen\" kehlayeen. Wisal: 4 Hijri.\n\n6. Hazrat Umm Salama Hind bint Abi Umayya (R.A):\nDanishmand aur aala tadabbur wali khatoon. Sulah Hudaybiyyah par un ke mashwaray ne azeem kirdar ada kiya. 378 ahadith mervi hain. Wisal: 61 Hijri.\n\n7. Hazrat Zaynab bint Jahsh (R.A):\nHuzoor ﷺ ki phuppi-zad behan. Un ka nikah Allah Tala ne aasman par Surah Al-Ahzab (33:37) mein mun-aqid farmaya taake le-palak ke jahili rasm ka khatma ho. Wisal: 20 Hijri.\n\n8. Hazrat Juwayriyya bint al-Harith (R.A):\nBanu Mustaliq ke sardar ki sahebzadi. Is nikah ki barkat se 100 se zayed gharane azaad hue aur pura qabeela musalman ho gaya. Wisal: 50/56 Hijri.\n\n9. Hazrat Umm Habiba Ramla bint Abi Sufyan (R.A):\nAbu Sufyan ki beti jinhon ne Habsha mein deen par sabr kiya. Shah-e-Habsha Najashi ne nikah karwaya. Is se Quraish ki mukhalifat mein kami aayi. Wisal: 44 Hijri.\n\n10. Hazrat Safiyya bint Huyayy (R.A):\nHazrat Haroon (A.S) ki aal se theen. Khaibar ke baad islam laya aur Huzoor ﷺ ne unhein azaad kar ke nikah mein liya. Wisal: 50 Hijri.\n\n11. Hazrat Maymuna bint al-Harith (R.A):\nAakhiri zawja-e-muhtarma. 7 Hijri mein Umrah-tul-Qaza ke doran nikah hua. Hazrat Ibn Abbas (R.A) ki khala theen. Wisal: 51 Hijri.",
        "bodyEnglish": "Biographical chronicles of the eleven sanctified Mothers of the Believers:\n\n1. Hazrat Khadija bint Khuwaylid (R.A):\nThe first wife of the Prophet ﷺ and the very first human being to embrace Islam. The Prophet remained exclusively monogamous with her for 25 years until her passing in Makkah (10th Year of Prophethood).\n\n2. Hazrat Sawda bint Zam'a (R.A):\nAn early emigrant to Abyssinia who was widowed. The Prophet married her following Khadija's passing to honor her steadfastness and care for his young daughters. Passing: 54 AH.\n\n3. Hazrat Aisha bint Abi Bakr (R.A):\nDaughter of Abu Bakr as-Siddiq (R.A) and the only virgin among the Prophet's wives. Revered as one of the greatest jurists, teachers, and scholars in Islamic history, transmitting 2,210 authentic hadiths. Passing: 58 AH.\n\n4. Hazrat Hafsa bint Umar (R.A):\nDaughter of Umar ibn al-Khattab (R.A) and widow of a hero of the Battle of Badr. Known for her devotion to worship, she was later entrusted with preserving the original compiled manuscript of the Holy Quran. Passing: 45 AH.\n\n5. Hazrat Zaynab bint Khuzayma (R.A):\nWidow of an Uhud martyr, universally renowned as 'Umm al-Masakeen' (Mother of the Destitute) because of her unparalleled generosity to the poor. Passing: 4 AH.\n\n6. Hazrat Umm Salama (Hind bint Abi Umayya, R.A):\nA noble emigrant to both Abyssinia and Madinah. Known for her immense intellect, judicial insight, and decisive counsel at the Treaty of Hudaybiyyah. Narrated 378 hadiths. Passing: 61 AH.\n\n7. Hazrat Zaynab bint Jahsh (R.A):\nFirst cousin of the Prophet ﷺ. Her marriage was decreed by Allah in the Quran (Surah Al-Ahzab 33:37) to abolish the oppressive pre-Islamic taboo regarding adopted sons. Passing: 20 AH.\n\n8. Hazrat Juwayriyya bint al-Harith (R.A):\nDaughter of the chieftain of Banu al-Mustaliq. As a direct consequence of her marriage, over one hundred captive families were freed without ransom, prompting the entire tribe to embrace Islam. Passing: 56 AH.\n\n9. Hazrat Umm Habiba (Ramla bint Abi Sufyan, R.A):\nDaughter of the Meccan leader Abu Sufyan who endured severe hardship emigrating to Abyssinia for her faith. The Negus arranged her marriage to the Prophet, softening hostility between Makkah and Madinah. Passing: 44 AH.\n\n10. Hazrat Safiyya bint Huyayy (R.A):\nDescendant of Prophet Harun (Aaron, A.S). Her marriage after the conquest of Khaybar dismantled ethnic prejudice and elevated noble reconciliation. Passing: 50 AH.\n\n11. Hazrat Maymuna bint al-Harith (R.A):\nThe final wife wedded by the Prophet ﷺ in 7 AH during the Compensatory Pilgrimage ('Umrat al-Qada). Aunt to Abdullah ibn Abbas (R.A). Passing: 51 AH."
      },
      {
        "heading": "The Divine Wisdom Behind Multiple Marriages",
        "headingUrdu": "حکمتِ تعددِ ازواج: نبوی شادیاں اور ان کے دینی، معاشرتی و سیاسی مقاصد",
        "headingRoman": "Hikmat-e-Taaddud-e-Azwaj: Deeni, Samaji aur Siyasi Maqasid",
        "headingEnglish": "The Divine Wisdom and Multi-faceted Purpose of the Prophetic Marriages",
        "bodyUrdu": "مستشرقین اور معترضین کے شکوک کا رد کرتے ہوئے اسلامی تاریخ کا مطالعہ یہ عیاں کرتا ہے کہ حضور نبی کریم ﷺ کی تمام شادیاں خالصتاً وحیِ الٰہی، دینی احکام کی ترویج، معاشرتی بہبود اور سیاسی الفت کے تحت عمل میں آئیں۔\n\nحکمتِ تعددِ ازواج کے چار بنیادی ستون:\n۱. تشریعی و تعلیمی مقاصد:\nاسلام دینِ فطرت ہے جس میں گھریلو احکامات، نجی زندگی کی طہارت، اور خواتین کے مخصوص مسائل کے تفصیلی احکام موجود ہیں۔ مردوں کے لیے ممکن نہ تھا کہ وہ خلوت کے تمام احکامات براہِ راست معلوم کر سکیں۔ امہات المومنین (خصوصاً حضرت عائشہ اور حضرت ام سلمہ) نے نصف شریعت اور رسول اللہ ﷺ کی شب و روز کی عاداتِ طیبہ کو محفوظ فرما کر امت تک پہنچایا۔\n\n۲. معاشرتی و انسانی ہمدردی:\nحضرت خدیجہ کے سوا حضور ﷺ کی اکثر شادیاں پچاس سال کی عمر کے بعد ہوئیں۔ آپ ﷺ نے اسلام کی راہ میں شہید ہونے والے جاں نثاروں کی ضعیف اور بیوہ خواتین (مثلاً حضرت سودہ، حضرت زینب بنت خزیمہ، اور حضرت ام سلمہ) سے نکاح فرما کر انہیں عزت، پناہ اور سہارا بخشا اور امت کو بیواؤں کے احترام کی عملی تعلیم دی۔\n\n۳. سیاسی و قبائلی مصالحت:\nعرب قبائلی تعصب میں مبتلا تھا۔ مختلف بااثر قبائل (جیسے قریش کے بنو امیہ، بنو مخزوم، بنو المصطلق اور بنو نضیر) میں شادیاں کرنے سے قبائلی دشمنیاں محبت میں بدل گئیں اور ہزاروں افراد بغیر جنگ کے دائرہ اسلام میں داخل ہو گئے۔\n\n۴. فرسودہ رسومات کا خاتمہ:\nعرب میں منہ بولے بیٹے کو حقیقی بیٹے کا درجہ حاصل تھا جس کی وجہ سے وراثت اور حلال و حرام کے احکام متاثر ہو رہے تھے۔ اللہ تعالیٰ نے حضرت زینب بنت جحش کے نکاح کے ذریعے اس جاہلی رسم کا ہمیشہ کے لیے خاتمہ فرما دیا۔\n\nیوں حضور اکرم ﷺ کی ہر شادی حکمت، رحمت اور الٰہی منصوبے کا روشن مظہر تھی۔",
        "bodyRoman": "Tareekh-e-Islam yeh wazeh karti hai ke Huzoor Akram ﷺ ki tamam shadiyan Ilahi hikmat, deeni taleem, samaji bhalai aur siyasi yakjehti ke tehat theen.\n\nHikmat ke 4 bunyadi pehlo:\n1. Tashreei aur Taleemi Maqsad:\nIslam mein gharelu aurat ke masail, ghusl, taharat aur shab-o-roz ki ibadat ke ahem ehkam the jo azwaj-e-mutahharat ke zariye hi poori dunya tak pohnch sakte the. Hazrat Aisha aur Hazrat Umm Salama ne hazaron fiqhi masail mehfooz kiye.\n\n2. Samaji aur Hamdardi ka Pehlo:\nHuzoor ﷺ ne Uhud aur Badr ke shuhada ki bewa khawateen (jaise Hazrat Sawda, Hazrat Zaynab bint Khuzayma) se aqd farma kar unhein sahara diya aur muashray mein bewa auraton ke ehtiram ka dars diya.\n\n3. Siyasi aur Qabaili Maslihat:\nMukh-talif qabail (Banu Mustaliq, Banu Umayya, Banu Makhzoom) mein rishtadari qayam karne se barson ki dushmani ulfat mein badal gayi aur hazaron log daira-e-islam mein dakhil hue.\n\n4. Jahili Rasoomaat ka Khatma:\nMunh-bolay betay ko saga beta samajhne ki ghalat rasm ko mitane ke liye Hazrat Zaynab bint Jahsh se nikah ka hukum khud Allah Tala ne Quran mein diya.\n\nYeh tamam waqiat sabit karte hain ke Huzoor ﷺ ki har shadi muashrati islaah aur azeem deeni maqsad ki aayina-dar thi.",
        "bodyEnglish": "A rigorous historical examination decisively refutes orientalist polemics regarding the Prophet's marriages. The Prophet lived the entirety of his youth (from age 25 to 50) exclusively devoted to a single wife, Hazrat Khadija (R.A), who was older than him. All subsequent marriages took place after the age of 50 under divine command and served profound legislative, social, pedagogical, and diplomatic imperatives:\n\nFour Pillars of Wisdom Behind the Marriages:\n1. Educational and Jurisprudential Imperative:\nA comprehensive religion requires authoritative guidance for intimate, domestic, and female-specific matters (menstruation, marital ethics, private worship) that men could never observe firsthand. The wives—most prominently Aisha and Umm Salama—served as primary transmitters of the Sunnah, preserving thousands of legal rulings that form the bedrock of Islamic family law.\n\n2. Humanitarian Compassion and Care for Widows:\nMost of the Prophet's marriages were to elderly or destitute widows of early Muslim martyrs (such as Sawda, Zaynab bint Khuzayma, and Umm Salama). By marrying them, the Prophet honored their sacrifices, granted them protection, and dismantled social stigmas surrounding widowhood.\n\n3. Political Alliance and Tribal Reconciliation:\nIn ancient Arabian society, marriage covenants were the premier instrument of enduring peace. Marrying into prominent and formerly hostile tribes (Banu al-Mustaliq via Juwayriyya, the Umayyads via Umm Habiba, and the Jewish aristocracy of Khaybar via Safiyya) neutralized deep-seated blood feuds, reconciling powerful factions and welcoming thousands peacefully into the fold of Islam.\n\n4. Abolition of Oppressive Pre-Islamic Taboos:\nIn pre-Islamic Arabia, an adopted child was treated as a biological child, preventing necessary social and inheritance laws. The marriage to Zaynab bint Jahsh was divinely mandated in Surah Al-Ahzab to shatter this superstitious custom, establishing clear boundaries between legal adoption and biological parenthood."
      }
    ],
    "keyTakeaways": [
      "قرآنِ حکیم نے سورۃ الاحزاب کی آیت ۶ میں ازواجِ مطہرات کو تمام اہلِ ایمان کی مائیں (امہات المومنین) قرار دیا ہے۔",
      "جمہور علمائے امت اور محدثین کے نزدیک ازواجِ مطہرات کی متفقہ تعداد ۱۱ ہے، جن میں ۲ کا وصال نبوی حیات میں اور ۹ کا بعد میں ہوا۔",
      "امہات المومنین کے ذریعے اسلامی فقہ، گھریلو اخلاقیات اور ہزاروں احادیث مبارکہ کی حفاظت ممکن ہوئی۔",
      "حضور اکرم ﷺ کی تمام شادیاں تشریعی، تعلیمی، انسانی ہمدردی اور سیاسی مصالحت کی الٰہی حکمتوں پر مبنی تھیں۔"
    ],
    "keyTakeawaysRoman": [
      "Quran-e-Hakeem ne Surah Al-Ahzab (33:6) mein Azwaj-e-Mutahharat ko Ummahat-ul-Momineen qarar diya hai.",
      "Jamhoor aimma ke mutabiq Azwaj-e-Mutahharat ki muttafiqa tadad 11 hai (2 ka wisal phelay aur 9 ka baad mein hua).",
      "Azwaj-e-Mutahharat ne gharelu sunnat aur hazaron mustanad ahadith ko ummat tak pohnchaya.",
      "Huzoor ﷺ ki shadiyan deeni taleem, bewaon ki himayat aur qabaili dosti ki Ilahi hikmat par mabni theen."
    ],
    "keyTakeawaysEnglish": [
      "The Holy Quran (Surah Al-Ahzab 33:6) forever confers the sacred title of Mothers of the Believers upon the Prophet's wives.",
      "Scholarly consensus confirms eleven (11) noble wives, two of whom passed away during the Prophet's lifetime and nine who survived him.",
      "The Mothers of the Believers served as supreme teachers, preserving intimate domestic sunnah and thousands of legal hadiths.",
      "Every prophetic marriage was driven by profound divine wisdom: legislative reform, humanitarian care for widows, and tribal reconciliation."
    ],
    "tags": [
      "Azwaj-e-Mutahharat",
      "Ummahat-ul-Momineen",
      "Khadija-tul-Kubra",
      "Aisha-Siddiqa",
      "Seerat-un-Nabi",
      "Islamic-History"
    ]
  }
];

export const articles: Article[] = [
  ...baseArticles,
  ...rumiArticles,
  ...rumiArticlesNew,
  ...rumiArticlesBatch3,
  ...hadithArticlesNew,
  ...newScholarlyArticles,
  ...topicWiseHadithBatch1,
  ...topicWiseHadithBatch2,
  ...classicalEthicsBatch1,
  ...gscTargetedBlogsBatch1,
].map((art) => ({
  ...art,
  authorName: art.authorName ?? '',
  reviewerName: art.reviewerName ?? '',
}));

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((art) => art.slug === slug);
}

export function getArticleTitle(art: Article, lang: Language): string {
  if (lang === 'ur') return art.titleUrdu;
  if (lang === 'en') return art.titleEnglish;
  return art.titleRoman;
}

export function getArticleSummary(art: Article, lang: Language): string {
  if (lang === 'ur') return art.summaryUrdu;
  if (lang === 'en') return art.summaryEnglish;
  return art.summaryRoman;
}

export function getArticleAuthor(art: Article, lang: Language): string {
  if (lang === 'ur') return art.authorUrdu;
  if (lang === 'en') return art.authorEnglish;
  return art.author;
}

export function getArticleReadTime(art: Article, lang: Language): string {
  if (lang === 'ur') return art.readTimeUrdu;
  if (lang === 'en') return art.readTimeEnglish;
  return art.readTime;
}
