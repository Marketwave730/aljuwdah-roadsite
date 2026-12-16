(() => {
const root = document.documentElement;
const $ = s => document.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const WA = '96892216313', MAIL = 'info@aljuwdahroad.com';
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (reduced) root.classList.add('rm');
const S = (en, ar) => ({ en, ar });
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const t = o => `<span data-ar="${esc(o.ar)}">${o.en}</span>`;
const ic = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const arr = '<span class="ar"><svg><use href="#i-ar"/></svg></span>';
const store = { get(k) { try { return localStorage.getItem(k) } catch (e) { return null } }, set(k, v) { try { localStorage.setItem(k, v) } catch (e) {} } };
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));

/* ---------------- content ---------------- */
const steps = [
 [S('Understand the need', 'فهم الاحتياج'), S('We listen to your requirements and define the scope and the nature of the site.', 'نستمع إلى متطلباتكم ونحدد نطاق الخدمة وطبيعة الموقع.')],
 [S('Survey and plan', 'المعاينة والتخطيط'), S('We inspect the site, then arrange the crew, equipment and schedule.', 'نعاين الموقع ثم نرتّب الفريق والمعدات والجدول الزمني.')],
 [S('Execute and follow up', 'التنفيذ والمتابعة'), S('We carry out the work to scope, safely, and report progress as we go.', 'ننفّذ الأعمال وفق النطاق وبأمان، ونبلغكم بالتقدم أولاً بأول.')],
 [S('Review and hand over', 'المراجعة والتسليم'), S('We check the finished work with you and close out every comment.', 'نراجع الأعمال المنجزة معكم ونغلق كل الملاحظات.')]
];
const sectors = [
 [S('Main contractors and developers', 'المقاولون الرئيسيون والمطورون العقاريون'), '<path d="M3 21h10M7 21V4M7 4l12 3M7 4L3 8M17 6.5V11M15 11h4v3h-4z"/>'],
 [S('Facility management companies', 'شركات إدارة المرافق'), '<rect x="5" y="3" width="14" height="18" rx="1"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M10 21v-4h4v4"/>'],
 [S('Offices, malls and commercial buildings', 'المكاتب والمجمعات والمباني التجارية'), '<path d="M3 9l2-5h14l2 5M4 9v11h16V9M3 9h18M9 20v-6h6v6"/>'],
 [S('Industrial sites and warehouses', 'المنشآت الصناعية والمستودعات'), '<path d="M3 21V10l5 3v-3l5 3V5h4v16zM3 21h18"/>'],
 [S('Residential towers and compounds', 'الأبراج والمجمعات السكنية'), '<path d="M3 11l6-5 6 5v9H3zM15 9l3-2 3 2v11h-6M7 20v-4h4v4"/>'],
 [S('Water and sewer network projects', 'مشاريع شبكات المياه والصرف'), '<path d="M3 8h6a3 3 0 0 1 3 3v2a3 3 0 0 0 3 3h6M3 5v6M21 13v6"/>']
];
const trust = [
 [S('CR 1326294', 'سجل تجاري 1326294'), S('Commercial registration in the Sultanate of Oman.', 'سجل تجاري في سلطنة عُمان.'), '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>'],
 [S('Riyada SME card', 'بطاقة ريادة'), S('Registered with the Riyada Authority for SMEs, valid to 25 May 2027.', 'مسجّلة لدى هيئة تنمية المؤسسات الصغيرة والمتوسطة (ريادة)، سارية حتى 25 مايو 2027.'), '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>'],
 [S('HSE and QA/QC', 'السلامة وضبط الجودة'), S('Dedicated health, safety and quality roles on every job.', 'مسؤولون مختصون بالصحة والسلامة وضبط الجودة في كل عمل.'), '<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>'],
 [S('Muscat Municipality', 'بلدية مسقط'), S('Work carried out to the approved rules and requirements.', 'أعمال تُنفّذ وفق الأنظمة والاشتراطات المعتمدة.'), '<path d="M4 21h16M6 21V10l6-5 6 5v11M10 21v-5h4v5"/>']
];
const faq = [
 [S('Do you offer annual maintenance contracts in Muscat?', 'هل تقدّمون عقود صيانة سنوية في مسقط؟'), S('Yes. We agree a fixed schedule of cleaning and maintenance visits for your building at a clear monthly cost, with a crew on call for breakdowns.', 'نعم. نتفق معكم على جدول ثابت لزيارات التنظيف والصيانة بتكلفة شهرية واضحة، مع فريق جاهز للأعطال الطارئة.')],
 [S('Can you clear a blocked sewer line without digging?', 'هل يمكنكم فتح خط صرف مسدود دون حفر؟'), S('In most cases, yes. We clear the blockage with high-pressure jetting, check the line with a CCTV camera, and repair damage with trenchless relining.', 'في أغلب الحالات نعم. نفتح الانسداد بالتسليك بضغط الماء، ونفحص الخط بالكاميرا، ونصلح التلف بالتبطين دون حفر.')],
 [S('Do you clean and disinfect water tanks?', 'هل تنظّفون خزانات المياه وتعقّمونها؟'), S('Yes. We clean and disinfect water tanks, sewage tanks and sump pits for residential, commercial and industrial buildings.', 'نعم. ننظّف ونعقّم خزانات المياه وخزانات الصرف وحفر التجميع للمباني السكنية والتجارية والصناعية.')],
 [S('Which areas of Oman do you cover?', 'ما المناطق التي تغطونها في عُمان؟'), S('We are based in Bousher, Muscat, and work across the governorates of Oman. Tell us your site location when you ask for a quote.', 'مقرّنا في بوشر، مسقط، ونعمل في مختلف محافظات السلطنة. أخبرنا بموقع العمل عند طلب عرض السعر.')],
 [S('How do I get a quotation?', 'كيف أحصل على عرض سعر؟'), S('Send the quote form, message us on WhatsApp, or email info@aljuwdahroad.com with your site details, and we reply with a clear quotation.', 'أرسل نموذج عرض السعر، أو راسلنا على واتساب، أو أرسل تفاصيل موقعك إلى info@aljuwdahroad.com، ونرد عليك بعرض سعر واضح.')]
];
const prj = [
 ['pj-dip', S('Pipe laying', 'مد الأنابيب'), 'Dubai Investment Park', S('Lowering of a 500 mm HDPE pipe', 'إنزال خط HDPE بقطر 500 مم'), S('Emarat filling station, DIP-2', 'محطة إمارات، DIP-2')],
 ['pj-futtaim', S('Pipe rectification', 'تصحيح الأنابيب'), 'Al Futtaim', S('300 mm UPVC irrigation pipe rectification', 'تصحيح خط ري UPVC بقطر 300 مم'), S('DFC', 'DFC')],
 ['pj-jetting', S('Jetting works', 'أعمال التسليك'), 'Emaar Community Management', S('Jetting of a blocked drain pipe, North Retail', 'تسليك خط صرف مسدود في North Retail'), S('DMT', 'DMT')],
 ['pj-drain', S('Drainage blockage removal', 'إزالة انسداد الصرف'), 'AG Facilities Solutions', S('Drainage network blockage removal', 'إزالة انسداد شبكة التصريف'), S('Dubai Hills Mall', 'دبي هيلز مول')]
];
const clients = ['Cosmos Piling', 'Emrill Services', 'Idama Facilities Management', 'Tecom', 'Dubai Community Management'];
const vals = [
 [S('Quality in every job', 'الجودة في كل عمل'), '<path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z"/>'],
 [S('On-time delivery', 'الالتزام بالمواعيد'), '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'],
 [S('Safety and responsibility', 'السلامة والمسؤولية'), '<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>'],
 [S('Respect and transparency', 'احترام العميل والشفافية'), '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'],
 [S('Teamwork', 'العمل بروح الفريق'), '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.6"/><path d="M16 14.2c2.9.3 5 2.6 5 5.8"/>']
];
const clean = [S('Office and commercial building cleaning', 'تنظيف المكاتب والمباني التجارية'), S('Facade and glass cleaning', 'تنظيف الواجهات والزجاج'), S('Floor, corridor and common area cleaning', 'تنظيف الأرضيات والممرات والمناطق المشتركة'), S('Deep cleaning and scheduled cleaning', 'التنظيف العميق والتنظيف الدوري'), S('Post-construction cleaning', 'تنظيف ما بعد البناء'), S('Water tank cleaning and disinfection', 'تنظيف خزانات المياه وتعقيمها'), S('Sewage tank and sump pit cleaning', 'تنظيف خزانات الصرف وحفر التجميع')];
const maint = [
 ['mt-paint', S('Civil maintenance', 'الصيانة المدنية'), S('Snag fixing, minor civil works, painting, repairs and finishing.', 'معالجة الملاحظات والأعمال المدنية البسيطة والدهان والإصلاح والتشطيب.')],
 ['mt-plumbing', S('Plumbing maintenance', 'صيانة السباكة'), S('Tracing and fixing leaks and faults, and sanitary installations.', 'متابعة وإصلاح التسريبات والأعطال وأعمال التركيبات الصحية.')],
 ['mt-electric', S('Electrical maintenance', 'الصيانة الكهربائية'), S('Electrical inspection and maintenance to safety requirements.', 'فحص وصيانة كهربائية وفق متطلبات السلامة.')],
 ['mt-tech', S('General maintenance', 'الصيانة العامة'), S('Day-to-day fault response that keeps facilities and buildings ready.', 'معالجة الأعطال اليومية والمحافظة على جاهزية المرافق والمباني.')]
];
const ways = [
 [S('Annual maintenance contracts', 'عقود الصيانة السنوية'), S('Scheduled visits and a fixed cleaning and maintenance plan at a clear monthly cost.', 'زيارات دورية وجدول ثابت للتنظيف والصيانة بتكلفة شهرية واضحة.'), '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M8 14l2 2 4-4"/>'],
 [S('Project works', 'أعمال بالمشروع'), S('A defined scope, such as laying a line or building a valve chamber, quoted on its own.', 'نطاق محدد، مثل مد خط أو إنشاء غرفة محابس، بعرض سعر مستقل.'), '<path d="M4 20h16M6 20V9l6-5 6 5v11M10 20v-5h4v5"/>'],
 [S('Subcontracting', 'مقاول باطن'), S('Pipeline or cleaning packages delivered within a main contractor\'s programme.', 'تنفيذ أعمال الأنابيب أو التنظيف ضمن برنامج المقاول الرئيسي.'), '<circle cx="8" cy="8" r="3"/><circle cx="16" cy="8" r="3"/><path d="M3 20c0-2.8 2.2-5 5-5h8c2.8 0 5 2.2 5 5"/>'],
 [S('Breakdown response', 'الاستجابة للأعطال'), S('A crew ready for jetting, leak detection and dewatering when faults strike.', 'فريق جاهز للتسليك وكشف التسربات ونزح المياه عند الأعطال المفاجئة.'), '<path d="M13 3L5 13h6l-1 8 8-10h-6z"/>']
];
const pipes = [
 ['pl-laying', S('Pipe laying and connection', 'مد الأنابيب وتوصيلها'), S('Precise surveying, trenching and bedding, then laying, jointing and pressure testing for a leak-free network.', 'مسح دقيق وحفر وتجهيز الفرشة، ثم مد الأنابيب ووصلها واختبارها بالضغط لشبكة خالية من التسرب.')],
 ['pl-valve', S('Valve and hydrant chambers', 'غرف المحابس وحنفيات الحريق'), S('Supply, installation and refurbishment of valve chambers, and new chambers for sewage, storm water and utilities.', 'توريد وتركيب وتأهيل غرف المحابس، وإنشاء غرف جديدة للصرف ومياه الأمطار والمرافق.')],
 ['pl-jetting', S('High-pressure sewer jetting', 'تسليك المجاري بضغط الماء'), S('Clearing blockages, grease and sediment from drain and sewer lines without damaging the pipes.', 'إزالة الانسدادات والدهون والرواسب من خطوط الصرف والمجاري دون إتلاف الأنابيب.')],
 ['pl-robotpipe', S('CCTV pipe inspection', 'فحص الأنابيب بالكاميرا'), S('Crawler robots and push-rod cameras record the condition of the line, so repairs are planned, not guessed.', 'روبوتات وكاميرات بقضيب دفع تسجّل حالة الخط، فيُخطَّط للإصلاح بدقة لا بالتخمين.')],
 ['pl-leak', S('Water leak detection', 'كشف تسربات المياه'), S('Pinpointing leaks with acoustic sensors, thermal imaging and pressure testing.', 'تحديد مواقع التسرب بدقة بالحساسات الصوتية والتصوير الحراري واختبارات الضغط.')],
 ['pl-reline', S('Trenchless pipe relining', 'تبطين الأنابيب دون حفر'), S('Renewing damaged pipes from the inside with a resin liner cured in place by UV light.', 'تجديد الأنابيب التالفة من الداخل ببطانة من الراتنج تتصلب في مكانها بالأشعة فوق البنفسجية.')]
];
const extra = [S('Interconnection works', 'أعمال الربط بين الشبكات'), S('Trenchless point repair', 'الإصلاح الموضعي دون حفر'), S('Lateral repair', 'إصلاح الوصلات الفرعية'), S('Water network disinfection and flushing', 'تعقيم وغسيل شبكات المياه'), S('Pipe repair and valve replacement', 'إصلاح الأنابيب واستبدال المحابس'), S('Sewage and drainage contracting', 'مقاولات الصرف الصحي والتصريف'), S('Water pipelines and stations', 'خطوط ومحطات المياه'), S('Water tank and sump pit cleaning', 'تنظيف خزانات المياه وحفر التجميع'), S('Safe sewage removal and disposal', 'نقل مياه الصرف والتخلص الآمن منها'), S('Plumbing and sanitary contracting', 'مقاولات السباكة والأعمال الصحية'), S('Dewatering and over-pumping', 'نزح المياه والضخ البديل'), S('GRP lining for tanks and pipes', 'تبطين الخزانات والأنابيب بالألياف الزجاجية'), S('Injection systems and construction joints', 'أنظمة الحقن ومعالجة فواصل الإنشاء'), S('Landscaping and irrigation networks', 'تنسيق الحدائق وشبكات الري'), S('Sewerage and storm water networks', 'شبكات الصرف الصحي ومياه الأمطار'), S('Strainer and water meter installation', 'تركيب المصافي وعدادات المياه'), S('Pipe plugging works', 'سدّ الأنابيب أثناء الصيانة'), S('Sewage treatment', 'معالجة مياه الصرف')];
const types = [['AC', S('Asbestos cement', 'أسبستوس إسمنتي')], ['MS', S('Mild steel', 'فولاذ طري')], ['GRP', S('Glass reinforced plastic', 'بلاستيك مقوّى بالألياف الزجاجية')], ['GRE', S('Glass reinforced epoxy', 'إيبوكسي مقوّى بالألياف الزجاجية')], ['PVC', S('Polyvinyl chloride', 'بولي فينيل كلورايد')], ['UPVC', S('Unplasticised PVC', 'PVC غير ملدّن')], ['HDPE', S('High-density polyethylene', 'بولي إيثيلين عالي الكثافة')], ['PPR', S('Polypropylene random', 'بولي بروبيلين')]];
const tech = [
 [S('Lateral repair', 'إصلاح الوصلات الفرعية'), S('Faster, longer-lasting repairs that disrupt operations far less than digging.', 'إصلاحات أسرع وأطول عمراً وأقل تعطيلاً للعمل من الحفر.')],
 [S('Pipe relining', 'تبطين الأنابيب'), S('A resin-coated liner is inserted into the existing pipe and hardens into a new pipe inside it, ideal for busy urban areas.', 'بطانة مشبعة بالراتنج تُدخل في الأنبوب القائم وتتصلب لتكوّن أنبوباً جديداً داخله، مثالية للمناطق المزدحمة.')],
 [S('BlueLight+ UV LED curing', 'المعالجة بالأشعة فوق البنفسجية BlueLight+'), S('UV LED curing of liners that speeds up sewer renovation.', 'معالجة البطانات بمصابيح LED فوق بنفسجية لتسريع تأهيل خطوط الصرف.')]
];
const logi = [
 [S('Site supply and delivery', 'التوريد والتوصيل للمواقع'), S('Pipes, fittings and building materials delivered when the programme needs them.', 'توصيل الأنابيب والقطع ومواد البناء إلى الموقع في الوقت الذي يحتاجه الجدول.'), '<path d="M3 7h11v9H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>'],
 [S('Equipment transport', 'نقل المعدات'), S('Moving machinery and site equipment safely between yards and sites.', 'نقل الآليات ومعدات المواقع بأمان بين الساحات والمواقع.'), '<path d="M2 17h20M4 17V9h7l3 4h5v4"/><circle cx="7" cy="19" r="1.6"/><circle cx="17" cy="19" r="1.6"/><path d="M11 9V5h3"/>'],
 [S('Water and wastewater tankers', 'صهاريج المياه والصرف'), S('Water supply for sites and facilities, and safe removal of wastewater.', 'توفير المياه للمواقع والمنشآت، ونقل مياه الصرف والتخلص الآمن منها.'), '<rect x="2" y="8" width="13" height="8" rx="4"/><path d="M15 11h4l2 3v2h-6"/><circle cx="6" cy="18" r="1.6"/><circle cx="17" cy="18" r="1.6"/>'],
 [S('Storage and staging', 'التخزين والتجهيز'), S('Short-term storage for materials and equipment close to the work.', 'تخزين مؤقت للمواد والمعدات بالقرب من مكان العمل.'), '<path d="M3 10l9-6 9 6v10H3z"/><path d="M7 20v-6h10v6M7 17h10"/>']
];
const equip = [
 ['eq-robot', S('CCTV crawler robot', 'روبوت فحص بالكاميرا'), S('Drives through mains and records the condition of every metre for a clear survey report.', 'يسير داخل الخطوط الرئيسية ويسجّل حالة كل متر في تقرير فحص واضح.')],
 ['eq-pushrod', S('Push-rod inspection camera', 'كاميرا فحص بقضيب دفع'), S('Inspects small drains and building laterals from a manhole or access point.', 'تفحص خطوط الصرف الصغيرة والوصلات الفرعية من غرفة التفتيش.')],
 ['eq-jetter', S('High-pressure jetting machine', 'ماكينة تسليك بضغط الماء'), S('Clears blockages, grease and sediment from sewer and drain lines.', 'تزيل الانسدادات والدهون والرواسب من خطوط الصرف والمجاري.')],
 ['eq-pump', S('Dewatering pump', 'مضخة نزح المياه'), S('Keeps trenches and chambers dry and over-pumps live lines during works.', 'تُبقي الخنادق والغرف جافة وتضخ التدفق أثناء العمل على الخطوط.')],
 ['eq-pressure', S('Pressure testing equipment', 'معدات اختبار الضغط'), S('Proves new and repaired lines are leak-free before hand-over.', 'تثبت أن الخطوط الجديدة والمُصلحة خالية من التسرب قبل التسليم.')],
 ['pl-leak', S('Leak detection equipment', 'أجهزة كشف التسربات'), S('Acoustic and thermal tools that locate hidden water leaks.', 'أدوات صوتية وحرارية تحدد مواقع تسربات المياه المخفية.')]
];
const eqmore = [S('Compactor', 'دكّاكة'), S('Drain cleaning machine', 'ماكينة تسليك المجاري'), S('Air purifiers', 'أجهزة تنقية الهواء'), S('Slurry pump', 'مضخة الطين'), S('Relining equipment', 'معدات التبطين'), S('Tanker trucks', 'شاحنات صهاريج')];

