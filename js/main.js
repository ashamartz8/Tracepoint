/* TracePoint main script. Wrapped in a function so it can never clash with other scripts' global names. */
(()=>{
const IC={elec:'M13 2 4 14h7l-1 8 9-12h-7z',mass:'M6 20h12l-2-10H8zM12 4a2 2 0 100 4 2 2 0 000-4z',dim:'M3 15h18v4H3zM6 15v-3M10 15v-2M14 15v-3M18 15v-2',force:'M12 3v13M7 12l5 5 5-5M5 21h14',press:'M12 3a9 9 0 100 18 9 9 0 000-18zM12 12l4-4',temp:'M10 14V5a2 2 0 114 0v9a4 4 0 11-4 0z',chem:'M9 3h6M10 3v6l-5 9a2 2 0 002 3h10a2 2 0 002-3l-5-9V3'};
const SC=[
['elec',{n:'Electrical',d:'Instruments that measure or source voltage, current, resistance, frequency and power.',i:'Multimeters, clamp meters, calibrators, insulation and loop testers',w:'The instrument is connected to a reference multifunction calibrator that sources known DC/AC voltage, current, resistance and frequency. Each range is checked point by point, deviations are recorded, and the unit is verified against its specification before a certificate and label are issued.'},{n:'الكهربائية',d:'أجهزة قياس أو توليد الجهد والتيار والمقاومة والتردد والقدرة.',i:'مقاييس متعددة، مقاييس كلامب، معايرات، أجهزة اختبار العزل والحلقات',w:'يُوصَل الجهاز بمعاير مرجعي متعدد الوظائف يولّد قيماً معروفة من الجهد والتيار والمقاومة والتردد. يُفحص كل مدى نقطة بنقطة وتُسجَّل الانحرافات ويُتحقَّق من مطابقة المواصفات قبل إصدار الشهادة والملصق.'}],
['mass',{n:'Weights & Balances',d:'Mass standards and weighing systems, checked for accuracy, repeatability and linearity.',i:'Analytical balances, platform scales, test weights',w:'Certified mass standards are placed on the balance with tweezers so handling does not disturb the reading. Accuracy is checked across the range, followed by repeatability and linearity tests. The balance is adjusted where needed and results are documented against the reference weights.'},{n:'الأوزان والموازين',d:'معايير الكتلة وأنظمة الوزن، للتحقق من الدقة والتكرارية والخطية.',i:'موازين تحليلية، موازين منصّة، أوزان اختبار',w:'توضع أوزان معيارية معتمدة على الميزان باستخدام ملقط لتجنّب تأثير اللمس. تُفحص الدقة عبر المدى ثم التكرارية والخطية، ويُضبط الميزان عند الحاجة وتُوثَّق النتائج مقابل الأوزان المرجعية.'}],
['dim',{n:'Dimension',d:'Length and geometry tools verified against reference standards.',i:'Calipers, micrometers, gauge blocks, dial indicators, height gauges',w:'Gauges are measured against reference gauge blocks in a temperature-controlled laboratory, with temperature and humidity recorded. Readings are taken at multiple points along the range, magnification confirms resolution, and each deviation goes on the certificate.'},{n:'الأبعاد',d:'أدوات الطول والهندسة، يتم التحقق منها مقابل معايير مرجعية.',i:'أقدام قياس، ميكرومترات، كتل قياس، مؤشرات ساعة، مقاييس ارتفاع',w:'تُقاس الأدوات مقابل كتل قياس مرجعية في مختبر مُتحكَّم بحرارته مع تسجيل الحرارة والرطوبة. تؤخذ القراءات في عدة نقاط على المدى، ويُستخدم التكبير لتأكيد الدقة، وتُدرج كل انحرافات القياس في الشهادة.'}],
['force',{n:'Force & Torque',d:'Instruments that apply or measure force, load and rotational torque.',i:'Torque wrenches, load cells, force gauges, testing machines',w:'The torque wrench is loaded on a calibration bench against a reference torque transducer. Applied torque is compared with the reference at several points across the range, repeatability is checked, and results are logged and signed off with a traceable certificate.'},{n:'القوة وعزم الدوران',d:'أدوات تطبّق أو تقيس القوة والحمل وعزم الدوران.',i:'مفاتيح عزم، خلايا حمل، مقاييس قوة، آلات اختبار',w:'يُحمَّل مفتاح العزم على منضدة معايرة مقابل محوّل عزم مرجعي. تُقارن القيم المطبّقة بالمرجع عند عدة نقاط، وتُفحص التكرارية، وتُسجَّل النتائج وتُعتمد بشهادة قابلة للتتبّع.'}],
['press',{n:'Pressure',d:'Gauges and transmitters compared against reference pressure standards.',i:'Analog and digital gauges, transmitters, pressure switches',w:'A hand pump pressurises the instrument alongside a precision reference calibrator. Output is compared with the reference at rising and falling pressures across the range, including switch set and reset points, and deviations are documented.'},{n:'الضغط',d:'مقاييس ومحوّلات تُقارن بمعايير ضغط مرجعية.',i:'مقاييس تناظرية ورقمية، محوّلات، مفاتيح ضغط',w:'تضغط مضخة يدوية الجهاز المختبَر بجانب معاير ضغط مرجعي دقيق. تُقارن القراءات مع المرجع عند الضغط المتصاعد والمتناقص عبر المدى، بما في ذلك نقاط ضبط وإعادة ضبط المفاتيح، وتُوثَّق الانحرافات.'}],
['temp',{n:'Temperature',d:'Sensors and indicators calibrated at fixed points or by comparison.',i:'Thermometers, thermocouples, RTDs, data loggers, ovens and baths',w:'The sensor is inserted into a stable heat source with a reference thermometer, and the block is held at set points such as 150.0 °C. Once stable, the reading is compared with the reference and the difference is recorded across the range.'},{n:'الحرارة',d:'حساسات ومؤشرات تُعاير عند نقاط ثابتة أو بالمقارنة.',i:'ترمومترات، مزدوجات حرارية، RTD، مسجّلات بيانات، أفران وحمّامات',w:'يوضع الحساس في مصدر حراري ثابت مع مقياس حرارة مرجعي، ويُثبَّت الجهاز عند نقاط مثل 150.0 °م. بعد الاستقرار تُقارن القراءة بالمرجع وتُسجَّل الفروق عبر المدى.'}],
['chem',{n:'Analytical / Chemistry',d:'Laboratory instruments checked against reference materials and standard solutions.',i:'pH and conductivity meters, spectrophotometers, pipettes',w:'The pH electrode is calibrated in standard buffers of known value (4.01, 7.01 and 10.01) to build a multi-point curve. After adjustment the reading is verified against the buffers, and slope, offset and buffers used are recorded on the certificate.'},{n:'التحليلية / الكيمياء',d:'أجهزة مخبرية تُفحص مقابل مواد مرجعية ومحاليل قياسية.',i:'مقاييس pH والتوصيلية، مطيافات، ماصّات',w:'يُعاير قطب pH في محاليل منظّمة قياسية معروفة القيمة (4.01 و7.01 و10.01) لبناء منحنى متعدد النقاط. بعد الضبط يُتحقَّق من القراءة مقابل المحاليل، وتُسجَّل الميل والإزاحة والمحاليل المستخدمة في الشهادة.'}]];
const T={en:{home:'Home',scopes:'Scopes',process:'Process',contact:'Contact',quote:'Request a quote',
h1:'Every reading traced to its source.',hp:'TracePoint Calibration calibrates your instruments and issues certificates with clear traceability, so your measurements stand up to audits, inspections and customers.',seeScopes:'See calibration scopes',
s1:'measurement disciplines',s2:'in our laboratory or at your site',s3:'certificate and label on every item',
scH:'Calibration scopes',scP:'Seven measurement disciplines, in our laboratory or at your site. Tell us what you use and we will confirm the range and uncertainty you need.',work:'Work performed',more:'View all scopes',
prH:'How a calibration works',prP:'A simple path from your instrument to a certificate you can file.',
p1:'Send your list',p1b:'Share instrument types, ranges and quantity. We reply with a quote and turnaround.',p2:'We calibrate',p2b:'Using reference standards with a documented chain to national or international measurement standards.',p3:'You get a certificate',p3b:'Results, uncertainty, standards used and conditions, plus a calibration label on each item.',p4:'Stay on schedule',p4b:'We can track due dates and remind you before instruments expire.',
wH:'Why TracePoint',wP:'Calibration is only useful if you can trust and prove it. We keep the records clear and the process simple.',
w1:'Traceable results',w1b:'Each certificate lists the reference standards used.',w2:'Lab or on-site',w2b:'Bring instruments to us, or we come to your plant.',w3:'One provider, seven scopes',w3b:'Fewer vendors to manage and one set of records.',w4:'Clear communication',w4b:'Out-of-tolerance findings are reported to you promptly.',
cH:'Request a quote',cP:'Fill in the form and your email app will open with the details ready to send to us.',
fn:'Name',fc:'Company',fe:'Email',fp:'Phone / WhatsApp',fs:'Scopes needed',fl:'Location',l1:'In your laboratory',l2:'At our laboratory',l3:'Not sure yet',fd:'Instrument details',fdp:'Type, make, range, quantity',send:'Send request',
band:'Ready to get your instruments certified?',ksa:'Saudi Arabia',rights:'© 2026 TracePoint Calibration'},
ar:{home:'الرئيسية',scopes:'المجالات',process:'آلية العمل',contact:'تواصل معنا',quote:'اطلب عرض سعر',
h1:'كل قراءة مُتتبَّعة إلى مصدرها.',hp:'تقوم تريس بوينت للمعايرة بمعايرة أجهزتك وإصدار شهادات واضحة التتبّع، لتصمد قياساتك أمام التدقيق والتفتيش والعملاء.',seeScopes:'استعرض مجالات المعايرة',
s1:'مجالات قياس',s2:'في مختبرنا أو في موقعك',s3:'شهادة وملصق لكل جهاز',
scH:'مجالات المعايرة',scP:'سبعة مجالات قياس، في مختبرنا أو في موقعك. أخبرنا بما تستخدمه وسنؤكد لك المدى وعدم اليقين المطلوبين.',work:'العمل المنفَّذ',more:'عرض جميع المجالات',
prH:'كيف تتم المعايرة',prP:'مسار بسيط من جهازك إلى شهادة يمكنك حفظها.',
p1:'أرسل قائمتك',p1b:'شاركنا أنواع الأجهزة والمدى والكمية، وسنرد بعرض سعر ومدة التنفيذ.',p2:'نقوم بالمعايرة',p2b:'باستخدام معايير مرجعية ذات سلسلة تتبّع موثّقة إلى المعايير الوطنية أو الدولية.',p3:'تستلم الشهادة',p3b:'النتائج وعدم اليقين والمعايير المستخدمة والظروف، مع ملصق معايرة على كل جهاز.',p4:'ابقَ ملتزماً بالجدول',p4b:'يمكننا متابعة مواعيد الاستحقاق وتذكيرك قبل انتهاء صلاحية الأجهزة.',
wH:'لماذا تريس بوينت',wP:'لا فائدة من المعايرة ما لم تستطع الوثوق بها وإثباتها. نُبقي السجلات واضحة والعملية بسيطة.',
w1:'نتائج قابلة للتتبّع',w1b:'تذكر كل شهادة المعايير المرجعية المستخدمة.',w2:'في المختبر أو في الموقع',w2b:'أحضر أجهزتك إلينا، أو نأتي إلى منشأتك.',w3:'مزوّد واحد، سبعة مجالات',w3b:'موردون أقل لإدارتهم وسجلات موحّدة.',w4:'تواصل واضح',w4b:'نبلغك فوراً بأي نتائج خارج حدود التسامح.',
cH:'اطلب عرض سعر',cP:'املأ النموذج وسيُفتح تطبيق البريد لديك بالتفاصيل جاهزة للإرسال إلينا.',
fn:'الاسم',fc:'الشركة',fe:'البريد الإلكتروني',fp:'الهاتف / واتساب',fs:'المجالات المطلوبة',fl:'الموقع',l1:'في مختبركم',l2:'في مختبرنا',l3:'غير محدد بعد',fd:'تفاصيل الأجهزة',fdp:'النوع، الماركة، المدى، الكمية',send:'إرسال الطلب',
band:'جاهز لاعتماد أجهزتك؟',ksa:'المملكة العربية السعودية',rights:'© 2026 تريس بوينت للمعايرة'}};
Object.assign(T.en,{cert:'Certificate of calibration',ref:'Reference',read:'Reading',dev:'Deviation',pass:'Pass',idx:'Seven disciplines, one record',idxP:'Pick the instrument you use. Each scope lists what we calibrate and how the check is done.',open:'Open scope',reel:'Inside the lab',steps:'Four steps from instrument to certificate'});
Object.assign(T.ar,{cert:'شهادة معايرة',ref:'المرجع',read:'القراءة',dev:'الانحراف',pass:'مطابق',idx:'سبعة مجالات، سجل واحد',idxP:'اختر الجهاز الذي تستخدمه. يوضّح كل مجال ما نعايره وكيف يتم الفحص.',open:'افتح المجال',reel:'داخل المختبر',steps:'أربع خطوات من الجهاز إلى الشهادة'});
Object.assign(T.en,{util:'Calibration laboratory · Saudi Arabia',credit:'Photos: Unsplash and Pexels. Video: Mixkit. Used for illustration.',jump:'Jump to a scope',reelP:'Illustrative laboratory footage. Precision work, recorded and certified.',tiles:'Seven scopes, one provider',view:'View scope',quoteTile:'Not sure which scope applies? Send us your instrument list.',nav2:'Company',touch:'Get in touch'});
Object.assign(T.ar,{util:'مختبر معايرة · المملكة العربية السعودية',credit:'الصور: Unsplash وPexels. الفيديو: Mixkit. للتوضيح فقط.',jump:'انتقل إلى مجال',reelP:'لقطات مخبرية توضيحية. عمل دقيق، موثّق ومعتمد.',tiles:'سبعة مجالات، مزوّد واحد',view:'عرض المجال',quoteTile:'لست متأكداً من المجال المناسب؟ أرسل لنا قائمة أجهزتك.',nav2:'الشركة',touch:'تواصل معنا'});
Object.assign(T.en,{wz1:'Scopes',wz2:'Details',wz3:'Contact',st1:'What do you need calibrated?',st2:'Tell us about the instruments',st3:'How can we reach you?',next:'Next',back:'Back',e1:'Choose at least one scope.',okH:'Your request is ready',okP:'Your email app should open with the request drafted. If it does not, write to info@awntracepoint.com.',flowP:'Follow the path from your instrument list to a certificate on file.',up:'Back to top'});
Object.assign(T.ar,{wz1:'المجالات',wz2:'التفاصيل',wz3:'التواصل',st1:'ما الذي تحتاج إلى معايرته؟',st2:'أخبرنا عن الأجهزة',st3:'كيف نصل إليك؟',next:'التالي',back:'رجوع',e1:'اختر مجالاً واحداً على الأقل.',okH:'طلبك جاهز',okP:'سيفتح تطبيق البريد لديك بالطلب جاهزاً. وإن لم يفتح، راسلنا على info@awntracepoint.com.',flowP:'تابع المسار من قائمة أجهزتك إلى شهادة محفوظة في سجلاتك.',up:'إلى الأعلى'});
Object.assign(T.en,{bnH:'Precision you can prove.',bnP:'From a single multimeter to a full plant list, every instrument leaves with a traceable certificate and a calibration label.',bs2:'steps from your list to a certificate',bs3:'ways to calibrate: our lab or your site',bs4:'set of records for every scope',lab:'The lab in motion',lc1:'Sample preparation',lc2:'Close inspection',lc3:'Liquid handling'});
Object.assign(T.ar,{bnH:'دقة يمكنك إثباتها.',bnP:'من جهاز متعدد القياس واحد إلى قائمة مصنع كاملة، يغادر كل جهاز بشهادة قابلة للتتبّع وملصق معايرة.',bs2:'خطوات من قائمتك إلى الشهادة',bs3:'طريقتان للمعايرة: مختبرنا أو موقعك',bs4:'سجل موحّد لكل مجال',lab:'المختبر أثناء العمل',lc1:'تحضير العيّنات',lc2:'فحص دقيق',lc3:'التعامل مع السوائل'});
Object.assign(T.en,{sl1:'Disciplines covered',sl2:'Flexible calibration',sl3:'Every item',stamp:'steps',ftT:'Get a quote by email',ftP:'Leave your email and we will reply with a quote and turnaround.',ftPh:'you@company.com',lbE:'Email',lbW:'Website',lbL:'Location'});
Object.assign(T.ar,{sl1:'مجالات مغطّاة',sl2:'معايرة مرنة',sl3:'لكل جهاز',stamp:'خطوات',ftT:'احصل على عرض سعر بالبريد',ftP:'اترك بريدك الإلكتروني وسنرد عليك بعرض سعر ومدة التنفيذ.',ftPh:'you@company.com',lbE:'البريد الإلكتروني',lbW:'الموقع الإلكتروني',lbL:'الموقع'});
Object.assign(T.en,{all:'All scopes',srch:'Search instruments, e.g. torque wrench',show:'Showing',of:'of',none:'No scope matches your search.',clr:'Clear filters',mgP:'Pick a discipline to see what we calibrate.',mgQ:'Not sure? Send us your list.',c1:'Instrument types|Ranges|Quantity',c2:'Reference standards|Documented chain|National or international standards',c3:'Results|Uncertainty|Standards used|Conditions|Calibration label',c4:'Due dates|Reminders before expiry',certH:'What goes on your certificate',certP:'Every certificate is written to be filed and shown to an auditor. This is the shape of it.',sample:'Sample · illustrative',cr1:'Results',cr2:'Uncertainty',cr3:'Standards used',cr4:'Conditions',cr5:'Label',crv1:'Reference 0.9400 V · Reading 0.9401 V',crv2:'Stated for every calibration point',crv3:'Reference multifunction calibrator',crv4:'Temperature and humidity recorded',crv5:'Fixed to each instrument',trace:'Traceable',nfC:'Error 404',nfT:'Reading out of range',nfP:'The page you are looking for could not be traced. It may have moved, or the link may be incorrect.',nfB:'Back to home',nfS:'Or jump straight to a scope',load:'Calibrating'});
Object.assign(T.ar,{all:'كل المجالات',srch:'ابحث عن جهاز، مثل مفتاح عزم',show:'عرض',of:'من',none:'لا يوجد مجال مطابق لبحثك.',clr:'مسح التصفية',mgP:'اختر مجالاً لترى ما نعايره.',mgQ:'لست متأكداً؟ أرسل لنا قائمتك.',c1:'أنواع الأجهزة|المدى|الكمية',c2:'معايير مرجعية|سلسلة تتبّع موثّقة|معايير وطنية أو دولية',c3:'النتائج|عدم اليقين|المعايير المستخدمة|الظروف|ملصق المعايرة',c4:'مواعيد الاستحقاق|تذكير قبل الانتهاء',certH:'ماذا تتضمن شهادتك',certP:'تُكتب كل شهادة لتُحفظ وتُعرض على المدقق. هذا شكلها.',sample:'نموذج توضيحي',cr1:'النتائج',cr2:'عدم اليقين',cr3:'المعايير المستخدمة',cr4:'الظروف',cr5:'الملصق',crv1:'المرجع 0.9400 V · القراءة 0.9401 V',crv2:'مذكور لكل نقطة معايرة',crv3:'معاير مرجعي متعدد الوظائف',crv4:'تسجيل الحرارة والرطوبة',crv5:'يُثبَّت على كل جهاز',trace:'قابل للتتبّع',nfC:'خطأ 404',nfT:'القراءة خارج المدى',nfP:'تعذّر تتبّع الصفحة التي تبحث عنها. ربما نُقلت، أو أن الرابط غير صحيح.',nfB:'العودة إلى الرئيسية',nfS:'أو انتقل مباشرة إلى مجال',load:'جارٍ المعايرة'});
Object.assign(T.en,{addr:'TracePoint Calibration, Ar Ruwais Dist, Jeddah 23214, Saudi Arabia',util:'Calibration laboratory · Jeddah, Saudi Arabia',credit:'Ar Ruwais Dist, Jeddah 23214',lbP:'WhatsApp / Phone',lbL:'Address',waSend:'Send on WhatsApp',waMsg:'Hello TracePoint Calibration, I would like a calibration quote.',mapH:'Find our laboratory',mapB:'Open in Google Maps',watchH:'Watch how a calibration lab works',watchP:'A short explainer on how instruments are checked against reference standards, point by point.',play:'Play video',close:'Close',lc1:'Electrical calibration',lc2:'Pressure check',lc3:'Recording the results',reelP:'Calibration in practice: instruments checked and readings recorded.'});
Object.assign(T.ar,{addr:'تريس بوينت للمعايرة، حي الرويس، جدة 23214، المملكة العربية السعودية',util:'مختبر معايرة · جدة، المملكة العربية السعودية',credit:'حي الرويس، جدة 23214',lbP:'واتساب / هاتف',lbL:'العنوان',waSend:'أرسل عبر واتساب',waMsg:'مرحباً تريس بوينت للمعايرة، أرغب في الحصول على عرض سعر للمعايرة.',mapH:'موقع مختبرنا',mapB:'افتح في خرائط جوجل',watchH:'شاهد كيف يعمل مختبر المعايرة',watchP:'شرح مبسّط لكيفية فحص الأجهزة مقابل المعايير المرجعية نقطة بنقطة.',play:'تشغيل الفيديو',close:'إغلاق',lc1:'معايرة كهربائية',lc2:'فحص الضغط',lc3:'تسجيل النتائج',reelP:'المعايرة عملياً: فحص الأجهزة وتسجيل القراءات.'});
const IM={elec:'assets/img/elec.jpg',mass:'assets/img/mass.jpg',dim:'assets/img/dim.jpg',force:'assets/img/force.jpg',press:'assets/img/press.jpg',temp:'assets/img/temp.jpg',chem:'assets/img/chem.jpg'};
const ST=[IM.mass,IM.press,IM.force,IM.elec];
const th=u=>u.replace('.jpg','-sm.jpg');
const WA='https://wa.me/966558985989';const MAP='https://www.google.com/maps?q=21.512598037719727,39.180503845214844&z=17&hl=en';
const FI=['M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01','M12 3a9 9 0 100 18 9 9 0 000-18zM12 12l4-4','M6 3h12v14l-6-3-6 3zM9 8h6','M4 6h16v14H4zM4 10h16M8 3v4M16 3v4M9 15l2 2 4-4'];
const sv=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
let L=localStorage.getItem('tp-lang')||'en';
const $=(s,r=document)=>r.querySelector(s),t=k=>T[L][k],nm=(e,a)=>(L=='en'?e:a);
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const smooth=y=>window.__ls?window.__ls.scrollTo(y):scrollTo({top:y,behavior:RM?'auto':'smooth'});
const LG=()=>`<img class="le dk" src="assets/logo/emblem.png" alt=""><img class="lw dk" src="assets/logo/word-${L}.png" alt=""><img class="le lt" src="assets/logo/emblem-light.png" alt=""><img class="lw lt" src="assets/logo/word-${L}-light.png" alt="">`;
const page=location.pathname.split('/').pop()||'index.html';
const nav=[['index.html','home'],['scopes.html','scopes'],['process.html','process'],['contact.html','contact']];
document.body.classList.toggle('home',page=='index.html'||page=='');
const AR='<svg class="ar" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const CH='<svg class="chv" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="m3 4.5 3 3 3-3"/></svg>';
const first=s=>s.split(/[,،]/)[0];
function shell(){
 const open=document.body.classList.contains('menu-open');
 const mega=`<div class="mega"><div class="wrap mg">${SC.map(([k,e,a])=>{const d=nm(e,a);return`<a class="mi" href="scopes.html#${k}"><img src="${th(IM[k])}" alt="" loading="lazy"><span><b>${d.n}</b><small>${first(d.i)}</small></span></a>`}).join('')}<a class="mi mq" href="contact.html"><span><b>${t('mgQ')}</b><small>${t('quote')}</small></span>${AR}</a></div></div>`;
 $('#hdr').innerHTML=`<div class="util"><div class="wrap"><span>${t('util')}</span><span class="ut"><a href="tel:+966558985989" dir="ltr">+966 55 898 5989</a><a href="mailto:info@awntracepoint.com">info@awntracepoint.com</a></span></div></div><header><div class="wrap"><a class="logo" href="index.html" aria-label="TracePoint Calibration">${LG()}</a><nav aria-label="Primary">${nav.map(([h,k],i)=>k=='scopes'?`<div class="nv has-mega"><a href="${h}" class="${h==page?'on':''}" style="--i:${i}">${t(k)}${CH}</a>${mega}</div>`:`<a href="${h}" class="${h==page?'on':''}" style="--i:${i}">${t(k)}</a>`).join('')}<a class="btn nq" href="contact.html">${t('quote')}${AR}</a></nav><div class="hr"><div class="lgs" id="lgs" data-l="${L}" role="group" aria-label="Language"><button data-l="en" aria-pressed="${L=='en'}">EN</button><button data-l="ar" aria-pressed="${L=='ar'}">ع</button><i></i></div><a class="btn hq" href="contact.html">${t('quote')}${AR}</a><button class="burger" aria-label="Menu" aria-expanded="${open}"><i></i><i></i><i></i></button></div></div></header>`;
 const ic=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
 $('#ftr').innerHTML=`<footer><div class="fbg" aria-hidden="true"><i class="rc a"></i><i class="rc b"></i><i class="rc c"></i><i class="orb"></i></div><div class="fcta"><i class="rc a"></i><i class="rc b"></i><div class="wrap"><h2>${t('band')}</h2><a class="btn" href="contact.html">${t('quote')}${AR}</a></div></div>
 <div class="wrap fi"><a class="fit" href="mailto:info@awntracepoint.com"><span>${ic('M3 6h18v12H3zM3 7l9 6 9-6')}</span><div><small>${t('lbE')}</small><b>info@awntracepoint.com</b></div></a><a class="fit" href="${WA}" target="_blank" rel="noopener"><span>${ic('M5 19l1.3-4A8 8 0 1 1 9 17.7zM9 9c0 3 3 6 6 6l1-1.5-2-1-1 .8c-1-.4-2-1.4-2.4-2.4l.8-1-1-2z')}</span><div><small>${t('lbP')}</small><b dir="ltr">+966 55 898 5989</b></div></a><a class="fit" href="https://www.awntracepoint.com"><span>${ic('M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18')}</span><div><small>${t('lbW')}</small><b>www.awntracepoint.com</b></div></a><a class="fit" href="${MAP}" target="_blank" rel="noopener"><span>${ic('M12 21s7-6 7-11a7 7 0 10-14 0c0 5 7 11 7 11zM12 12a2 2 0 100-4 2 2 0 000 4z')}</span><div><small>${t('lbL')}</small><b>${t('addr')}</b></div></a></div>
 <div class="wrap fg"><div><a class="logo" href="index.html" aria-label="TracePoint Calibration">${LG()}</a><p>${t('hp')}</p><form class="ff" id="ff"><label for="fe">${t('ftT')}</label><div><input id="fe" type="email" required placeholder="${t('ftPh')}" autocomplete="email"><button aria-label="${t('send')}">${AR}</button></div><small>${t('ftP')}</small></form></div>
 <div><h4>${t('scopes')}</h4>${SC.map(([k,e,a])=>`<a href="scopes.html#${k}">${nm(e,a).n}</a>`).join('')}</div><div><h4>${t('nav2')}</h4>${nav.map(([h,k])=>`<a href="${h}">${t(k)}</a>`).join('')}</div></div>
 <div class="fword" aria-hidden="true">${'TRACEPOINT'.split('').map((c,i)=>`<span style="--i:${i}">${c}</span>`).join('')}</div><div class="wrap fb"><span>${t('rights')}</span><span>${t('credit')}</span><button id="up" aria-label="${t('up')}"><svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="24"/></svg><span>↑</span></button></div></footer><a class="wa" href="${WA}?text=${encodeURIComponent(t('waMsg'))}" target="_blank" rel="noopener" aria-label="WhatsApp"><svg viewBox="0 0 32 32" fill="currentColor"><path d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 2.4a10.6 10.6 0 1 1-5.6 19.6l-.4-.2-3.9 1 1-3.8-.3-.4A10.6 10.6 0 0 1 16 5.4zm-4.2 5.6c-.3 0-.7.1-1 .5-.4.4-1.3 1.3-1.3 3.1s1.4 3.6 1.5 3.9c.2.2 2.7 4.2 6.600 5.700 3.300 1.300 3.900 1 4.600.9.700-.1 2.300-.9 2.600-1.800.3-.9.3-1.700.2-1.800-.1-.2-.4-.3-.8-.5s-2.300-1.100-2.600-1.300c-.4-.1-.6-.2-.9.200-.3.400-1 1.300-1.200 1.500-.2.300-.4.300-.8.100-.4-.2-1.600-.6-3.100-1.900-1.100-1-1.900-2.300-2.100-2.700-.2-.4 0-.6.200-.8l.6-.7c.2-.2.200-.4.400-.7.100-.3.100-.5 0-.7-.1-.2-.9-2.200-1.200-3-.3-.7-.6-.6-.9-.6z"/></svg></a>`;
 $('.burger').onclick=()=>{const o=document.body.classList.toggle('menu-open');$('.burger').setAttribute('aria-expanded',o);window.__ls&&(o?__ls.stop():__ls.start())};
 document.querySelectorAll('#lgs button').forEach(b=>b.onclick=()=>{if(b.dataset.l==L)return;L=b.dataset.l;localStorage.setItem('tp-lang',L);apply()});
 $('#up').onclick=()=>smooth(0);
 const fw=$('.fword');if(fw){if(RM)fw.classList.add('in');else fio.observe(fw)}
}
const fio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');fio.unobserve(e.target)}}),{threshold:.3});
document.addEventListener('keydown',e=>{if(e.key=='Escape'){document.body.classList.remove('menu-open');window.__ls&&__ls.start()}});
document.addEventListener('submit',e=>{if(e.target.id!='ff')return;e.preventDefault();const m=e.target.querySelector('input').value;location.href='mailto:info@awntracepoint.com?subject='+encodeURIComponent('Quote request')+'&body='+encodeURIComponent('Please send me a quote and turnaround.\nEmail: '+m)});
let cur=1,hold=0;
function cards(){
 const x=$('#cards');if(!x)return;
 x.innerHTML=`<div class="stamp" aria-hidden="true"><b>4</b><span>${t('stamp')}</span></div><div class="pgrid">${[1,2,3,4].map(n=>`<article class="pc ${n==cur?'on':''}" data-n="${n}" tabindex="0"><span class="nb">0${n}</span><span class="pi">${sv(FI[n-1])}</span><h3>${t('p'+n)}</h3><p>${t('p'+n+'b')}</p></article>`).join('')}</div>`;
 const set=n=>{cur=n;x.querySelectorAll('.pc').forEach(c=>c.classList.toggle('on',+c.dataset.n==n))};
 x.querySelectorAll('.pc').forEach(c=>{const f=()=>{hold=Date.now();set(+c.dataset.n)};c.addEventListener('mouseenter',f);c.addEventListener('focus',f)});
 clearInterval(cards.t);if(!RM)cards.t=setInterval(()=>{if(Date.now()-hold>5000){const r=x.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)set(cur%4+1)}},2600);
}
function story(){
 const x=$('#story');if(!x)return;
 x.innerHTML=`<div class="story"><div class="stk"><div class="sv">${ST.map((u,i)=>`<img class="si ${i?'':'on'}" src="${u}" alt="" loading="${i?'lazy':'eager'}">`).join('')}<div class="sn"><b id="sn">01</b><span>/ 04</span></div><div class="sp"><i style="width:25%"></i></div></div></div><div class="sbk">${[1,2,3,4].map(n=>`<article class="pb ${n==1?'on':''}"><img class="pm" src="${ST[n-1]}" alt="" loading="lazy"><span class="pn">0${n}</span><h3>${t('p'+n)}</h3><p>${t('p'+n+'b')}</p><ul class="chips">${t('c'+n).split('|').map((c,i)=>`<li style="--c:${i}">${c}</li>`).join('')}</ul></article>`).join('')}</div></div>`;
 const c=$('#cert');if(c)c.innerHTML=`<div class="seal" aria-hidden="true"><span>${t('trace')}</span></div><div class="ch0"><b>${t('cert')}</b><small>${t('sample')}</small></div>${[1,2,3,4,5].map(n=>`<div class="cl" style="--i:${n}"><span>${t('cr'+n)}</span><b>${t('crv'+n)}</b></div>`).join('')}<div class="sg0"><i></i><small>TracePoint Calibration</small></div>`;
}
function fu(){
 const f=$('.flow');if(f){const r=f.getBoundingClientRect(),vh=innerHeight;f.style.setProperty('--p',Math.max(0,Math.min(1,(vh*.62-r.top)/r.height)))}
 const S=$('.story');if(S){const bl=[...S.querySelectorAll('.pb')];let b=0,bd=1e9;bl.forEach((e,i)=>{const r=e.getBoundingClientRect(),d=Math.abs(r.top+r.height/2-innerHeight*.5);if(d<bd){bd=d;b=i}});
  if(S.dataset.a!=b){S.dataset.a=b;bl.forEach((e,i)=>e.classList.toggle('on',i==b));S.querySelectorAll('.si').forEach((e,i)=>e.classList.toggle('on',i==b));$('#sn').textContent='0'+(b+1);S.querySelector('.sp i').style.width=(b+1)*25+'%'}}
}
let ws=1;
function wiz(){
 const f=$('#wz');if(!f)return;
 const sel=new Set([...f.querySelectorAll('[name=scope]:checked')].map(i=>i.value));
 $('#ct').innerHTML=SC.map(([k,e,a])=>`<label class="ct"><input type="checkbox" name="scope" value="${e.n}" ${sel.has(e.n)?'checked':''}>${sv(IC[k])}<b>${nm(e,a).n}</b><em>✓</em></label>`).join('');
}
function step(n){
 const f=$('#wz');if(!f)return;const fwd=n>=ws;
 f.querySelectorAll('.pane').forEach(p=>{const on=+p.dataset.s==n;p.classList.toggle('act',on);if(on){p.classList.toggle('fwd',fwd);p.classList.toggle('bwd',!fwd)}});
 ws=n;const c=Math.min(n,3);
 f.querySelector('.wzl i').style.width=((c-1)/2*100)+'%';
 f.querySelectorAll('.wzp li').forEach((li,i)=>{li.classList.toggle('on',i+1<=c);li.classList.toggle('dn',i+1<c||n==4)});
 $('#bk').style.visibility=n==1||n==4?'hidden':'visible';
 $('#nx').style.display=n==4?'none':'';$('#nx').dataset.t=n==3?'send':'next';$('#nx').textContent=t(n==3?'send':'next');
}
function wizInit(){
 const f=$('#wz');if(!f||f.dataset.on)return;f.dataset.on=1;
 $('#nx').onclick=()=>{
  if(ws==1){if(!f.querySelector('[name=scope]:checked')){$('#e1').textContent=t('e1');return}$('#e1').textContent='';step(2)}
  else if(ws==2)step(3);
  else{for(const i of f.querySelectorAll('.pane[data-s="3"] [required]')){if(!i.checkValidity()){i.reportValidity();return}}
   const d=new FormData(f);const body=['name','company','email','phone','location','details'].map(k=>k+': '+d.get(k)).join('\n')+'\nscopes: '+d.getAll('scope').join(', ');
   location.href='mailto:info@awntracepoint.com?subject='+encodeURIComponent('Quote request – '+(d.get('company')||d.get('name')))+'&body='+encodeURIComponent(body);const w=$('#wab');if(w)w.href=WA+'?text='+encodeURIComponent(t('waMsg')+'\n'+body);step(4)}};
 $('#bk').onclick=()=>step(ws-1);
 f.addEventListener('change',()=>{$('#e1').textContent=''});
}
let flt='all',q='';
{const h=location.hash.slice(1);if(SC.some(s=>s[0]==h))flt=h}
function setFilter(k){flt=k;history.replaceState(null,'',k=='all'?location.pathname:'#'+k);renderScopes(true)}
function renderScopes(anim){
 const l=$('#scopeList');if(!l)return;
 const list=SC.filter(([k,e,a])=>{const d=nm(e,a);const hay=(d.n+' '+d.i+' '+d.d+' '+e.n+' '+e.i).toLowerCase();return(flt=='all'||flt==k)&&(!q||hay.includes(q))});
 $('#chips2').innerHTML=`<button class="ch ${flt=='all'?'on':''}" data-k="all"><span class="ca"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"/></svg></span>${t('all')}<em>${SC.length}</em></button>`+SC.map(([k,e,a])=>`<button class="ch ${flt==k?'on':''}" data-k="${k}"><img src="${th(IM[k])}" alt="">${nm(e,a).n}</button>`).join('');
 $('#chips2').onclick=e=>{const b=e.target.closest('.ch');if(b)setFilter(b.dataset.k)};
 $('#fm').textContent=`${t('show')} ${list.length} ${t('of')} ${SC.length}`;$('#fr').hidden=!(flt!='all'||q);
 l.innerHTML=list.length?list.map(([k,e,a],i)=>{const d=nm(e,a);return`<section class="row ${anim?'ent':''}" id="${k}" style="--i:${i}"><div class="wrap"><img src="${IM[k]}" alt="${d.n}" loading="lazy"><div><h2>${d.n}</h2><p class="lead">${d.d}</p><p class="ins">${d.i}</p><div class="w"><b>${t('work')}</b>${d.w}</div><a class="btn" href="contact.html">${t('quote')}${AR}</a></div></div></section>`}).join(''):`<div class="none"><b>${t('none')}</b><button class="btn" type="button" id="fr2">${t('clr')}</button></div>`;
 const r2=$('#fr2');if(r2)r2.onclick=()=>$('#fr').click();
 if(anim){const a=$('#chips2 .on');a&&a.scrollIntoView({inline:'center',block:'nearest',behavior:RM?'auto':'smooth'});const top=l.getBoundingClientRect().top+scrollY-170;if(scrollY>top)smooth(top)}
}
function scopeUI(){
 const s=$('#sq');if(!s)return;
 s.oninput=e=>{q=e.target.value.trim().toLowerCase();renderScopes(true)};
 $('#fr').onclick=()=>{flt='all';q='';s.value='';history.replaceState(null,'',location.pathname);renderScopes(true)};
 renderScopes(false);
}
function reveal(){
 document.querySelectorAll('.sh,.stc,.pc,.tile,.why>div,.split>*,.vc,.bn>*,.bs,.cinfo,#wz,.fcta .wrap,.fi>*,.fg>div,.cert,.cs>div:last-child,.fmeta').forEach((e,i)=>{if(e.dataset.done||e.classList.contains('rv'))return;if(RM){e.classList.add('seen');return}e.classList.add('rv');e.style.setProperty('--d',(i%4)*90+'ms');io.observe(e)});
}
function apply(){
 document.documentElement.lang=L;document.documentElement.dir=L=='ar'?'rtl':'ltr';shell();
 document.querySelectorAll('[data-t]').forEach(e=>e.textContent=t(e.dataset.t));
 document.querySelectorAll('[data-ph]').forEach(e=>e.placeholder=t(e.dataset.ph));
 const x=$('#tiles');if(x)x.innerHTML=SC.map(([k,e,a])=>{const d=nm(e,a);return`<a class="tile" href="scopes.html#${k}"><img src="${IM[k]}" alt="${d.n}" loading="lazy"><div><h3>${d.n}</h3><p>${d.i}</p><span>${t('view')} <i>→</i></span></div></a>`}).join('')+`<a class="tile q" href="contact.html"><h3>${t('quoteTile')}</h3><span>${t('quote')} <i>→</i></span></a>`;
 const nf=$('#nfc');if(nf)nf.innerHTML=SC.map(([k,e,a])=>`<a href="scopes.html#${k}"><img src="${th(IM[k])}" alt="">${nm(e,a).n}</a>`).join('');
 cards();story();wiz();wizInit();step(ws);scopeUI();
 const m=$('#marq');if(m){const one=SC.map(([k,e,a])=>`<span>${nm(e,a).n}</span><i></i>`).join('');m.innerHTML=`<div>${one+one}</div>`}
 reveal();
 document.querySelectorAll('[data-count]').forEach(b=>{if(RM)b.textContent=b.dataset.count});
 fu();
}
const io=new IntersectionObserver(es=>es.forEach(en=>{if(!en.isIntersecting)return;const el=en.target;el.classList.add('in','seen');io.unobserve(el);
 if(el.matches('.bs,.stc'))count(el.querySelector('b'));
 setTimeout(()=>{el.classList.remove('rv','in');el.style.removeProperty('--d');el.dataset.done=1},1500)}),{threshold:.14,rootMargin:'0px 0px -6% 0px'});
function count(b){const n=+b.dataset.count;let s=null;const f=ts=>{s=s||ts;const p=Math.min(1,(ts-s)/1500);b.textContent=Math.round(n*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)}
const pg=document.createElement('div');pg.className='prog';document.body.appendChild(pg);
let tk=0;addEventListener('scroll',()=>{if(tk)return;tk=requestAnimationFrame(()=>{tk=0;const d=document.documentElement,p=scrollY/Math.max(1,d.scrollHeight-innerHeight);pg.style.transform=`scaleX(${p})`;document.body.classList.toggle('sc',scrollY>20);const u=$('#up');if(u)u.style.setProperty('--r',p);fu()})},{passive:true});
document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a||a.target||e.metaKey||e.ctrlKey||e.shiftKey)return;const h=a.getAttribute('href');if(!h||/^(https?:|mailto:)/.test(h)||h[0]=='#')return;
 const[p,hh]=h.split('#');
 if(page=='scopes.html'&&p=='scopes.html'&&hh&&$('#scopeList')){e.preventDefault();document.body.classList.remove('menu-open');window.__ls&&__ls.start();setFilter(hh);return}
 if(RM)return;e.preventDefault();document.body.classList.add('out');setTimeout(()=>location.href=h,520)});
