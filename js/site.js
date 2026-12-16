(() => {
const root = document.documentElement;
const $ = (s, el = document) => el.querySelector(s);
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
const vals = [
 [S('Quality in every job', 'الجودة في كل عمل'), '<path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.3 9.3l6.1-.7z"/>'],
 [S('On-time delivery', 'الالتزام بالمواعيد'), '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'],
 [S('Safety and responsibility', 'السلامة والمسؤولية'), '<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>'],
 [S('Respect and transparency', 'احترام العميل والشفافية'), '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'],
 [S('Integrity', 'النزاهة'), '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.7 2.7L16.5 9"/>'],
 [S('Customer service', 'خدمة العملاء'), '<path d="M4 13a8 8 0 0 1 16 0v4a2 2 0 0 1-2 2h-2v-6h4M4 13v4a2 2 0 0 0 2 2h2v-6H4"/>'],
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
const logi = [
 [S('Site supply and delivery', 'التوريد والتوصيل للمواقع'), S('Pipes, fittings and building materials delivered when the programme needs them.', 'توصيل الأنابيب والقطع ومواد البناء إلى الموقع في الوقت الذي يحتاجه الجدول.'), '<path d="M3 7h11v9H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>'],
 [S('Equipment transport', 'نقل المعدات'), S('Moving machinery and site equipment safely between yards and sites.', 'نقل الآليات ومعدات المواقع بأمان بين الساحات والمواقع.'), '<path d="M2 17h20M4 17V9h7l3 4h5v4"/><circle cx="7" cy="19" r="1.6"/><circle cx="17" cy="19" r="1.6"/><path d="M11 9V5h3"/>'],
 [S('Water and wastewater tankers', 'صهاريج المياه والصرف'), S('Water supply for sites and facilities, and safe removal of wastewater.', 'توفير المياه للمواقع والمنشآت، ونقل مياه الصرف والتخلص الآمن منها.'), '<rect x="2" y="8" width="13" height="8" rx="4"/><path d="M15 11h4l2 3v2h-6"/><circle cx="6" cy="18" r="1.6"/><circle cx="17" cy="18" r="1.6"/>'],
 [S('Storage and staging', 'التخزين والتجهيز'), S('Short-term storage for materials and equipment close to the work.', 'تخزين مؤقت للمواد والمعدات بالقرب من مكان العمل.'), '<path d="M3 10l9-6 9 6v10H3z"/><path d="M7 20v-6h10v6M7 17h10"/>']
];

/* ---------------- photo galleries, projects and documents (from the company profiles) ---------------- */
const GN = (k, n, skip = []) => Array.from({ length: n }, (_, i) => `g-${k}-${i + 1}`).filter(x => !skip.includes(x));
const GAL = {
 c1a: ['fc-facade', 'mt-tech', 'fc-floor', 'mt-paint', 'mt-electric', 'mt-plumbing'],
 c1b: ['fc-floor', 'mt-plumbing', 'mt-electric', 'fc-facade'],
 c1c: ['mt-tech', 'mt-paint', 'fc-floor', 'mt-electric'],
 c2a: ['g-hdpe-2', 'g-vlv-2', 'g-jet-1', 'g-swr-3', 'g-chm-2', 'g-uv-5', 'g-leak-4'],
 c2b: ['g-swr-4', 'g-rel-2', 'g-plug-1', 'g-vlv-4', 'g-hdpe-4'],
 c2c: ['g-ab-3', 'g-lat-1', 'g-jet-4', 'g-uv-7'],
 c3a: ['g-ab-1', 'g-hdpe-2', 'g-ab-2', 'g-hdpe-1', 'g-swr-3'],
 c3b: ['g-hdpe-3', 'g-ab-4', 'g-vlv-1', 'g-ab-1'],
 c3c: ['eq-pump', 'eq-slurry', 'eq-compactor'],
 c4a: ['eq-robot', 'eq-jetter', 'eq-bluelight', 'eq-pushrod', 'eq-leak', 'eq-pressure'],
 c4b: ['eq-pump', 'eq-drain', 'eq-reline1', 'eq-slurry'],
 c4c: ['eq-air', 'eq-compactor', 'eq-reline2'],
 about: ['team', 'g-ct-1', 'g-ct-3', 'g-ab-2', 'g-ct-2'],
 clean: ['fc-facade', 'fc-floor', 'mt-tech', 'mt-paint', 'mt-electric', 'mt-plumbing'],
 cleanA: ['fc-floor', 'mt-paint', 'fc-facade', 'mt-electric'],
 cleanB: ['fc-facade', 'mt-plumbing', 'mt-tech'],
 pipe: ['g-vlv-2', 'g-hdpe-2', 'g-chm-2', 'g-swr-3', 'g-jet-1', 'g-uv-6'],
 logi: ['g-ab-1', 'g-hdpe-2', 'g-ab-2', 'g-hdpe-1', 'g-swr-3'],
 equip: ['eq-robot', 'eq-jetter', 'eq-bluelight', 'eq-pump', 'eq-leak'],
 t1: ['g-lat-6', 'g-lat-8', 'g-lat-1', 'g-lat-2'],
 t2: ['g-rel-5', 'g-rel-6', 'g-rel-7', 'g-rel-2'],
 t3: ['g-uv-5', 'g-uv-2', 'g-uv-1', 'g-uv-3'],
 t4: ['g-uv-6', 'g-uv-7', 'g-uv-8', 'g-uv-9']
};
const svc = [
 ['hdpe', S('HDPE pipe laying', 'مد أنابيب HDPE'), S('Surveying, trenching and bedding, then laying, jointing and pressure testing water, sewer, drainage and gas lines for a leak-free network.', 'مسح وحفر وتجهيز الفرشة، ثم مد الأنابيب ووصلها واختبارها بالضغط لخطوط المياه والصرف والتصريف والغاز، لشبكة خالية من التسرب.'), GN('hdpe', 4)],
 ['chm', S('New chambers (civil work)', 'إنشاء غرف جديدة (أعمال مدنية)'), S('Design, construction and installation of new chambers for sewage, storm water and utilities, from excavation to final testing.', 'تصميم وإنشاء وتركيب غرف جديدة للصرف ومياه الأمطار والمرافق، من الحفر حتى الاختبار النهائي.'), GN('chm', 4)],
 ['vlv', S('Valve chamber supply and refurbishment', 'توريد وتأهيل غرف المحابس'), S('Supply, installation and refurbishment of valve chambers that extend service life and keep the network performing.', 'توريد وتركيب وتأهيل غرف المحابس لإطالة عمرها والحفاظ على أداء الشبكة.'), GN('vlv', 4)],
 ['swr', S('Sewer pipe repair', 'إصلاح خطوط الصرف'), S('Diagnosing and repairing leaks, cracks, blockages and collapses, by excavation or with trenchless methods.', 'تشخيص وإصلاح التسربات والتشققات والانسدادات والانهيارات، بالحفر أو دون حفر.'), GN('swr', 4)],
 ['jet', S('Jetting to clear blockages', 'التسليك بضغط الماء لإزالة الانسداد'), S('High-pressure water jetting removes debris, grease and sediment from drains and sewers without damaging the pipe.', 'التسليك بضغط الماء العالي يزيل المخلفات والدهون والرواسب من خطوط الصرف دون إتلاف الأنبوب.'), GN('jet', 4)],
 ['leak', S('Leak detection', 'كشف التسربات'), S('Acoustic sensors, thermal imaging and pressure testing locate hidden leaks in water, sewer, gas and HVAC systems.', 'حساسات صوتية وتصوير حراري واختبارات ضغط تحدد التسربات المخفية في شبكات المياه والصرف والغاز والتكييف.'), GN('leak', 4)],
 ['plug', S('Pipe plugging', 'سدّ الأنابيب'), S('Inflatable plugs isolate sections of a line safely during maintenance, cleaning and hydro-jetting.', 'سدادات قابلة للنفخ تعزل أجزاء الخط بأمان أثناء الصيانة والتنظيف والتسليك.'), GN('plug', 4)],
 ['lat', S('Lateral repair', 'إصلاح الوصلات الفرعية'), S('Lateral connections repaired from inside the main line, faster and with far less disruption than digging.', 'إصلاح الوصلات الفرعية من داخل الخط الرئيسي، أسرع وبتعطيل أقل بكثير من الحفر.'), ['g-lat-3', 'g-lat-1', 'g-lat-2', 'g-lat-4', 'g-lat-6', 'g-lat-8']],
 ['rel', S('Pipe relining', 'تبطين الأنابيب'), S('A resin-coated liner is inserted into the old pipe and hardens into a new pipe inside it, with no excavation.', 'بطانة مشبعة بالراتنج تُدخل في الأنبوب القديم وتتصلب لتصبح أنبوباً جديداً داخله، دون حفر.'), GN('rel', 7)],
 ['uv', S('BlueLight+ UV LED curing', 'المعالجة بتقنية BlueLight+'), S('UV LED curing of liners from DN100 to DN300 at 0.2 to 1.0 metres a minute, up to six times more efficient on site.', 'معالجة البطانات بمصابيح UV LED لأقطار من DN100 إلى DN300 بسرعة 0.2 إلى 1.0 متر في الدقيقة، بكفاءة أعلى حتى 6 مرات في الموقع.'), GN('uv', 9)]
];
const TY = { inst: S('Pipe installation', 'تركيب الأنابيب'), lay: S('Pipe laying', 'مد الأنابيب'), rect: S('Pipe rectification', 'تصحيح الأنابيب'), jet: S('Jetting works', 'أعمال التسليك'), drain: S('Drainage blockage removal', 'إزالة انسداد الصرف') };
const prj = [
 ['emaar', 'jet', 'Emaar Community Management', S('Jetting of a blocked drain pipe, North Retail', 'تسليك خط صرف مسدود في North Retail'), S('DMT, Dubai', 'DMT، دبي')],
 ['dip500', 'lay', 'Dubai Investment Park', S('Lowering of a 500 mm HDPE pipe', 'إنزال خط HDPE بقطر 500 مم'), S('Emarat filling station, DIP-2, Dubai', 'محطة إمارات، DIP-2، دبي')],
 ['agfs', 'drain', 'AG Facilities Solutions', S('Drainage network blockage removal', 'إزالة انسداد شبكة التصريف'), S('Dubai Hills Mall, Dubai', 'دبي هيلز مول، دبي')],
 ['futtaim', 'rect', 'Al Futtaim', S('300 mm UPVC irrigation pipe rectification', 'تصحيح خط ري UPVC بقطر 300 مم'), S('DFC, Dubai', 'DFC، دبي')],
 ['dcm', 'jet', 'Dubai Community Management', S('Jetting and flushing of a 500 mm sewage pipeline', 'تسليك وغسيل خط صرف بقطر 500 مم'), S('Jebel Ali Industrial, Dubai', 'جبل علي الصناعية، دبي')],
 ['cosmos', 'inst', 'Cosmos Piling LLC', S('Supply and installation of a 200 mm UPVC pipe', 'توريد وتركيب خط UPVC بقطر 200 مم'), S('Al Quoz, Dubai', 'القوز، دبي')],
 ['idama', 'rect', 'Idama Facilities Management Solutions', S('250 mm HDPE irrigation pipe rectification', 'تصحيح خط ري HDPE بقطر 250 مم'), S('Arjan, Dubai', 'أرجان، دبي')],
 ['tecom', 'jet', 'Tecom', S('Sewage network jetting and flushing for canteens', 'تسليك وغسيل شبكة الصرف للمطاعم'), S('DIC, LV-2, Dubai', 'DIC، LV-2، دبي')],
 ['dip315', 'lay', 'Dubai Investment Park', S('Laying of a 315 mm HDPE pipe', 'مد خط HDPE بقطر 315 مم'), S('DIP, Dubai', 'DIP، دبي')],
 ['emrill', 'rect', 'Emrill Services LLC', S('160 mm AC irrigation pipe rectification', 'تصحيح خط ري AC بقطر 160 مم'), S('Gardens near Bldg. 48, Dubai', 'الحدائق قرب المبنى 48، دبي')],
 ['dip200', 'rect', 'Dubai Investment Park', S('200 mm irrigation pipe rectification', 'تصحيح خط ري بقطر 200 مم'), S('DIP 1, Dubai', 'DIP 1، دبي')]
];
const clients = [...new Set(prj.map(p => p[2]))];
const equip = [
 ['eq-robot', S('CCTV camera robot', 'روبوت فحص بالكاميرا'), S('Drives through mains and records the condition of every metre for a clear survey report.', 'يسير داخل الخطوط الرئيسية ويسجّل حالة كل متر في تقرير فحص واضح.')],
 ['eq-pushrod', S('CCTV push-rod camera', 'كاميرا فحص بقضيب دفع'), S('Inspects small drains and building laterals from a manhole or access point.', 'تفحص خطوط الصرف الصغيرة والوصلات الفرعية من غرفة التفتيش.')],
 ['eq-jetter', S('Jetting machine', 'ماكينة تسليك بضغط الماء'), S('Clears blockages, grease and sediment from sewer and drain lines.', 'تزيل الانسدادات والدهون والرواسب من خطوط الصرف والمجاري.')],
 ['eq-drain', S('Drain cleaning machine', 'ماكينة تسليك المجاري'), S('A mobile unit for routine drain cleaning in buildings and compounds.', 'وحدة متنقلة لتنظيف خطوط الصرف في المباني والمجمعات.')],
 ['eq-pump', S('Dewatering pump', 'مضخة نزح المياه'), S('Keeps trenches and chambers dry and over-pumps live lines during works.', 'تُبقي الخنادق والغرف جافة وتضخ التدفق أثناء العمل على الخطوط.')],
 ['eq-slurry', S('Slurry pump', 'مضخة الطين'), S('Moves sludge and heavy water out of pits, tanks and excavations.', 'تنقل الطين والمياه الثقيلة من الحفر والخزانات ومواقع الحفر.')],
 ['eq-pressure', S('Pressure testing equipment', 'معدات اختبار الضغط'), S('Proves new and repaired lines are leak-free before hand-over.', 'تثبت أن الخطوط الجديدة والمُصلحة خالية من التسرب قبل التسليم.')],
 ['eq-leak', S('Leak detection machine', 'جهاز كشف التسربات'), S('Acoustic detection that pinpoints hidden water leaks.', 'كشف صوتي يحدد مواقع تسربات المياه المخفية بدقة.')],
 ['eq-bluelight', S('BlueLight+ UV LED curing unit', 'وحدة المعالجة BlueLight+'), S('Cures liners inside the pipe with UV LED light for trenchless renovation.', 'تعالج البطانات داخل الأنبوب بضوء UV LED لتأهيل الخطوط دون حفر.')],
 ['eq-reline1', S('Relining equipment', 'معدات التبطين'), S('Packers, tools and fittings for lateral and point repairs from inside the pipe.', 'أدوات وقطع للإصلاح الموضعي والوصلات الفرعية من داخل الأنبوب.')],
 ['eq-compactor', S('Compactor', 'دكّاكة'), S('Compacts backfill and bedding around new pipes and chambers.', 'تدكّ الردم والفرشة حول الأنابيب والغرف الجديدة.')],
 ['eq-air', S('Air purifier', 'جهاز تنقية الهواء'), S('Ventilates confined spaces such as chambers and tanks for safe work.', 'يهوّي الأماكن المغلقة مثل الغرف والخزانات لعمل آمن.')]
];
const tech = [
 ['t1', S('Lateral repairs', 'إصلاح الوصلات الفرعية'), S('Faster, longer-lasting repairs that disrupt operations far less than digging.', 'إصلاحات أسرع وأطول عمراً وأقل تعطيلاً للعمل من الحفر.')],
 ['t2', S('Pipe relining', 'تبطين الأنابيب'), S('A resin liner hardens into a new pipe inside the old one, ideal for busy urban areas.', 'بطانة من الراتنج تتصلب لتصبح أنبوباً جديداً داخل القديم، مثالية للمناطق المزدحمة.')],
 ['t3', S('BlueLight+', 'BlueLight+'), S('UV LED curing that speeds up sewer renovation and lifts on-site efficiency.', 'معالجة بمصابيح UV LED تسرّع تأهيل خطوط الصرف وترفع كفاءة العمل في الموقع.')],
 ['t4', S('UV lining', 'التبطين بالأشعة فوق البنفسجية'), S('Liners cured in place by UV light, with the road, garden or pavement left as it is.', 'بطانات تتصلب في مكانها بالأشعة فوق البنفسجية، ويبقى الطريق أو الحديقة أو الرصيف كما هو.')]
];
const docs = [
 ['cr', S('Commercial registration', 'السجل التجاري'), S('CR No. 1326294, Sultanate of Oman', 'سجل تجاري رقم 1326294، سلطنة عُمان'), null],
 ['riyada', S('Riyada SME card', 'بطاقة ريادة'), S('SMEs Development Authority, valid to 25 May 2027', 'هيئة تنمية المؤسسات الصغيرة والمتوسطة، سارية حتى 25 مايو 2027'), 'doc-riyada'],
 ['cert', S('Training certificate', 'شهادة تدريبية'), S('Jahiziah Foundational Pathway, IITD, under the Ministry of Higher Education, Research and Innovation, 2024', 'برنامج جاهزية رائد الأعمال المسار التأسيسي، معهد IITD، تحت إشراف وزارة التعليم العالي والبحث العلمي والابتكار، 2024'), 'doc-cert'],
 ['cis', S('Company information sheet', 'بيانات الشركة'), S('Registered details for vendor and tender forms', 'البيانات المسجّلة لنماذج الموردين والمناقصات'), null]
];
const org = [
 [S('Director of Operations', 'مدير العمليات'), [
  [S('Projects', 'المشاريع'), [S('Project managers', 'مدراء المشاريع'), S('Project coordinators', 'منسقو المشاريع'), S('Project engineers', 'مهندسو المشاريع'), S('Site engineers', 'مهندسو المواقع'), S('Site supervisors', 'مشرفو المواقع')]],
  [S('Safety and quality', 'السلامة والجودة'), [S('HSE manager', 'مدير الصحة والسلامة'), S('HSE inspectors', 'مفتشو السلامة'), S('QA/QC', 'ضبط الجودة'), S('Document controller', 'مراقب الوثائق')]],
  [S('Site teams', 'فرق الموقع'), [S('Designers and draftsmen', 'مصممون ورسامون'), S('Production supervisors', 'مشرفو الإنتاج'), S('Fabricators', 'فنيو التصنيع'), S('Painters', 'دهّانون'), S('Machine operators', 'مشغّلو المعدات'), S('Installation team', 'فريق التركيب'), S('Technical workers', 'عمال فنيون'), S('Skilled labour', 'عمالة ماهرة')]]
 ]],
 [S('Director of Finance', 'المدير المالي'), [
  [S('Finance and people', 'المالية والموارد البشرية'), [S('Accounts manager', 'مدير الحسابات'), S('Human resources manager', 'مدير الموارد البشرية')]],
  [S('Procurement', 'المشتريات'), [S('Procurement manager', 'مدير المشتريات'), S('Procurement executive', 'مسؤول المشتريات')]],
  [S('Clients', 'العملاء'), [S('Client relations manager', 'مدير علاقات العملاء'), S('Business development executive', 'مسؤول تطوير الأعمال')]]
 ]]
];

/* ---------------- render ---------------- */
const put = (sel, html) => $$(sel).forEach(el => { el.innerHTML = html });
const fr = (img, alt, cls = '') => `<figure class="fr ${cls}"><img src="img/${img}.jpg" alt="${esc(alt.en)}" data-alt-ar="${esc(alt.ar)}" loading="lazy"></figure>`;
put('#steps', steps.map(([h, p], i) => `<li data-r style="--i:${i}"><b>${i + 1}</b><h3>${t(h)}</h3><p>${t(p)}</p></li>`).join(''));
put('#sectors,[data-sectors]', sectors.map(([h, d], n) => `<li data-r style="--i:${n % 3}">${ic(d)}${t(h)}</li>`).join(''));
put('#trust,[data-trust]', trust.map(([h, p, d], n) => `<li data-r style="--i:${n}">${ic(d)}<b>${t(h)}</b><span>${t(p)}</span></li>`).join(''));
put('#faq', faq.map(([q, a], n) => `<details${n ? '' : ' open'}><summary>${t(q)}<i aria-hidden="true"></i></summary><p>${t(a)}</p></details>`).join(''));
put('#vals', vals.map(([h, d], n) => `<li data-r style="--i:${n}">${ic(d)}${t(h)}</li>`).join(''));
put('#clean', clean.map((o, n) => `<li data-r style="--i:${n}">${t(o)}</li>`).join(''));
put('#maint', maint.map(([i, h, p], n) => `<article class="card" data-r style="--i:${n}">${fr(i, h)}<h3>${t(h)}</h3><p>${t(p)}</p></article>`).join(''));
put('#ways', ways.map(([h, p, d], n) => `<article class="way" data-r style="--i:${n}">${ic(d)}<h3>${t(h)}</h3><p>${t(p)}</p></article>`).join(''));
put('#logi', logi.map(([h, p, d], n) => `<article class="way" data-r style="--i:${n}">${ic(d)}<h3>${t(h)}</h3><p>${t(p)}</p></article>`).join(''));
put('#extra', extra.map((o, n) => `<li data-r style="--i:${n % 3}">${t(o)}</li>`).join(''));
put('#types', types.map(([c, o], n) => `<li data-r style="--i:${n % 4}"><b>${c}</b>${t(o)}</li>`).join(''));
/* galleries: one photo shows at a time, the next one wipes in over it */
const altOf = n => S('Al Juwdah Road work photo', 'صورة من أعمال طريق الجودة');
const galImgs = (list, alt) => list.map((n, i) => `<img src="img/${n}.jpg" alt="${esc(alt.en)}" data-alt-ar="${esc(alt.ar)}"${i ? ' loading="lazy"' : ' class="on"'}>`).join('');
const galDots = list => list.length < 2 ? '' : `<div class="gal-d">${list.map((_, i) => `<button type="button"${i ? '' : ' class="on"'} aria-label="${i + 1} / ${list.length}"></button>`).join('')}</div>`;
const gal = (list, alt, cls = '', int = 3600) => `<div class="gal ${cls}" data-int="${int}">${galImgs(list, alt)}${galDots(list)}</div>`;
$$('[data-g]').forEach(el => {
 const list = GAL[el.dataset.g]; if (!list) return;
 const alt = el.dataset.alt ? S(el.dataset.alt, el.dataset.altAr || el.dataset.alt) : altOf();
 el.classList.add('gal'); el.dataset.int = el.dataset.int || 3600;
 el.innerHTML = galImgs(list, alt) + (el.classList.contains('nod') ? '' : galDots(list));
});
/* before / after slider */
const baHTML = (k, n, sc, cls = '') => `<div class="ba ${cls}" dir="ltr" style="--x:50%"><img src="img/ba-${k}-${n}b.jpg" alt="${esc('Before: ' + sc.en)}" data-alt-ar="${esc('قبل: ' + sc.ar)}" loading="lazy"><img class="ba-a" src="img/ba-${k}-${n}a.jpg" alt="${esc('After: ' + sc.en)}" data-alt-ar="${esc('بعد: ' + sc.ar)}" loading="lazy"><span class="ba-t b" data-ar="قبل">Before</span><span class="ba-t a" data-ar="بعد">After</span><span class="ba-h" aria-hidden="true"><i></i></span><input type="range" min="0" max="100" value="50" aria-label="${esc('Compare before and after: ' + sc.en)}" data-aria-ar="${esc('قارن قبل وبعد: ' + sc.ar)}"></div>`;
put('#pj-home', prj.map(([k, ty, c, sc, loc], i) => `<a class="pc fl" href="#projects" style="--d:${(-i * 1.3).toFixed(1)}s"><img class="b" src="img/ba-${k}-1b.jpg" alt="${esc('Before: ' + sc.en)}" data-alt-ar="${esc('قبل: ' + sc.ar)}" loading="lazy"><img class="a" src="img/ba-${k}-1a.jpg" alt="${esc('After: ' + sc.en)}" data-alt-ar="${esc('بعد: ' + sc.ar)}" loading="lazy"><span class="pc-st" aria-hidden="true"><b data-ar="قبل">Before</b><b data-ar="بعد">After</b></span><div><span class="lbl">${t(TY[ty])}</span><h3>${c}</h3><p>${t(sc)}, ${t(loc)}</p></div></a>`).join(''));
const bxPick = ['emaar', 'dcm', 'agfs', 'dip500', 'futtaim'];
put('#bax-m', bxPick.map((k, i) => { const p = prj.find(q => q[0] === k); return baHTML(k, 1, p[3], i ? '' : 'cur') }).join(''));
put('#bax-tabs', bxPick.map((k, i) => { const p = prj.find(q => q[0] === k); return `<li><button type="button" data-i="${i}"${i ? '' : ' class="on" aria-current="true"'}><b>${p[2]}</b><span>${t(p[3])}</span><i aria-hidden="true"></i></button></li>` }).join(''));
put('#prj-f', [['all', S('All projects', 'كل المشاريع')], ...Object.entries(TY)].map(([k, o], i) => `<button type="button" data-f="${k}"${i ? '' : ' class="on" aria-pressed="true"'}${i ? ' aria-pressed="false"' : ''}>${t(o)}<small>${k === 'all' ? prj.length : prj.filter(p => p[1] === k).length}</small></button>`).join(''));
put('#prj', prj.map(([k, ty, c, sc, loc], i) => `<article class="pr" data-ty="${ty}"><header data-r><p class="lbl">${t(TY[ty])}</p><h2>${c}</h2><dl><dt>${t(S('Scope', 'نطاق العمل'))}</dt><dd>${t(sc)}</dd><dt>${t(S('Location', 'الموقع'))}</dt><dd>${t(loc)}</dd></dl></header><div class="pr-m">${baHTML(k, 1, sc)}${baHTML(k, 2, sc)}</div></article>`).join(''));
const cl = clients.map(c => `<span>${c}</span>`).join('');
put('#clients,[data-clients]', cl + cl);
put('#pipes', svc.map(([k, h, p, imgs], n) => `<li data-n="${n}"><h3>${t(h)}</h3><p>${t(p)}</p>${gal(imgs, h, 'in', 3200)}</li>`).join(''));
put('#sy-media', svc.map(([k, h, p, imgs], n) => gal(imgs, h, 'on sy-g' + (n ? '' : ' cur'), 3000).replace('<div class="gal', `<div data-n="${n}" class="gal`)).join(''));
put('#tech', tech.map(([g, h, p], n) => `<article data-r style="--i:${n}">${gal(GAL[g], h, '', 3000 + n * 400)}<h3>${t(h)}</h3><p>${t(p)}</p></article>`).join(''));
put('#equip', equip.map(([i, h, p], n) => `<article class="card eq" data-r style="--i:${n % 4}"><figure class="fr"><img src="img/${i}.jpg" alt="${esc(h.en)}" data-alt-ar="${esc(h.ar)}" loading="lazy"></figure><h3>${t(h)}</h3><p>${t(p)}</p></article>`).join(''));
const docCard = ([k, h, p, img], n) => {
 const head = `<div class="doc-tx"><b>${t(h)}</b><span>${t(p)}</span></div>`;
 if (k === 'cr') return `<li class="doc cr" style="--n:${n}"><div class="paper"><small data-ar="سلطنة عُمان">Sultanate of Oman</small><em data-ar="شهادة السجل التجاري">Commercial registration</em><strong dir="ltr">1326294</strong><span data-ar="طريق الجودة للمشاريع التجارية">Al Juwdah Road Commercial Projects</span><span data-ar="بوشر، مسقط">Bousher, Muscat</span></div>${head}</li>`;
 if (k === 'cis') return `<li class="doc cis" style="--n:${n}"><div class="paper"><em data-ar="بيانات الشركة">Company information</em><dl><dt data-ar="الاسم">Name</dt><dd data-ar="طريق الجودة للمشاريع التجارية">Al Juwdah Road Commercial Projects</dd><dt data-ar="السجل">CR No.</dt><dd dir="ltr">1326294</dd><dt data-ar="العنوان">Address</dt><dd data-ar="بوشر، مسقط، ص.ب 116، عُمان">Bousher, Muscat 116, Oman</dd><dt data-ar="الهاتف">Phone</dt><dd dir="ltr">+968 9221 6313</dd><dt data-ar="البريد">Email</dt><dd dir="ltr">${MAIL}</dd></dl></div>${head}</li>`;
 return `<li class="doc img" style="--n:${n}"><button type="button" class="paper" data-full="img/${img}.jpg" data-cap="${esc(h.en + '. ' + p.en)}" data-cap-ar="${esc(h.ar + '. ' + p.ar)}"><img src="img/${img}.jpg" alt="${esc(h.en)}" data-alt-ar="${esc(h.ar)}" loading="lazy"><span class="zoom" data-ar="عرض الوثيقة">View document</span></button>${head}</li>`;
};
put('#ph-ba', baHTML('tecom', 1, prj.find(p => p[0] === 'tecom')[3], 'big'));
put('[data-creds]', docs.map(docCard).join(''));
put('#org', `<div class="org-top" data-r><b data-ar="المدير العام">Managing Director</b></div><div class="org-br">${org.map(([d, groups], n) => `<div class="org-d" data-r style="--i:${n + 1}"><b class="org-n">${t(d)}</b>${groups.map(([g, roles]) => `<div class="org-g"><span>${t(g)}</span><ul>${roles.map(r => `<li>${t(r)}</li>`).join('')}</ul></div>`).join('')}</div>`).join('')}</div>`);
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
 for (const el of $$('[data-aria-ar]')) { if (el.dataset.ariaEn === undefined) el.dataset.ariaEn = el.getAttribute('aria-label'); el.setAttribute('aria-label', l === 'ar' ? el.dataset.ariaAr : el.dataset.ariaEn) }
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
function observe(scope) { $$('[data-r],.fr,.gal:not(.sy-g)', scope).forEach(el => { if (reduced) el.classList.add('on'); else io.observe(el) }) }

/* pipeline scrollytelling */
const syIO = new IntersectionObserver(es => es.forEach(e => {
 if (!e.isIntersecting) return;
 const n = e.target.dataset.n;
 $$('#pipes li').forEach(li => li.classList.toggle('on', li.dataset.n === n));
 $$('#sy-media .sy-g').forEach(g => g.classList.toggle('cur', g.dataset.n === n));
}), { rootMargin: '-45% 0px -45% 0px' });
$$('#pipes li').forEach(li => syIO.observe(li));

/* ---------------- galleries ---------------- */
const gals = [];
const galIO = new IntersectionObserver(es => es.forEach(e => { const s = e.target._g; if (s) s.vis = e.isIntersecting }), { rootMargin: '0px 0px -5% 0px' });
function galShow(s, k) {
 if (k === s.i) return;
 s.ims.forEach(im => im.classList.remove('was'));
 const prev = s.ims[s.i]; prev.classList.remove('on'); prev.classList.add('was');
 const nx = s.ims[k]; nx.loading = 'eager'; nx.classList.add('on');
 const after = s.ims[(k + 1) % s.ims.length]; if (after) after.loading = 'eager';
 s.dots.forEach((d, j) => { d.classList.remove('on'); if (j === k) { void d.offsetWidth; d.classList.add('on') } });
 s.i = k; s.t = 0;
}
function initGal(g) {
 if (g._g) return;
 const ims = $$(':scope>img', g); if (ims.length < 2) return;
 const s = { g, ims, i: 0, t: 0, int: +(g.dataset.int || 3600), vis: false, hold: false, dots: $$(':scope>.gal-d button', g) };
 g._g = s; gals.push(s);
 g.style.setProperty('--int', s.int + 'ms');
 s.dots.forEach((d, k) => d.addEventListener('click', () => galShow(s, k)));
 g.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { s.hold = true; g.classList.add('paused') } });
 g.addEventListener('pointerleave', () => { s.hold = false; g.classList.remove('paused') });
 galIO.observe(g);
}
$$('.gal').forEach(initGal);
setInterval(() => {
 if (reduced || document.hidden) return;
 for (const s of gals) { if (!s.vis || s.hold) continue; s.t += 200; if (s.t >= s.int) galShow(s, (s.i + 1) % s.ims.length) }
}, 200);

/* ---------------- before / after ---------------- */
const ease3 = k => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
function baSet(b, v) { b.style.setProperty('--x', v.toFixed(2) + '%'); const i = b._in; if (i) i.value = Math.round(v) }
function baSweep(b) {
 if (reduced || b.dataset.touched) return;
 const keys = [[0, 50], [.32, 86], [.7, 14], [1, 50]], T = 2600, t0 = performance.now();
 cancelAnimationFrame(b._raf);
 const f = now => {
  if (b.dataset.touched) return;
  const k = clamp((now - t0) / T, 0, 1); let j = 1; while (j < keys.length - 1 && k > keys[j][0]) j++;
  const [ka, va] = keys[j - 1], [kb, vb] = keys[j], e = ease3(clamp((k - ka) / (kb - ka), 0, 1));
  baSet(b, va + (vb - va) * e); if (k < 1) b._raf = requestAnimationFrame(f);
 };
 b._raf = requestAnimationFrame(f);
}
const baIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && !e.target.dataset.swept) { e.target.dataset.swept = 1; setTimeout(() => baSweep(e.target), 250) } }), { threshold: .55 });
function initBA(b) {
 if (b._in) return;
 const i = b.querySelector('input'); b._in = i;
 const stop = () => { b.dataset.touched = 1; cancelAnimationFrame(b._raf) };
 i.addEventListener('input', () => { stop(); baSet(b, +i.value) });
 const at = e => { const r = b.getBoundingClientRect(); baSet(b, clamp((e.clientX - r.left) / r.width * 100, 0, 100)) };
 let x0 = null, drag = false;
 b.addEventListener('pointerdown', e => { x0 = e.clientX; drag = e.pointerType === 'mouse'; if (drag) { stop(); at(e); b.classList.add('drag') } });
 b.addEventListener('pointermove', e => { if (x0 === null) return; if (!drag && Math.abs(e.clientX - x0) > 6) { drag = true; stop(); b.classList.add('drag'); try { b.setPointerCapture(e.pointerId) } catch (er) {} } if (drag) { e.preventDefault(); at(e) } });
 const end = () => { x0 = null; drag = false; b.classList.remove('drag') };
 ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(ev => b.addEventListener(ev, end));
 if (!b.closest('#bax-m')) baIO.observe(b);
}
$$('.ba').forEach(initBA);