/* ---------------- render ---------------- */
const put = (sel, html) => $$(sel).forEach(el => { el.innerHTML = html });
const fr = (img, alt, cls = '') => `<figure class="fr ${cls}"><img src="img/${img}.jpg" alt="${esc(alt.en)}" data-alt-ar="${esc(alt.ar)}" loading="lazy"></figure>`;
put('#steps', steps.map(([h, p], i) => `<li data-r style="--i:${i}"><b>${i + 1}</b><h3>${t(h)}</h3><p>${t(p)}</p></li>`).join(''));
put('#sectors,[data-sectors]', sectors.map(([h, d], n) => `<li data-r style="--i:${n % 3}">${ic(d)}${t(h)}</li>`).join(''));
put('#trust,[data-trust]', trust.map(([h, p, d], n) => `<li data-r style="--i:${n}">${ic(d)}<b>${t(h)}</b><span>${t(p)}</span></li>`).join(''));
put('#faq', faq.map(([q, a], n) => `<details${n ? '' : ' open'}><summary>${t(q)}<i aria-hidden="true"></i></summary><p>${t(a)}</p></details>`).join(''));
put('#pj-home', prj.map(([i, ty, c, sc, loc]) => `<a class="pc" href="#projects"><img src="img/${i}.jpg" alt="${esc(sc.en)}" data-alt-ar="${esc(sc.ar)}" loading="lazy"><div><span class="lbl">${t(ty)}</span><h3>${c}</h3><p>${t(sc)}, ${t(loc)}</p></div></a>`).join(''));
put('#prj', prj.map(([i, ty, c, sc, loc]) => `<article class="pr">${fr(i, sc)}<div data-r><p class="lbl">${t(ty)}</p><h2>${c}</h2><dl><dt>${t(S('Client', 'العميل'))}</dt><dd>${c}</dd><dt>${t(S('Scope', 'نطاق العمل'))}</dt><dd>${t(sc)}</dd><dt>${t(S('Location', 'الموقع'))}</dt><dd>${t(loc)}</dd></dl></div></article>`).join(''));
const cl = clients.map(c => `<span>${c}</span>`).join('');
put('#clients', cl + cl);
put('#vals', vals.map(([h, d], n) => `<li data-r style="--i:${n}">${ic(d)}${t(h)}</li>`).join(''));
put('#clean', clean.map((o, n) => `<li data-r style="--i:${n}">${t(o)}</li>`).join(''));
put('#maint', maint.map(([i, h, p], n) => `<article class="card" data-r style="--i:${n}">${fr(i, h)}<h3>${t(h)}</h3><p>${t(p)}</p></article>`).join(''));
put('#ways', ways.map(([h, p, d], n) => `<article class="way" data-r style="--i:${n}">${ic(d)}<h3>${t(h)}</h3><p>${t(p)}</p></article>`).join(''));
put('#logi', logi.map(([h, p, d], n) => `<article class="way" data-r style="--i:${n}">${ic(d)}<h3>${t(h)}</h3><p>${t(p)}</p></article>`).join(''));
put('#pipes', pipes.map(([i, h, p], n) => `<li data-n="${n}">${fr(i, h)}<h3>${t(h)}</h3><p>${t(p)}</p></li>`).join(''));
put('#sy-media', pipes.map(([i], n) => `<img src="img/${i}.jpg" alt="" data-n="${n}"${n ? '' : ' class="on"'}>`).join(''));
put('#extra', extra.map((o, n) => `<li data-r style="--i:${n % 3}">${t(o)}</li>`).join(''));
put('#types', types.map(([c, o], n) => `<li data-r style="--i:${n % 4}"><b>${c}</b>${t(o)}</li>`).join(''));
put('#tech', tech.map(([h, p], n) => `<div data-r style="--i:${n}"><h3>${t(h)}</h3><p>${t(p)}</p></div>`).join(''));
put('#equip', equip.map(([i, h, p], n) => `<article class="card" data-r style="--i:${n % 3}">${fr(i, h)}<h3>${t(h)}</h3><p>${t(p)}</p></article>`).join(''));
put('#eqmore', eqmore.map(o => `<li>${t(o)}</li>`).join(''));
const ctaHTML = `<section class="cta" data-prog><div class="wrap cta-g"><div>
 <p class="lbl" data-ar="اطلب عرض سعر">Request a quote</p>
 <h2 class="h2" style="margin-top:14px" data-ar="أخبرنا عن موقعك">Tell us about your site</h2>
 <p data-ar="نرد عليك بعرض سعر واضح. اتصل بنا أو راسلنا على واتساب أو أرسل النموذج.">We'll come back with a clear quotation. Call us, message us on WhatsApp or send the form.</p>
 <div class="ctas"><a class="btn amber" href="#contact"><span data-ar="اطلب عرض سعر">Request a quote</span>${arr}</a><a class="btn ghost" href="https://wa.me/${WA}" target="_blank" rel="noopener"><svg class="ic"><use href="#i-wa"/></svg><span data-ar="واتساب">WhatsApp</span></a></div>
 <p class="cc"><span dir="ltr">+968 9221 6313</span><span dir="ltr">${MAIL}</span></p>
 </div><svg class="cta-mk" viewBox="0 0 260 220" aria-hidden="true"><path class="dp" pathLength="1" d="M34 120l64 64L226 40"/><path class="dd" d="M34 120l64 64L226 40"/></svg></div></section>`;