addEventListener('pageshow',()=>{document.body.classList.remove('out')});
document.addEventListener('pointermove',e=>{if(RM||e.pointerType!='mouse')return;const c=e.target.closest('.tile:not(.rv),.vc:not(.rv)');document.querySelectorAll('.tilt').forEach(o=>{if(o!==c){o.classList.remove('tilt');o.style.transform=''}});if(!c)return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.classList.add('tilt');c.style.transform=`perspective(900px) rotateX(${-y*7}deg) rotateY(${x*9}deg) translateY(-6px)`});
const vio=new IntersectionObserver(es=>es.forEach(en=>{const v=en.target;en.isIntersecting?v.play().catch(()=>{}):v.pause()}));
/* smooth scrolling (Lenis from CDN, falls back to native) */
try{if(typeof window.Lenis=='function'&&!RM){window.__ls=new window.Lenis({lerp:.09,wheelMultiplier:.95});const raf=ts=>{window.__ls.raf(ts);requestAnimationFrame(raf)};requestAnimationFrame(raf)}}catch(err){window.__ls=null}
function openVid(){let d=$('#vd');if(!d){d=document.createElement('dialog');d.id='vd';d.innerHTML=`<button class="vx" aria-label="${t('close')}">×</button><video controls playsinline preload="auto" poster="assets/video/p-explained.jpg"><source src="assets/video/v-explained.mp4" type="video/mp4"></video>`;document.body.appendChild(d);d.querySelector('.vx').onclick=()=>d.close();d.addEventListener('close',()=>{d.querySelector('video').pause();window.__ls&&__ls.start()});d.addEventListener('click',e=>{if(e.target==d)d.close()})}window.__ls&&__ls.stop();d.showModal();d.querySelector('video').play().catch(()=>{})}
document.addEventListener('click',e=>{if(e.target.closest('#playv,#playv2'))openVid()});
apply();document.querySelectorAll('video').forEach(v=>vio.observe(v));
/* loader */
(function(){const ld=$('#ld'),R=document.documentElement;if(!ld){R.classList.remove('ld-on');return}
 if(!R.classList.contains('ld-on')){ld.remove();return}
 window.__ls&&__ls.stop();
 if(L=='ar'){const w=$('.lw0');if(w)w.src='assets/logo/word-ar-light.png'}
 const lp=$('#lp'),bar=$('#lbar');let loaded=document.readyState=='complete';addEventListener('load',()=>loaded=true);const t0=performance.now();let off=false;
 const end=()=>{if(off)return;off=true;ld.classList.add('done');try{sessionStorage.tpL=1}catch(e){}setTimeout(()=>{ld.remove();R.classList.remove('ld-on');window.__ls&&__ls.start()},1000)};
 const tick=()=>{if(off)return;let v=Math.min((performance.now()-t0)/1600,1)*100;if(!loaded)v=Math.min(v,92);lp.textContent=Math.round(v);bar.style.transform=`scaleX(${v/100})`;v>=100?end():requestAnimationFrame(tick)};
 requestAnimationFrame(tick);setTimeout(end,6000)})();
})();