/* featured before / after: tabs that move on by themselves */
const bx = $('#bax');
if (bx) {
 const tabs = $$('#bax-tabs button'), pans = $$('#bax-m .ba');
 let cur = 0, vis = false, user = false, el = 0;
 const go = (k, auto) => {
  tabs.forEach((b, j) => { b.classList.toggle('on', j === k); if (j === k) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current') });
  pans.forEach((p, j) => p.classList.toggle('cur', j === k));
  cur = k; el = 0;
  if (auto) pans[k].dataset.touched = '';
  baSweep(pans[k]);
 };
 tabs.forEach((b, k) => b.addEventListener('click', () => { user = true; bx.classList.add('user'); go(k) }));
 pans.forEach(p => p.addEventListener('pointerdown', () => { user = true; bx.classList.add('user') }));
 new IntersectionObserver(es => { vis = es[0].isIntersecting; if (vis && !bx.dataset.started) { bx.dataset.started = 1; setTimeout(() => baSweep(pans[0]), 300) } }, { threshold: .4 }).observe(bx);
 setInterval(() => { if (!vis || user || reduced || document.hidden) return; el += 250; if (el >= 6500) go((cur + 1) % pans.length, true) }, 250);
}

/* project filter */
const pf = $('#prj-f');
if (pf) pf.addEventListener('click', e => {
 const b = e.target.closest('button'); if (!b) return;
 $$('button', pf).forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b) });
 const f = b.dataset.f;
 $$('#prj .pr').forEach(a => { const show = f === 'all' || a.dataset.ty === f; a.hidden = !show; if (show) { a.classList.remove('in'); void a.offsetWidth; a.classList.add('in') } });
});

/* document viewer */
const lb = $('#lb');
document.addEventListener('click', e => {
 const d = e.target.closest('[data-full]'); if (!d || !lb) return;
 lb.querySelector('img').src = d.dataset.full; lb.querySelector('img').alt = d.querySelector('img').alt;
 lb.querySelector('p').textContent = lang === 'ar' ? d.dataset.capAr : d.dataset.cap;
 if (lb.showModal) lb.showModal(); else lb.setAttribute('open', '');
});
if (lb) lb.addEventListener('click', e => { if (e.target === lb || e.target.closest('.lb-x')) lb.close() });


/* ---------------- scroll-driven pieces ---------------- */
const hd = $('#hd'), pjx = $('#pjx'), pjt = $('#pjx-t'), pjb = $('#pjx-bar');
let vh = innerHeight, vw = innerWidth, pjW = 0;
function layout() {
 vh = innerHeight; vw = innerWidth;
 const wide = !reduced;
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
  if (pjx && !reduced) {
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