$$('[data-cta]').forEach(el => { el.outerHTML = ctaHTML });

/* ---------------- language ---------------- */
let lang = 'en', view = null;
const lbtn = $('#lang'), metaD = $('meta[name="description"]');
function setMeta() {
 if (!view) return;
 const ar = lang === 'ar';
 document.title = (ar ? view.dataset.tAr : view.dataset.t) || document.title;
 metaD.setAttribute('content', (ar ? view.dataset.dAr : view.dataset.d) || '');
}
function setLang(l) {
 lang = l; root.lang = l; root.dir = l === 'ar' ? 'rtl' : 'ltr';
 for (const el of $$('[data-ar]')) { if (el.dataset.en === undefined) el.dataset.en = el.innerHTML; el.innerHTML = l === 'ar' ? el.dataset.ar : el.dataset.en }
 for (const el of $$('[data-alt-ar]')) { if (el.dataset.altEn === undefined) el.dataset.altEn = el.alt; el.alt = l === 'ar' ? el.dataset.altAr : el.dataset.altEn }
 for (const el of $$('[data-ph-ar]')) { if (el.dataset.phEn === undefined) el.dataset.phEn = el.placeholder; el.placeholder = l === 'ar' ? el.dataset.phAr : el.dataset.phEn }
 for (const el of $$('[data-label-ar]')) { if (el.dataset.labelEn === undefined) el.dataset.labelEn = el.label; el.label = l === 'ar' ? el.dataset.labelAr : el.dataset.labelEn }
 lbtn.lang = l === 'ar' ? 'en' : 'ar';
 store.set('ajr-lang', l);
 setMeta(); buildMsg();
 if (window.FLY && view && view.dataset.view === 'home') FLY.resize();
 layout(); tick(true);
}
lbtn.addEventListener('click', () => setLang(lang === 'ar' ? 'en' : 'ar'));

/* ---------------- reveal ---------------- */
const io = new IntersectionObserver(es => es.forEach(e => {
 if (!e.isIntersecting) return;
 const el = e.target; el.classList.add('on'); io.unobserve(el);
 if (el.dataset.count !== undefined) count(el);
 $$('[data-count]', el).forEach(count);
}), { rootMargin: '0px 0px -8% 0px', threshold: .08 });
function count(el) {
 if (el.dataset.done) return; el.dataset.done = 1;
 const to = +el.dataset.count; if (reduced) { el.textContent = to; return }
 const t0 = performance.now();
 const f = now => { const k = clamp((now - t0) / 1400, 0, 1); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(f) };
 requestAnimationFrame(f);
}
function observe(scope) { $$('[data-r],.fr', scope).forEach(el => { if (reduced) el.classList.add('on'); else io.observe(el) }) }

/* pipeline scrollytelling */
const syIO = new IntersectionObserver(es => es.forEach(e => {
 if (!e.isIntersecting) return;
 const n = e.target.dataset.n;
 $$('#pipes li').forEach(li => li.classList.toggle('on', li.dataset.n === n));
 $$('#sy-media img').forEach(im => im.classList.toggle('on', im.dataset.n === n));
}), { rootMargin: '-45% 0px -45% 0px' });
$$('#pipes li').forEach(li => syIO.observe(li));

/* ---------------- scroll-driven pieces ---------------- */
const hd = $('#hd'), pjx = $('#pjx'), pjt = $('#pjx-t'), pjb = $('#pjx-bar');
let vh = innerHeight, vw = innerWidth, pjW = 0;
function layout() {
 vh = innerHeight; vw = innerWidth;
 const wide = vw > 900 && !reduced;
 $$('.chap').forEach(c => { c.style.top = wide ? Math.min(0, vh - c.offsetHeight) + 'px' : '' });
 if (pjx && pjt) {
  pjt.style.transform = '';
  pjW = Math.max(0, pjt.scrollWidth - vw);
  pjx.style.height = wide ? (pjW + vh) + 'px' : '';
 }
}
function tick(force) {
 const y = scrollY;
 hd.classList.toggle('solid', y > 40 || !$('#menu').hidden);
 if (!view) return;
 $$('[data-prog]', view).forEach(el => {
  const r = el.getBoundingClientRect(); if (r.bottom < -50 || r.top > vh + 50) return;
  el.style.setProperty('--p', clamp((vh * .9 - r.top) / (vh * .7 + r.height * .3), 0, 1).toFixed(3));
 });
 const st = $('.steps', view);
 if (st) { const r = st.getBoundingClientRect(); const p = clamp((vh * .75 - r.top) / (r.height + vh * .2), 0, 1); st.style.setProperty('--p', p.toFixed(3)); $$('li', st).forEach((li, i, a) => li.classList.toggle('lit', p >= i / (a.length - 1) - .02)) }
 if (view.dataset.view === 'home') {
  $$('.chap').forEach(c => { const r = c.getBoundingClientRect(); c.style.setProperty('--e', clamp(1 - r.top / vh, 0, 1).toFixed(3)) });
  if (pjx && vw > 900 && !reduced) {
   const r = pjx.getBoundingClientRect(); const p = clamp(-r.top / Math.max(1, pjx.offsetHeight - vh), 0, 1);
   pjt.style.transform = `translateX(${(p * pjW * (lang === 'ar' ? 1 : -1)).toFixed(1)}px)`;
   pjb.parentNode.style.setProperty('--p', p.toFixed(3));
  }
 }
}
let ticking = false;
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { ticking = false; tick() }) } }, { passive: true });
addEventListener('resize', () => { layout(); tick(true) });
addEventListener('load', () => { layout(); tick(true) });

/* ---------------- router ---------------- */
const views = $$('.view'), names = views.map(v => v.dataset.view);
const wipe = $('#wipe');
let pendingSvc = null, pendingLoc = null;
function apply(name, first) {
 views.forEach(v => { v.hidden = v.dataset.view !== name });
 view = views.find(v => v.dataset.view === name);
 $$('.nav a').forEach(a => { if (a.getAttribute('href') === '#' + name) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current') });
 if (window.FLY) FLY.setVisible(name === 'home');
 scrollTo(0, 0);
 setMeta(); observe(view); layout(); tick(true);
 if (name === 'contact') {
  if (pendingSvc) { const s = $('#f-sv'); const o = [...s.options].find(o => o.value === pendingSvc); if (o) s.value = pendingSvc }
  if (pendingLoc) $('#f-lc').value = pendingLoc;
  if (pendingSvc || pendingLoc) { buildMsg(); setTimeout(() => $('#f-nm').focus({ preventScroll: true }), first ? 0 : 500) }
  pendingSvc = pendingLoc = null;
 }
 if (!first) { const h = $('h1', view); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }) } }
}
function route(first) {
 const h = location.hash.slice(1) || 'home';
 if (!names.includes(h)) { if (first) apply('home', true); return }
 if (view && view.dataset.view === h) return;
 closeMenu();
 if (first || reduced) { apply(h, first); return }
 wipe.className = 'wipe in';
 setTimeout(() => { apply(h); wipe.className = 'wipe in out'; setTimeout(() => { wipe.className = 'wipe' }, 520) }, 430);
}
addEventListener('hashchange', () => route(false));
document.addEventListener('click', e => {
 const a = e.target.closest('a[data-svc]'); if (a) pendingSvc = a.dataset.svc;
 const h = e.target.closest('a[href="#home"]');
 if (h && view && view.dataset.view === 'home') { e.preventDefault(); scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' }); closeMenu() }
});

/* menu */
const burger = $('#burger'), menu = $('#menu');
function closeMenu() { menu.hidden = true; burger.setAttribute('aria-expanded', 'false'); document.body.style.overflow = '' }
burger.addEventListener('click', () => { const open = menu.hidden; menu.hidden = !open; burger.setAttribute('aria-expanded', String(open)); document.body.style.overflow = open ? 'hidden' : ''; tick() });
menu.addEventListener('click', e => { if (e.target.closest('a')) closeMenu() });
addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) { closeMenu(); burger.focus() } });

/* notes */
const nt = $('#notes-t');
const setNotes = on => { root.classList.toggle('notes', on); nt.setAttribute('aria-pressed', on); store.set('ajr-notes', on ? '1' : '0') };
nt.addEventListener('click', () => setNotes(!root.classList.contains('notes')));

/* ---------------- quote form ---------------- */
const F = id => $('#' + id);
const L = { en: { h: 'Quotation request', co: 'Company', nm: 'Contact', ph: 'Phone', em: 'Email', sv: 'Service', lc: 'Location', dt: 'Details', sub: 'Quotation request' }, ar: { h: 'طلب عرض سعر', co: 'الشركة', nm: 'المسؤول', ph: 'الهاتف', em: 'الإيميل', sv: 'الخدمة', lc: 'الموقع', dt: 'التفاصيل', sub: 'طلب عرض سعر' } };
function buildMsg() {
 const l = L[lang], sv = F('f-sv'), svT = sv.options[sv.selectedIndex].textContent.trim();
 const rows = [[l.co, F('f-co').value], [l.nm, F('f-nm').value], [l.ph, F('f-ph').value], [l.em, F('f-em').value], [l.sv, svT], [l.lc, F('f-lc').value], [l.dt, F('f-dt').value]].filter(r => r[1].trim()).map(([k, v]) => `${k}: ${v.trim()}`);
 const msg = `${l.h}\n\n${rows.join('\n')}`;
 F('s-wa').href = `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;
 F('s-ml').href = `mailto:${MAIL}?subject=${encodeURIComponent(l.sub + ': ' + svT)}&body=${encodeURIComponent(msg)}`;
}
$$('#qf input,#qf select,#qf textarea').forEach(el => el.addEventListener('input', () => { buildMsg(); if (el.getAttribute('aria-invalid') === 'true' && el.value.trim()) { el.removeAttribute('aria-invalid'); if (!$('#qf [aria-invalid=true]')) F('f-err').hidden = true } }));
F('f-sv').addEventListener('change', buildMsg);
['s-wa', 's-ml'].forEach(id => F(id).addEventListener('click', e => {
 const miss = ['f-nm', 'f-ph'].filter(i => !F(i).value.trim());
 ['f-nm', 'f-ph'].forEach(i => { if (miss.includes(i)) F(i).setAttribute('aria-invalid', 'true'); else F(i).removeAttribute('aria-invalid') });
 if (miss.length) { e.preventDefault(); F('f-err').hidden = false; F(miss[0]).focus(); return }
 F('f-err').hidden = true; buildMsg();
}));
$('#qf').addEventListener('submit', e => e.preventDefault());
const qq = $('#qq');
if (qq) qq.addEventListener('submit', e => {
 e.preventDefault();
 pendingSvc = F('qq-sv').value; pendingLoc = F('qq-lc').value.trim() || null;
 if (location.hash === '#contact') route(false); else location.hash = 'contact';
});

/* ---------------- start ---------------- */
setLang(store.get('ajr-lang') === 'ar' ? 'ar' : 'en');
setNotes(store.get('ajr-notes') === '1');
route(true);
})();
