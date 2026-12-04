/* =============================================================
   S-COMPRESSOR — ระบบสองภาษา ไทย / อังกฤษ
   -------------------------------------------------------------
   HTML เก็บภาษาไทยไว้เป็นต้นฉบับ ไฟล์นี้เก็บคำแปลอังกฤษ
   โดยใช้ "ข้อความไทย" เป็น key จึงไม่ต้องแก้ HTML เมื่อเพิ่มคำแปล
   เพิ่มข้อความใหม่ในเว็บ -> เพิ่มคู่ "ไทย": "English" ด้านล่างได้เลย
   ============================================================= */
(function (w) {
  'use strict';

  w.I18N_EN = {

    /* ---------- เมนู / ส่วนที่ใช้ร่วมทุกหน้า ---------- */
    'หน้าแรก': 'Home',
    'เกี่ยวกับเรา': 'About Us',
    'สินค้าและบริการ': 'Products & Services',
    'ผลงาน': 'Gallery',
    'ติดต่อเรา': 'Contact',
    'เมนูหลัก': 'Main menu',
    'เมนูลัด': 'Quick Links',
    'ค้นหา': 'Search',
    'ค้นหาสินค้า อะไหล่ หรือบริการ...': 'Search products, spare parts or services...',
    'เปิด/ปิดเมนู': 'Toggle menu',
    'กลับขึ้นด้านบน': 'Back to top',
    'แชทกับเรา': 'Chat with us',
    'แชทผ่าน LINE': 'Chat on LINE',
    'แชทผ่าน Facebook': 'Chat on Messenger',
    'โทรหาเรา': 'Call us',
    'โลโก้ S-Compressor': 'S-Compressor logo',
    'บริษัท เอส - คอมเพรสเซอร์ จำกัด': 'S-COMPRESSOR COMPANY LIMITED',
    'ผู้จำหน่ายปั๊มลม แอร์คอมเพรสเซอร์ในโรงงานทุกชนิด และอะไหล่ พร้อมบริการติดตั้งและซ่อมบำรุงครบวงจร':
      'Supplier of air compressors and spare parts for every kind of factory, with complete installation and maintenance services.',
    'ปั๊มลม / แอร์คอมเพรสเซอร์': 'Air Compressors',
    'อะไหล่ปั๊มลม': 'Compressor Spare Parts',
    'ติดตั้งและซ่อมบำรุง': 'Installation & Maintenance',
    'ที่ปรึกษาระบบลมอัด': 'Compressed Air Consulting',
    '95/10 หมู่ที่ 21 ต.บางพลีใหญ่': '95/10 Moo 21, Bang Phli Yai',
    'อ.บางพลี จ.สมุทรปราการ 10540': 'Bang Phli, Samut Prakan 10540, Thailand',
    'S-COMPRESSOR COMPANY LIMITED. สงวนลิขสิทธิ์': 'S-COMPRESSOR COMPANY LIMITED. All rights reserved.',
    'เลขทะเบียนนิติบุคคล 0105553031141': 'Company Registration No. 0105553031141',
    'ให้ S-COMPRESSOR ช่วยขับเคลื่อนอุตสาหกรรมของคุณ': 'Let S-COMPRESSOR power your industry',
    'ปรึกษาผู้เชี่ยวชาญของเราวันนี้ ไม่มีค่าใช้จ่าย': 'Talk to our specialists today — free of charge',
    'ขอใบเสนอราคา': 'Request a quote',
    'ดูเพิ่มเติม': 'Learn more',
    'ดูรายละเอียด': 'View details',
    'สอบถามอะไหล่': 'Ask about parts',
    'ดูสินค้าทั้งหมด': 'View all products',
    'อ่านเพิ่มเติม': 'Read more',
    'ทั้งหมด': 'All',
    'อีเมล': 'Email',
    'เว็บไซต์': 'Website',
    'เลขทะเบียนนิติบุคคล': 'Company Registration No.',
    'ที่ตั้งสำนักงาน': 'Office Address',

    /* ---------- แบรนด์ ---------- */
    'แบรนด์ที่เราจำหน่าย': 'Brands We Supply',
    'เราจำหน่ายเครื่องและอะไหล่ของแบรนด์ชั้นนำในระบบลมอัด พร้อมจัดหาอะไหล่ตรงรุ่นให้โรงงานของท่าน':
      'We supply machines and spare parts from leading compressed air brands, and source the exact parts your plant needs.',
    'ดูรายละเอียดแต่ละแบรนด์': 'See brand details',
    'เลือกใช้อุปกรณ์ที่เหมาะกับหน้างาน เราจำหน่ายทั้งตัวเครื่องและอะไหล่ตรงรุ่นของแบรนด์เหล่านี้':
      'Choose the equipment that suits your site — we supply both the machines and their genuine spare parts.',
    'เครื่องทำลมแห้ง / ชิลเลอร์': 'Air dryers / chillers',
    'อุปกรณ์นิวเมติก': 'Pneumatic equipment',
    'เครื่องและอุปกรณ์ลมอัด': 'Compressed air equipment',
    'ปั๊มลมและอะไหล่': 'Compressors & spare parts',
    'ปั๊มลมจากญี่ปุ่นที่โรงงานอุตสาหกรรมเลือกใช้อย่างแพร่หลาย เด่นเรื่องความทนทานและประสิทธิภาพพลังงาน เหมาะกับงานที่เดินเครื่องต่อเนื่องตลอดกะการผลิต':
      'Japanese compressors widely used across industry, known for durability and energy efficiency — well suited to machines running through every shift.',
    'ปั๊มลมออยล์ฟรี': 'Oil-free compressors',
    'ไส้กรองและอะไหล่ตรงรุ่น': 'Genuine filters and spare parts',
    'ผู้ผลิตเครื่องทำลมแห้งและชิลเลอร์จากญี่ปุ่น ช่วยควบคุมความชื้นและอุณหภูมิในระบบลมอัดให้คงที่ ปกป้องเครื่องจักรปลายทาง':
      'A Japanese maker of air dryers and chillers that hold moisture and temperature steady in the compressed air system, protecting equipment downstream.',
    'เครื่องทำลมแห้ง (Air Dryer)': 'Air dryers',
    'ชิลเลอร์สำหรับงานอุตสาหกรรม': 'Industrial chillers',
    'อะไหล่และชุดบำรุงรักษา': 'Spare parts and service kits',
    'อุปกรณ์นิวเมติกครบวงจรสำหรับงานออโตเมชันในโรงงาน ตั้งแต่ชุดปรับสภาพลมไปจนถึงวาล์วและกระบอกลม':
      'A complete pneumatic range for factory automation, from air preparation units through to valves and cylinders.',
    'ชุดกรองลมและปรับแรงดัน (F.R.L.)': 'Filter, regulator and lubricator (F.R.L.) units',
    'วาล์วและโซลินอยด์วาล์ว': 'Valves and solenoid valves',
    'กระบอกลม ข้อต่อ และสายลม': 'Cylinders, fittings and air tubing',
    'เครื่องและอุปกรณ์ในระบบลมอัดสำหรับงานอุตสาหกรรม พร้อมอะไหล่สำหรับการใช้งานต่อเนื่อง':
      'Compressed air machines and equipment for industrial use, with spare parts for continuous operation.',
    'จำหน่ายเครื่องและอุปกรณ์': 'Machines and equipment',
    'อะไหล่และของสิ้นเปลือง': 'Spare parts and consumables',
    'บริการติดตั้งและดูแลรักษา': 'Installation and maintenance service',
    'ปั๊มลมและอะไหล่สำหรับงานอุตสาหกรรม คุ้มค่ากับการใช้งานในโรงงาน พร้อมบริการหลังการขายจากทีมของเรา':
      'Compressors and spare parts for industrial work — good value on the factory floor, with after-sales support from our team.',
    'ปั๊มลมสำหรับงานโรงงาน': 'Compressors for factory use',
    'สอบถามรุ่นและราคา': 'Ask about models and pricing',
    'ไม่พบแบรนด์ที่ต้องการ?': 'Cannot find your brand?',
    'เรายังจัดหาอะไหล่สิ้นเปลืองให้ปั๊มลมอีกหลายยี่ห้อ แจ้งยี่ห้อ รุ่น และหมายเลขเครื่อง แล้วให้เราตรวจสอบความเข้ากันได้ให้ท่าน':
      'We also source consumable parts for many other compressor brands. Send us the brand, model and serial number and we will check compatibility for you.',
    'ส่งรายละเอียดให้เราตรวจสอบ': 'Send us the details',
    /* ---------- แกลเลอรีรุ่น HITACHI ---------- */
    'ปั๊มลม HITACHI ที่เราจำหน่าย': 'HITACHI Compressors We Supply',
    'ครอบคลุมทั้งสกรูแบบมีน้ำมัน ออยล์ฟรี สกอร์ล และลูกสูบ BEBICON คลิกที่ภาพเพื่อดูขนาดเต็ม':
      'Covering oil-injected screw, oil-free, scroll and BEBICON piston compressors. Click any image to view it full size.',
    'สอบถามรุ่นที่เหมาะกับโรงงานของท่าน': 'Ask which model suits your plant',
    'HISCREW V PLUS 15 — ปั๊มลมสกรูแบบมีน้ำมัน': 'HISCREW V PLUS 15 — oil-injected screw compressor',
    'HISCREW V PLUS 100 — ปั๊มลมสกรู': 'HISCREW V PLUS 100 — screw compressor',
    'HISCREW V 150 Dual — ปั๊มลมสกรูชุดคู่': 'HISCREW V 150 Dual — twin screw compressor',
    'HISCREW V PLUS 75 — พร้อมเครื่องเสริม': 'HISCREW V PLUS 75 — with auxiliary unit',
    'OIL FREE SCREW 22 — สกรูออยล์ฟรี': 'OIL FREE SCREW 22 — oil-free screw compressor',
    'OIL FREE SCREW V 75 — สกรูออยล์ฟรี': 'OIL FREE SCREW V 75 — oil-free screw compressor',
    'AIR ZEUS SDS-U — สกรูออยล์ฟรีขนาดใหญ่': 'AIR ZEUS SDS-U — large oil-free screw compressor',
    'OIL FREE SCROLL 2.2 — สกอร์ลออยล์ฟรี': 'OIL FREE SCROLL 2.2 — oil-free scroll compressor',
    'OIL FREE SCROLL 2.2 — แบบชุดคู่': 'OIL FREE SCROLL 2.2 — twin unit',
    'BEBICON — ปั๊มลมลูกสูบ': 'BEBICON — piston compressor',
    'OILFREE BEBICON — ลูกสูบออยล์ฟรี': 'OILFREE BEBICON — oil-free piston compressor',
    'BEBICON แบบแพ็กเกจ (PO 11)': 'Packaged BEBICON (PO 11)',
    'BEBICON แบบแพ็กเกจ (PB 11)': 'Packaged BEBICON (PB 11)',
    'ชุดปั๊มลมหลายเครื่องต่อพ่วง': 'Multiple compressors installed together',
    'NITROGEN GAS GENERATOR — เครื่องผลิตก๊าซไนโตรเจน': 'NITROGEN GAS GENERATOR',
    'ปั๊มลมสกรู HITACHI HISCREW V PLUS 15': 'HITACHI HISCREW V PLUS 15 screw compressor',
    'ปั๊มลมลูกสูบ HITACHI BEBICON': 'HITACHI BEBICON piston compressor',
    'ปั๊มลมสกรูออยล์ฟรี HITACHI OIL FREE SCREW 22': 'HITACHI OIL FREE SCREW 22 oil-free compressor',
    'ปั๊มลมออยล์ฟรี (Oil-Free)': 'Oil-Free Compressor',
    'ลมสะอาดปราศจากน้ำมัน เหมาะกับอุตสาหกรรมอาหาร ยา และอิเล็กทรอนิกส์':
      'Clean, oil-free air for the food, pharmaceutical and electronics industries.',

    'ปั๊มลม HITACHI AIR ZEUS และ HISCREW': 'HITACHI AIR ZEUS and HISCREW air compressors',
    'ปั๊มลม HITACHI ที่บริษัทจำหน่าย': 'HITACHI air compressors supplied by S-Compressor',
    'อาคารสำนักงาน บริษัท เอส - คอมเพรสเซอร์ จำกัด': 'S-COMPRESSOR CO., LTD. office building',
    'สำนักงานและโกดังสินค้าของบริษัท': 'Our office and warehouse',
    'อาคารสำนักงานของบริษัท': 'Our office building',
    'สำนักงานและโกดังสินค้า': 'Office and warehouse',
    'สังเกตป้ายชื่อบริษัทสีดำหน้าอาคาร เลขที่ 95/10 ริมถนน': 'Look for the black company sign at No. 95/10, right on the roadside.',
    'สำนักงาน': 'Office',
    'เลือกหมวดหลักก่อน แล้วระบบจะแสดงตัวกรองย่อยให้เฉพาะหมวดนั้น จะได้ไม่ต้องเลื่อนหาในรายการยาว ๆ': 'Pick a main category first and the sub-filters for that category appear — no scrolling through one long list.',
    'หมวดหลัก': 'Category',
    'ชนิด': 'Type',
    'ระบบน้ำมัน': 'Oil system',
    'ทุกชนิด': 'All types',
    'ทั้งสองแบบ': 'Both',
    'แบบมีน้ำมัน': 'Oil lubricated',
    'พบ': 'Showing',
    'รายการ': 'items',
    'ล้างตัวกรองทั้งหมด': 'Clear all filters',
    'ไม่พบสินค้าที่ตรงกับคำค้นหา ลองใช้คำที่สั้นลง เช่น ชื่อรุ่นหรือชื่ออะไหล่ หรือกดล้างตัวกรองเพื่อดูสินค้าทั้งหมด':
      'No products match your search. Try a shorter term such as a model or part name, or clear the filters to see everything.',
    'ไม่พบสินค้าตามเงื่อนไขที่เลือก ลองลดตัวกรองลงหรือกดล้างตัวกรอง': 'No products match these filters. Try removing a filter or clearing them all.',
    'เครื่องอัดอากาศ': 'Air Compressor',
    'ปรับปรุงคุณภาพลม': 'Air Treatment',
    'อุปกรณ์เสริมและอะไหล่': 'Accessories & Spare Parts',
    'สกรู': 'Screw',
    'ลูกสูบ': 'Reciprocating',
    'สโครล': 'Scroll',
    'แบบเคลื่อนที่': 'Portable',
    'แบบใช้น้ำยา': 'Refrigerated',
    'แบบสารดูดความชื้น': 'Desiccant',
    'แรงดันสูง': 'High pressure',
    'ไส้กรองลม': 'Air filter',
    'ชุดแยกน้ำ': 'Water separator',
    'วาล์วระบายน้ำ': 'Auto drain',
    'แยกน้ำมันออกจากน้ำ': 'Oil-water separator',
    'สายลม': 'Air hose',
    'ข้อต่อ': 'Fittings',
    'วาล์ว': 'Valves',
    'ไส้กรอง': 'Filter element',
    'น้ำมันปั๊มลม': 'Compressor oil',
    'ชุดอะไหล่บำรุงรักษา': 'Service kit',
    'ปั๊มลมสกรู แบบมีน้ำมัน': 'Oil-Flooded Screw Compressor',
    'ห้องอัดมีน้ำมันหล่อลื่นและช่วยระบายความร้อน ให้แรงดันคงที่ ทนงานหนัก เดินเครื่องต่อเนื่องได้ตลอดกะการผลิต เป็นรุ่นที่โรงงานทั่วไปเลือกใช้มากที่สุด': 'Oil in the compression chamber lubricates and cools, giving steady pressure and heavy-duty performance through a full production shift. The most common choice for general factories.',
    'ปั๊มลมสกรู ออยล์ฟรี': 'Oil-Free Screw Compressor',
    'ลมไม่สัมผัสน้ำมันตั้งแต่ต้นทาง เหมาะกับอุตสาหกรรมอาหาร ยา อิเล็กทรอนิกส์ และงานพ่นสีที่ห้ามมีคราบน้ำมันปนเปื้อน': 'The air never touches oil, making it suitable for food, pharmaceutical, electronics and paint applications where oil contamination is not allowed.',
    'ปั๊มลมลูกสูบ แบบมีน้ำมัน': 'Oil-Lubricated Piston Compressor',
    'โครงสร้างเรียบง่าย ซ่อมบำรุงเองได้ คุ้มค่ากับงานที่ใช้ลมเป็นช่วง ๆ มีทั้งแบบติดถังลมและแบบชุดเปลือย': 'Simple construction your own team can service, and good value where air demand is intermittent. Available tank-mounted or as a bare unit.',
    'ปั๊มลมลูกสูบ ออยล์ฟรี': 'Oil-Free Piston Compressor',
    'ลูกสูบแบบไม่ใช้น้ำมันในห้องอัด ได้ลมสะอาด ดูแลง่าย เหมาะกับงานขนาดเล็กถึงกลางที่ต้องการลมปลอดน้ำมัน': 'A piston compressor with no oil in the compression chamber — clean air, easy upkeep, ideal for small to mid-size oil-free applications.',
    'ปั๊มลมสโครล ออยล์ฟรี': 'Oil-Free Scroll Compressor',
    'เสียงเงียบมาก แรงสั่นสะเทือนต่ำ ลมสะอาด เหมาะกับห้องแล็บ โรงพยาบาล และจุดติดตั้งที่อยู่ใกล้พื้นที่ทำงาน': 'Very quiet with low vibration and clean air — well suited to laboratories, hospitals and installations close to the work area.',
    'ปั๊มลมแบบเคลื่อนที่': 'Portable & Mobile Compressor',
    'ย้ายไปใช้งานหน้างานได้สะดวก เหมาะกับงานก่อสร้าง งานซ่อมบำรุงนอกสถานที่ และงานที่ต้องเปลี่ยนจุดใช้ลมบ่อย': 'Easy to move to the job, for construction work, off-site maintenance and any job where the point of use keeps changing.',
    'เครื่องทำลมแห้งแบบใช้น้ำยา': 'Refrigerated Air Dryer',
    'ลดความชื้นด้วยการทำความเย็น จุดน้ำค้างราว 3-10°C ใช้งานง่าย ดูแลน้อย เป็นแบบที่ใช้กันแพร่หลายที่สุดในโรงงาน': 'Removes moisture by cooling, reaching a dew point of roughly 3-10°C. Simple to run, low maintenance, and the most widely used type in factories.',
    'เครื่องทำลมแห้งแบบสารดูดความชื้น': 'Desiccant Air Dryer',
    'ใช้สารดูดความชื้นสลับถังทำงาน ได้จุดน้ำค้างต่ำถึง -40°C เหมาะกับงานที่ต้องการลมแห้งเป็นพิเศษ': 'Twin desiccant towers alternate in operation to reach dew points as low as -40°C, for applications needing exceptionally dry air.',
    'เครื่องทำลมแห้งแรงดันสูง': 'High Pressure Air Dryer',
    'ออกแบบมาสำหรับระบบลมแรงดันสูงโดยเฉพาะ เช่น งานเป่าขวด PET และงานฉีดขึ้นรูปที่ใช้แรงดันเกินระบบปกติ': 'Built specifically for high-pressure air systems such as PET bottle blowing and moulding work that runs above normal line pressure.',
    'ไส้กรองลม (Air Filter)': 'Air Filter',
    'กรองฝุ่น ละอองน้ำ และละอองน้ำมันออกจากระบบ มีหลายระดับความละเอียดให้เลือกตามความสะอาดที่ต้องการ': 'Removes dust, water droplets and oil mist from the system, in a range of filtration grades to match the air purity you need.',
    'ชุดแยกน้ำ (Water Separator)': 'Water Separator',
    'แยกหยดน้ำออกจากลมอัดก่อนเข้าสู่เครื่องจักร ลดปัญหาสนิมในท่อและความเสียหายของอุปกรณ์ปลายทาง': 'Separates water droplets from the compressed air before it reaches your machines, reducing rust in the piping and damage downstream.',
    'วาล์วระบายน้ำอัตโนมัติ': 'Automatic Drain Valve',
    'ระบายน้ำที่สะสมในถังและไลน์ลมอัตโนมัติ ไม่ต้องอาศัยคนคอยเปิดวาล์ว ลดความเสี่ยงจากการลืมระบาย': 'Drains accumulated water from tanks and air lines automatically, with no one needing to remember to open a valve.',
    'ถังเก็บลม (Air Receiver Tank)': 'Air Receiver Tank',
    'ช่วยรักษาแรงดันให้คงที่ ลดการทำงานหนักของปั๊มลม และดักน้ำเบื้องต้น มีหลายขนาดความจุให้เลือกตามระบบ': 'Keeps pressure steady, eases the load on the compressor and catches the first of the condensate. Available in a range of capacities.',
    'เครื่องแยกน้ำมันออกจากน้ำ': 'Oil-Water Separator',
    'แยกน้ำมันออกจากน้ำที่ระบายทิ้งจากระบบลมอัด ให้น้ำทิ้งสะอาดขึ้นก่อนปล่อยลงระบบบำบัดของโรงงาน': 'Separates oil from the condensate drained out of the compressed air system, so the discharge is cleaner before it reaches the plant treatment system.',
    'สายลม (Air Hose)': 'Air Hose',
    'สายลมสำหรับงานอุตสาหกรรม มีหลายขนาดและหลายวัสดุ ทนแรงดันและการใช้งานหนักในโรงงาน': 'Industrial air hose in a range of sizes and materials, built for factory pressure and heavy daily use.',
    'ข้อต่อ (Fittings)': 'Fittings',
    'ข้อต่อลม ข้องอ สามทาง และคอปเปิ้ลปลดเร็ว สำหรับงานเดินระบบท่อลมและจุดต่อเครื่องจักร': 'Couplings, elbows, tees and quick-release connectors for air piping runs and machine connection points.',
    'วาล์ว (Valves)': 'Valves',
    'บอลวาล์ว โซลินอยด์วาล์ว และวาล์วกันกลับ สำหรับควบคุมและตัดตอนลมในแต่ละจุดของระบบ': 'Ball valves, solenoid valves and check valves for controlling and isolating air at each point in the system.',
    'อะไหล่ปั๊มลม (Spare Parts)': 'Compressor Spare Parts',
    'อะไหล่สำหรับปั๊มลมหลายยี่ห้อและหลายรุ่น แจ้งยี่ห้อ รุ่น และหมายเลขเครื่อง เราตรวจสอบความเข้ากันได้ให้ก่อนเสนอราคา': 'Parts for many compressor brands and models. Send us the brand, model and serial number and we will confirm compatibility before quoting.',
    'ไส้กรอง (Filter Element)': 'Filter Element',
    'ไส้กรองอากาศ ไส้กรองน้ำมัน และชุดแยกน้ำมัน ของสิ้นเปลืองที่ต้องเปลี่ยนตามรอบเพื่อรักษาประสิทธิภาพเครื่อง': 'Air filters, oil filters and oil separators — consumables that need changing on schedule to keep the machine performing.',
    'น้ำมันปั๊มลม (Compressor Oil)': 'Compressor Oil',
    'น้ำมันหล่อลื่นเฉพาะทางสำหรับปั๊มลม เลือกเกรดให้ตรงกับชนิดเครื่อง เพื่อยืดอายุการใช้งานและลดปัญหาความร้อนสะสม': 'Specialised compressor lubricant. Matching the right grade to the machine extends its life and reduces heat build-up.',
    'ชุดอะไหล่บำรุงรักษา (Service Kit)': 'Service Kit',
    'ชุดอะไหล่ที่ต้องเปลี่ยนพร้อมกันตามรอบชั่วโมงการทำงาน จัดมาครบในชุดเดียว ลดโอกาสสั่งของขาดตอนช่างเข้าหน้างาน': 'The parts that get replaced together at each service interval, supplied as one kit so nothing is missing when the technician arrives.',
    'กำลังดู': 'Viewing',
    'เราจำหน่ายเครื่องและจัดหาอะไหล่ปั๊มลมได้ทุกยี่ห้อ ด้านล่างคือแบรนด์หลักที่เรามีสต็อกและดูแลเป็นประจำ': 'We supply machines and source spare parts for air compressors of any brand. Below are the main brands we stock and service regularly.',
    '+ ทุกยี่ห้อ': '+ All brands',
    'รับจัดหาและบริการ': 'Sourcing & service',
    'เราดูแลปั๊มลมได้ทุกยี่ห้อ ทั้งเครื่องและอะไหล่ ด้านล่างคือแบรนด์หลักที่เรามีสต็อกและมีช่างชำนาญเฉพาะทาง': 'We look after air compressors of any brand, machines and parts alike. Below are the main brands we stock and have specialist technicians for.',
    'ใช้ยี่ห้ออื่นอยู่?': 'Using another brand?',
    'เราจำหน่ายและจัดหาอะไหล่ปั๊มลมได้ทุกยี่ห้อ ไม่จำกัดเฉพาะแบรนด์ข้างต้น แจ้งยี่ห้อ รุ่น และหมายเลขเครื่องมาได้เลย เราตรวจสอบและเสนอราคาให้': 'We supply and source parts for air compressors of any brand, not only those above. Send us the brand, model and serial number and we will check and quote for you.',
    'เรารับจัดหาเครื่องและอะไหล่ได้ทุกยี่ห้อ ไม่จำกัดเฉพาะที่แสดงด้านบน': 'We can source machines and parts for any brand, not only the ones listed above.',
    'แจ้งรุ่นที่ใช้อยู่': 'Tell us what you have',
    'ปั๊มลมลูกสูบและถังลม': 'Piston compressors & tanks',
    'ปั๊มลมลูกสูบที่ใช้แพร่หลายในโรงงานและงานช่างของไทย เด่นเรื่องความคุ้มค่าและหาอะไหล่ง่าย มีทั้งแบบชุดเปลือยและชุดพร้อมถังลม': 'Piston compressors widely used in Thai factories and workshops, valued for good pricing and easy parts availability. Available as bare units or complete with a receiver tank.',
    'ชุดปั๊มลมพร้อมถังลม': 'Tank-mounted compressor sets',
    'หมวดสินค้า': 'Category',
    'แบรนด์': 'Brand',
    'ทุกแบรนด์': 'All brands',

    /* ---------- สถิติ ---------- */
    'ปีประสบการณ์': 'Years of experience',
    'โรงงานที่ไว้วางใจ': 'Factories served',
    'รายการอะไหล่ในสต็อก': 'Spare part items in stock',
    'ตอบกลับภายใน': 'Response time',
    '24ชม.': '24h',
    'ชม.': 'h',

    /* ---------- หน้าแรก : hero ---------- */
    'บริษัท เอส-คอมเพรสเซอร์ จำกัด | จำหน่ายปั๊มลม แอร์คอมเพรสเซอร์ ทุกยี่ห้อ':
      'S-COMPRESSOR CO., LTD. | Air Compressors & Spare Parts Supplier',
    'บริษัท เอส - คอมเพรสเซอร์ จำกัด จำหน่ายปั๊มลม แอร์คอมเพรสเซอร์สำหรับโรงงานทุกชนิด พร้อมอะไหล่แท้ บริการติดตั้ง ซ่อมบำรุง และให้คำปรึกษาระบบลมอัดครบวงจร':
      'S-COMPRESSOR CO., LTD. supplies air compressors for every kind of factory, together with genuine spare parts, installation, maintenance and complete compressed air consulting.',
    'ปั๊มลม, แอร์คอมเพรสเซอร์, air compressor, อะไหล่ปั๊มลม, ระบบลมอัด, สมุทรปราการ, บางพลี':
      'air compressor, screw compressor, compressor spare parts, compressed air system, Samut Prakan, Bang Phli, Thailand',
    'ผู้จำหน่ายปั๊มลม แอร์คอมเพรสเซอร์ในโรงงานทุกชนิด และอะไหล่':
      'Supplier of air compressors and spare parts for every kind of factory',
    'ระบบลมอัดคุณภาพสูง': 'Quality Compressed Air',
    'เพื่ออุตสาหกรรมที่ยั่งยืน': 'Solutions for a Sustainable Future',
    'เราจำหน่ายปั๊มลมและแอร์คอมเพรสเซอร์สำหรับโรงงานทุกชนิด พร้อมอะไหล่แท้และทีมช่างผู้เชี่ยวชาญ ดูแลครบวงจรตั้งแต่ออกแบบระบบจนถึงบำรุงรักษา':
      'We supply air compressors for every kind of factory, backed by genuine spare parts and an experienced service team — from system design through to long-term maintenance.',
    'อะไหล่ปั๊มลมครบทุกรุ่น': 'Spare Parts for Every Model',
    'ของแท้ พร้อมส่งทันที': 'Genuine Parts, Ready to Ship',
    'สต็อกอะไหล่ครบ ทั้งไส้กรองอากาศ ไส้กรองน้ำมัน ชุดแยกน้ำมัน วาล์ว สายพาน และน้ำมันหล่อลื่นเฉพาะทาง ลดเวลาหยุดเดินเครื่องของสายการผลิต':
      'A full stock of air filters, oil filters, oil separators, valves, belts and specialised lubricants — keeping your production line downtime to a minimum.',
    'ดูรายการอะไหล่': 'Browse spare parts',
    'สอบถามสต็อก': 'Check availability',
    'บริการซ่อมบำรุงถึงหน้างาน': 'On-Site Maintenance Service',
    'ทีมช่างพร้อมออกปฏิบัติงาน': 'Our Technicians Come to You',
    'ตรวจเช็คตามระยะ (PM) ซ่อมฉุกเฉิน ติดตั้งเครื่องใหม่ และวางระบบท่อลม โดยทีมงานที่มีประสบการณ์ในงานอุตสาหกรรมมากกว่า 15 ปี':
      'Preventive maintenance (PM), emergency repair, new machine installation and air piping — delivered by a team with more than 15 years of industrial experience.',
    'รายละเอียดบริการ': 'Service details',
    'นัดหมายช่าง': 'Book a technician',
    'สไลด์ก่อนหน้า': 'Previous slide',
    'สไลด์ถัดไป': 'Next slide',
    'โรงงานระบบลมอัด': 'Compressed air plant',
    'อะไหล่ปั๊มลม ไส้กรอง สายพาน และน้ำมันหล่อลื่น': 'Compressor spare parts, filters, belts and lubricants',
    'ระบบท่อลมในโรงงาน': 'Industrial air piping',
    'ทีมช่างบริการซ่อมบำรุง': 'Maintenance service team',
    'โรงงานและคลังสินค้าของ S-Compressor': 'S-Compressor facility and warehouse',

    /* ---------- หน้าแรก : บริการ / เกี่ยวกับเรา / สินค้าแนะนำ ---------- */
    'บริการของเรา': 'Our Services',
    'เราให้บริการแบบครบวงจรสำหรับระบบลมอัดในโรงงานอุตสาหกรรม ตั้งแต่การเลือกเครื่อง ติดตั้ง จนถึงการดูแลรักษาระยะยาว':
      'We deliver end-to-end solutions for industrial compressed air systems — from choosing the right machine to installation and long-term care.',
    'จำหน่ายปั๊มลม / แอร์คอมเพรสเซอร์': 'Air Compressor Sales',
    'ปั๊มลมสกรู ปั๊มลมลูกสูบ และออยล์ฟรี ครอบคลุมทุกขนาดกำลังผลิต พร้อมรับประกันสินค้า':
      'Screw, piston and oil-free compressors in every capacity, all covered by warranty.',
    'จำหน่ายอะไหล่แท้': 'Genuine Spare Parts',
    'ไส้กรอง ชุดแยกน้ำมัน วาล์ว สายพาน น้ำมันหล่อลื่น และอะไหล่สิ้นเปลืองครบทุกรุ่น':
      'Filters, oil separators, valves, belts, lubricants and consumables for every model.',
    'ตรวจเช็คตามระยะ ซ่อมฉุกเฉิน เปลี่ยนอะไหล่ และวางระบบท่อลม โดยทีมช่างมืออาชีพ':
      'Scheduled inspections, emergency repair, part replacement and air piping by professional technicians.',
    'ให้คำปรึกษาด้านระบบ': 'System Consulting',
    'วิเคราะห์ปริมาณลมที่ต้องใช้ ออกแบบระบบ และแนะนำแนวทางประหยัดพลังงานให้โรงงาน':
      'We size your air demand, design the system and advise on energy savings for your plant.',
    'บริษัท เอส - คอมเพรสเซอร์ จำกัด (S-COMPRESSOR COMPANY LIMITED) จดทะเบียนเมื่อวันที่ 3 มีนาคม 2553 ด้วยทุนจดทะเบียน 5,000,000 บาท ดำเนินธุรกิจจำหน่ายปั๊มลม แอร์คอมเพรสเซอร์สำหรับโรงงานทุกชนิด และอะไหล่':
      'S-COMPRESSOR COMPANY LIMITED was registered on 3 March 2010 with registered capital of THB 5,000,000. We supply air compressors for every kind of factory, together with their spare parts.',
    'เรามุ่งมั่นส่งมอบสินค้าคุณภาพและบริการหลังการขายที่ไว้วางใจได้ ด้วยความรู้ความเข้าใจในงานอุตสาหกรรมและทีมงานที่พร้อมดูแลลูกค้าอย่างต่อเนื่อง':
      'We are committed to quality products and dependable after-sales service, backed by real industrial know-how and a team that stays with our customers for the long run.',
    'ประสบการณ์ในวงการลมอัดอุตสาหกรรมมากกว่า 15 ปี': 'Over 15 years in industrial compressed air',
    'สต็อกอะไหล่พร้อมส่ง ลดเวลาหยุดเดินเครื่อง': 'Spare parts in stock, ready to ship — less downtime',
    'ทีมช่างพร้อมออกหน้างานทั่วประเทศ': 'Service technicians available nationwide',
    'สินค้าแนะนำ': 'Featured Products',
    'คัดสรรเครื่องปั๊มลมและอุปกรณ์ที่โรงงานอุตสาหกรรมเลือกใช้มากที่สุด':
      'The compressors and equipment most often chosen by industrial plants.',
    'ปั๊มลมสกรู (Screw Compressor)': 'Screw Compressor',
    'เดินเครื่องต่อเนื่อง เสียงเงียบ เหมาะกับสายการผลิตที่ต้องการลมสม่ำเสมอ':
      'Continuous duty and quiet running — ideal for production lines needing steady air.',
    'ปั๊มลมลูกสูบ (Piston Compressor)': 'Piston Compressor',
    'ทนทาน ดูแลรักษาง่าย คุ้มค่าสำหรับงานทั่วไปและโรงงานขนาดเล็กถึงกลาง':
      'Durable and easy to service — great value for general work and small to mid-size plants.',
    'เครื่องทำลมแห้ง (Air Dryer)': 'Air Dryer',
    'กำจัดความชื้นในระบบลม ปกป้องเครื่องจักรและคุณภาพชิ้นงานปลายทาง':
      'Removes moisture from the air system, protecting machinery and product quality downstream.',
    'ชุดไส้กรองและอะไหล่สิ้นเปลือง': 'Filter Kits & Consumables',
    'ไส้กรองอากาศ ไส้กรองน้ำมัน ชุดแยกน้ำมัน พร้อมส่งครบทุกรุ่น':
      'Air filters, oil filters and oil separators in stock for every model.',
    'โซลูชันลมอัดที่ยั่งยืน และบริการที่เป็นเลิศ': 'Sustainable compressed air solutions and outstanding service',
    'คือกุญแจสู่ความสำเร็จของท่าน': 'are the key to your success',

    /* ---------- หน้าเกี่ยวกับเรา ---------- */
    'เกี่ยวกับเรา | บริษัท เอส-คอมเพรสเซอร์ จำกัด': 'About Us | S-COMPRESSOR CO., LTD.',
    'ประวัติและข้อมูลบริษัท เอส - คอมเพรสเซอร์ จำกัด จดทะเบียน 3 มีนาคม 2553 ทุนจดทะเบียน 5,000,000 บาท ผู้จำหน่ายปั๊มลม แอร์คอมเพรสเซอร์และอะไหล่':
      'Company profile of S-COMPRESSOR CO., LTD. — registered 3 March 2010 with capital of THB 5,000,000, supplying air compressors and spare parts.',
    'เกี่ยวกับ S-COMPRESSOR CO., LTD.': 'About S-COMPRESSOR CO., LTD.',
    'เรื่องราวของเรา': 'Our Story',
    'บริษัท เอส - คอมเพรสเซอร์ จำกัด (S-COMPRESSOR COMPANY LIMITED) ก่อตั้งและจดทะเบียนเมื่อวันที่ 3 มีนาคม 2553 ด้วยทุนจดทะเบียน 5,000,000 บาท สำนักงานตั้งอยู่ที่ตำบลบางพลีใหญ่ อำเภอบางพลี จังหวัดสมุทรปราการ ซึ่งเป็นศูนย์กลางของนิคมอุตสาหกรรมในเขตปริมณฑล':
      'S-COMPRESSOR COMPANY LIMITED was founded and registered on 3 March 2010 with registered capital of THB 5,000,000. Our office is in Bang Phli Yai, Bang Phli, Samut Prakan — at the centre of the industrial estates surrounding Bangkok.',
    'เราประกอบธุรกิจจำหน่ายปั๊มลมและแอร์คอมเพรสเซอร์สำหรับโรงงานทุกชนิด รวมถึงอะไหล่และอุปกรณ์ต่อพ่วงในระบบลมอัด ด้วยประสบการณ์ที่สั่งสมมาอย่างต่อเนื่อง เราเข้าใจดีว่าลมอัดคือหัวใจของสายการผลิต การหยุดเดินเครื่องเพียงชั่วโมงเดียวหมายถึงต้นทุนที่สูญเสียไป':
      'We supply air compressors for factories of every kind, along with the spare parts and accessories that go with them. Years of hands-on experience have taught us that compressed air is the heart of a production line — a single hour of downtime is a real cost.',
    'ทีมงานของเราจึงให้ความสำคัญกับการตอบสนองที่รวดเร็ว การมีอะไหล่พร้อมส่ง และการให้คำแนะนำที่ตรงกับหน้างานจริงของลูกค้าแต่ละราย':
      'That is why our team focuses on fast response, parts held ready to ship, and advice that fits each customer’s actual site conditions.',
    'สินค้าคุณภาพจากผู้ผลิตที่ได้มาตรฐาน': 'Quality products from certified manufacturers',
    'ราคายุติธรรมและโปร่งใส': 'Fair, transparent pricing',
    'บริการหลังการขายที่ดูแลต่อเนื่อง': 'After-sales service that keeps going',
    'วิสัยทัศน์ พันธกิจ และค่านิยม': 'Vision, Mission & Values',
    'สิ่งที่เรายึดถือในการทำงานกับลูกค้าอุตสาหกรรมทุกราย': 'The principles behind every industrial project we take on.',
    'วิสัยทัศน์': 'Vision',
    'เป็นผู้จำหน่ายและผู้ให้บริการระบบลมอัดที่โรงงานอุตสาหกรรมไทยนึกถึงเป็นอันดับแรก ด้วยสินค้าคุณภาพและบริการที่ไว้วางใจได้':
      'To be the first name Thai factories think of for compressed air equipment and service, through quality products and dependable support.',
    'พันธกิจ': 'Mission',
    'คัดสรรสินค้าที่เหมาะสมกับหน้างานจริง ส่งมอบตรงเวลา และดูแลหลังการขายอย่างต่อเนื่อง เพื่อให้สายการผลิตของลูกค้าเดินได้ไม่สะดุด':
      'To select equipment that suits the real site, deliver on time and support it continuously, so our customers’ production never stalls.',
    'ค่านิยม': 'Values',
    'ซื่อสัตย์ ตรงไปตรงมา รับผิดชอบต่องานที่ทำ และพัฒนาความรู้ด้านเทคนิคอย่างสม่ำเสมอเพื่อเป็นที่ปรึกษาที่ดีของลูกค้า':
      'Honesty, straight talk, accountability for our work, and continually sharpening our technical knowledge so we can advise customers well.',
    'ข้อมูลนิติบุคคล': 'Company Information',
    'ข้อมูลจดทะเบียนของบริษัท': 'Official registration details',
    'ชื่อนิติบุคคล': 'Registered name',
    'วันที่จดทะเบียน': 'Registration date',
    '3 มีนาคม 2553': '3 March 2010',
    'ทุนจดทะเบียน': 'Registered capital',
    '5,000,000 บาท': 'THB 5,000,000',
    'สถานะ': 'Status',
    'ยังดำเนินกิจการอยู่': 'Active',
    'ประเภทธุรกิจ': 'Business',
    'จำหน่ายปั๊มลม แอร์คอมเพรสเซอร์ในโรงงานทุกชนิด และอะไหล่':
      'Sale of air compressors for every kind of factory, and their spare parts',
    'หมวดธุรกิจ': 'Business category',
    'การขายส่งเครื่องจักรและอุปกรณ์อื่น ๆ ซึ่งมิได้จัดประเภทไว้ในที่อื่น':
      'Wholesale of other machinery and equipment not elsewhere classified',
    'สำนักงานและคลังสินค้า S-Compressor': 'S-Compressor office and warehouse',
    'เส้นทางการเติบโต': 'Our Journey',
    'ก้าวสำคัญของบริษัทตั้งแต่เริ่มก่อตั้ง': 'Milestones since the company was founded.',
    '2553': '2010',
    '2556': '2013',
    '2560': '2017',
    'ก่อตั้งบริษัท': 'Company founded',
    'จดทะเบียนจัดตั้งบริษัทเมื่อ 3 มีนาคม 2553 ด้วยทุนจดทะเบียน 5,000,000 บาท เริ่มต้นจากการจำหน่ายปั๊มลมและอะไหล่':
      'Registered on 3 March 2010 with capital of THB 5,000,000, starting out in the sale of air compressors and spare parts.',
    'ขยายคลังอะไหล่': 'Spare parts warehouse expanded',
    'เพิ่มสต็อกอะไหล่สิ้นเปลืองให้ครอบคลุมหลายยี่ห้อ เพื่อลดเวลารอคอยของลูกค้าโรงงาน':
      'Consumable parts stock widened across many brands to cut waiting time for factory customers.',
    'เปิดทีมบริการหน้างาน': 'On-site service team launched',
    'จัดตั้งทีมช่างบริการติดตั้ง ตรวจเช็คตามระยะ และซ่อมฉุกเฉิน ออกปฏิบัติงานถึงโรงงานลูกค้า':
      'A technician team was formed for installation, scheduled inspection and emergency repair at customer sites.',
    'ปัจจุบัน': 'Today',
    'ที่ปรึกษาระบบลมอัดครบวงจร': 'Full-service compressed air partner',
    'ให้บริการตั้งแต่ออกแบบระบบ เลือกขนาดเครื่อง วางระบบท่อลม ไปจนถึงแผนบำรุงรักษาและการประหยัดพลังงาน':
      'From system design and machine sizing to air piping, maintenance planning and energy savings.',
    'ทำไมต้องเลือกเรา': 'Why Choose Us',
    'เหตุผลที่โรงงานอุตสาหกรรมเลือกทำงานกับ S-Compressor': 'Why industrial plants choose to work with S-Compressor.',
    'สินค้าคุณภาพ': 'Quality Products',
    'คัดเลือกเครื่องและอะไหล่ที่ได้มาตรฐาน ใช้งานจริงในโรงงานอุตสาหกรรมได้ยาวนาน':
      'Machines and parts selected to meet standards and to last in real industrial use.',
    'ตอบสนองรวดเร็ว': 'Fast Response',
    'ตอบกลับคำขอใบเสนอราคาและแจ้งซ่อมอย่างรวดเร็ว ลดเวลาหยุดเดินเครื่องให้น้อยที่สุด':
      'Quick replies to quotation requests and repair calls, keeping downtime as short as possible.',
    'ทีมช่างชำนาญงาน': 'Skilled Technicians',
    'ทีมงานที่ผ่านงานระบบลมอัดหลากหลายประเภท เข้าใจหน้างานจริงของโรงงาน':
      'A team that has worked across many types of compressed air systems and understands the factory floor.',
    'ช่วยลดต้นทุน': 'Lower Operating Cost',
    'แนะนำแนวทางใช้พลังงานอย่างคุ้มค่า และวางแผนบำรุงรักษาเพื่อยืดอายุเครื่องจักร':
      'Advice on energy-efficient operation and maintenance planning that extends machine life.',

    /* ---------- หน้าสินค้าและบริการ ---------- */
    'สินค้าและบริการ | S-COMPRESSOR CO., LTD.': 'Products & Services | S-COMPRESSOR CO., LTD.',
    'ปั๊มลมสกรู ปั๊มลมลูกสูบ ออยล์ฟรี เครื่องทำลมแห้ง ถังเก็บลม อะไหล่ปั๊มลมทุกรุ่น พร้อมบริการติดตั้ง ซ่อมบำรุง และที่ปรึกษาระบบลมอัด':
      'Screw, piston and oil-free compressors, air dryers, receiver tanks and spare parts for every model — plus installation, maintenance and compressed air consulting.',
    'แค็ตตาล็อกสินค้า': 'Product Catalogue',
    'ปั๊มลม อุปกรณ์ปรับสภาพลม และอะไหล่สำหรับโรงงานอุตสาหกรรมทุกประเภท เลือกดูตามหมวดหมู่ด้านล่าง':
      'Compressors, air treatment equipment and spare parts for every type of plant. Browse by category below.',
    'ปั๊มลม / คอมเพรสเซอร์': 'Compressors',
    'อุปกรณ์ปรับสภาพลม': 'Air Treatment',
    'อะไหล่และอุปกรณ์': 'Parts & Accessories',
    'ปั๊มลมสกรู': 'Screw Compressor',
    'เหมาะกับโรงงานที่ใช้ลมต่อเนื่องตลอดกะการผลิต เสียงเงียบ แรงดันคงที่ มีให้เลือกทั้งแบบสายพานและไดเร็คไดรฟ์':
      'For plants using air continuously through the shift — quiet, with stable pressure, in belt-drive or direct-drive versions.',
    'ปั๊มลมลูกสูบ': 'Piston Compressor',
    'ทนทาน ซ่อมบำรุงง่าย คุ้มค่ากับงานที่ใช้ลมเป็นช่วง ๆ มีทั้งแบบสายพานและแบบโรตารี่ขนาดเล็ก':
      'Durable and easy to maintain, ideal for intermittent air demand. Belt-driven and compact rotary versions available.',
    'ปั๊มลมออยล์ฟรี': 'Oil-Free Compressor',
    'ลมสะอาดปราศจากน้ำมัน เหมาะกับอุตสาหกรรมอาหาร ยา อิเล็กทรอนิกส์ และงานพ่นสีที่ต้องการความสะอาดสูง':
      'Clean, oil-free air for food, pharmaceutical, electronics and paint applications that demand high purity.',
    'เครื่องทำลมแห้ง': 'Air Dryer',
    'กำจัดความชื้นในระบบลมอัด ป้องกันสนิมในท่อและความเสียหายของเครื่องจักรปลายทาง':
      'Removes moisture from the compressed air system, preventing rust in the piping and damage downstream.',
    'ถังเก็บลม': 'Air Receiver Tank',
    'ช่วยรักษาแรงดันให้คงที่ ลดการทำงานหนักของปั๊มลม มีหลายขนาดความจุให้เลือกตามระบบ':
      'Keeps pressure steady and eases the load on the compressor. Available in a range of capacities.',
    'ชุดกรองลมและปรับแรงดัน': 'Filter & Regulator Sets',
    'กรองฝุ่น น้ำ และละอองน้ำมันออกจากระบบ พร้อมชุดปรับแรงดันให้เหมาะกับเครื่องจักรแต่ละจุด':
      'Removes dust, water and oil mist, with regulators to set the right pressure at each machine.',
    'ไส้กรองและอะไหล่สิ้นเปลือง': 'Filters & Consumables',
    'ไส้กรองอากาศ ไส้กรองน้ำมัน ชุดแยกน้ำมัน สายพาน วาล์ว และน้ำมันหล่อลื่นเฉพาะทาง พร้อมส่ง':
      'Air filters, oil filters, oil separators, belts, valves and specialised lubricants — ready to ship.',
    'อุปกรณ์ระบบท่อลม': 'Air Piping Accessories',
    'ท่อลม ข้อต่อ วาล์ว เกจวัดแรงดัน และอุปกรณ์ระบายน้ำอัตโนมัติ สำหรับงานวางระบบในโรงงาน':
      'Piping, fittings, valves, pressure gauges and automatic drains for plant installation work.',
    'มากกว่าการขายเครื่อง เราดูแลระบบลมอัดของคุณตลอดอายุการใช้งาน':
      'More than selling machines — we look after your compressed air system for its whole working life.',
    'ติดตั้งเครื่องและวางระบบท่อลม': 'Installation & Air Piping',
    'สำรวจหน้างาน ออกแบบตำแหน่งติดตั้ง เดินระบบท่อลมให้แรงดันตกน้อยที่สุด พร้อมทดสอบระบบก่อนส่งมอบ':
      'Site survey, installation layout, piping designed for minimum pressure drop, and full testing before handover.',
    'ตรวจเช็คตามระยะ (PM)': 'Preventive Maintenance (PM)',
    'วางแผนบำรุงรักษาเชิงป้องกันตามชั่วโมงการทำงาน เปลี่ยนอะไหล่ตามรอบ พร้อมรายงานผลการตรวจทุกครั้ง':
      'Maintenance planned around running hours, parts replaced on schedule, with an inspection report every visit.',
    'ซ่อมฉุกเฉินหน้างาน': 'Emergency On-Site Repair',
    'รับแจ้งเหตุเครื่องเสีย วิเคราะห์อาการ และเข้าแก้ไขถึงโรงงาน เพื่อให้สายการผลิตกลับมาเดินได้เร็วที่สุด':
      'We take the breakdown call, diagnose the fault and fix it at your plant so production restarts as fast as possible.',
    'คำนวณปริมาณลมที่ต้องใช้ เลือกขนาดเครื่องให้เหมาะสม และแนะนำแนวทางลดการใช้พลังงานของระบบ':
      'We calculate your air demand, size the machine correctly and advise on cutting the system’s energy use.',
    'จัดส่งอะไหล่ทั่วประเทศ': 'Nationwide Parts Delivery',
    'สต็อกอะไหล่พร้อมส่ง จัดส่งถึงโรงงานทั่วประเทศ พร้อมยืนยันความเข้ากันได้ของรุ่นก่อนจัดส่งทุกครั้ง':
      'Parts held in stock and shipped to plants nationwide, with model compatibility confirmed before every dispatch.',
    'อบรมการใช้งานเบื้องต้น': 'Basic Operator Training',
    'สอนทีมช่างของโรงงานให้ดูแลเครื่องเบื้องต้นได้เอง ทั้งการอ่านค่าแรงดัน การระบายน้ำ และการเปลี่ยนไส้กรอง':
      'We train your in-house technicians in day-to-day care: reading pressure, draining condensate and changing filters.',
    'ขั้นตอนการทำงาน': 'How We Work',
    'ตั้งแต่ติดต่อครั้งแรกจนถึงการดูแลหลังการขาย': 'From your first enquiry through to after-sales care.',
    'รับโจทย์และสำรวจหน้างาน': 'Brief & site survey',
    'พูดคุยความต้องการใช้ลม ตรวจสอบพื้นที่ติดตั้งและระบบเดิมที่มีอยู่':
      'We discuss your air requirement and inspect the installation area and any existing system.',
    'เสนอแนวทางและใบเสนอราคา': 'Proposal & quotation',
    'สรุปรุ่นเครื่องและอุปกรณ์ที่เหมาะสม พร้อมราคาและระยะเวลาส่งมอบที่ชัดเจน':
      'We recommend the right models and equipment with clear pricing and delivery times.',
    'ติดตั้งและทดสอบระบบ': 'Installation & testing',
    'ติดตั้งโดยทีมช่าง ทดสอบการทำงาน และสอนการใช้งานให้ทีมของลูกค้า':
      'Our technicians install the system, test it and train your team to operate it.',
    'ดูแลหลังการขาย': 'After-sales care',
    'วางแผนตรวจเช็คตามระยะ จัดหาอะไหล่ และพร้อมเข้าแก้ไขเมื่อเกิดปัญหา':
      'Scheduled inspections, parts supply and a team ready to respond when something goes wrong.',
    'คำถามที่พบบ่อย': 'Frequently Asked Questions',
    'เลือกขนาดปั๊มลมอย่างไรให้เหมาะกับโรงงาน': 'How do I choose the right compressor size for my plant?',
    'ต้องดูปริมาณลมที่เครื่องจักรทุกตัวใช้รวมกัน (CFM) แรงดันใช้งาน (bar) และลักษณะการใช้งานว่าต่อเนื่องหรือเป็นช่วง ทีมงานของเรายินดีช่วยคำนวณและแนะนำรุ่นที่เหมาะสมโดยไม่มีค่าใช้จ่าย':
      'It depends on the total air consumption of all your machines (CFM), the working pressure (bar) and whether demand is continuous or intermittent. Our team is happy to calculate this and recommend a suitable model free of charge.',
    'มีอะไหล่สำหรับปั๊มลมยี่ห้ออื่นหรือไม่': 'Do you carry parts for other compressor brands?',
    'เรามีอะไหล่สิ้นเปลืองครอบคลุมหลายยี่ห้อและหลายรุ่น กรุณาแจ้งยี่ห้อ รุ่น และหมายเลขเครื่อง (Serial No.) เพื่อให้เราตรวจสอบความเข้ากันได้ก่อนเสนอราคา':
      'We stock consumable parts for many brands and models. Please tell us the brand, model and serial number so we can confirm compatibility before quoting.',
    'ควรตรวจเช็คปั๊มลมบ่อยแค่ไหน': 'How often should a compressor be serviced?',
    'โดยทั่วไปแนะนำให้ตรวจเช็คตามชั่วโมงการทำงาน เช่น ทุก 500-2,000 ชั่วโมง ขึ้นอยู่กับชนิดเครื่องและสภาพแวดล้อมการใช้งาน เราสามารถจัดทำแผนบำรุงรักษาเฉพาะสำหรับโรงงานของท่านได้':
      'Generally by running hours — every 500 to 2,000 hours depending on the machine type and operating environment. We can prepare a maintenance plan specific to your plant.',
    'ให้บริการพื้นที่ใดบ้าง': 'Which areas do you serve?',
    'สำนักงานตั้งอยู่ที่บางพลี จังหวัดสมุทรปราการ ให้บริการในเขตกรุงเทพฯ ปริมณฑล และนิคมอุตสาหกรรมทั่วประเทศ สำหรับการจัดส่งอะไหล่สามารถจัดส่งได้ทั่วประเทศ':
      'Our office is in Bang Phli, Samut Prakan. We serve Bangkok, the surrounding provinces and industrial estates nationwide, and we ship spare parts throughout Thailand.',
    'ต้องการใบเสนอราคาหรือคำแนะนำด้านเทคนิค?': 'Need a quotation or technical advice?',
    'ส่งรายละเอียดหน้างานมาให้เรา ทีมงานจะติดต่อกลับภายใน 24 ชั่วโมงทำการ':
      'Send us your site details and our team will reply within 24 business hours.',

    /* ---------- หน้าผลงาน ---------- */
    'ผลงานและภาพบรรยากาศ | เอส-คอมเพรสเซอร์': 'Gallery | S-COMPRESSOR CO., LTD.',
    'ภาพผลงานติดตั้งปั๊มลม งานวางระบบท่อลม งานซ่อมบำรุง และคลังอะไหล่ของบริษัท เอส - คอมเพรสเซอร์ จำกัด':
      'Photos of compressor installations, air piping work, maintenance jobs and the spare parts warehouse of S-COMPRESSOR CO., LTD.',
    'ผลงานและภาพบรรยากาศ': 'Our Work',
    'แกลเลอรี': 'Gallery',
    'ตัวอย่างงานติดตั้ง งานบริการ และคลังสินค้าของเรา คลิกที่ภาพเพื่อดูขนาดเต็ม':
      'A look at our installation work, service jobs and warehouse. Click any image to view it full size.',
    'งานติดตั้ง': 'Installation',
    'งานบริการ': 'Service',
    'คลังสินค้า': 'Warehouse',
    'สินค้า HITACHI': 'HITACHI products',

    /* ---------- รูปชุดที่ 2 จากลูกค้า (20 ต.ค. 2569) ---------- */
    'ปั๊มลมสกรู HITACHI NEXT Series ที่เราส่งมอบ': 'HITACHI NEXT Series screw compressor we supplied',
    'ปั๊มลมสกรูออยล์ฟรี เตรียมส่งมอบหน้างาน': 'Oil-free screw compressor prepared for delivery',
    'ปั๊มลมสกรูที่ติดตั้งแล้วในโรงงาน': 'Screw compressor installed in a plant',
    'ปั๊มลมลูกสูบ HITACHI BEBICON พร้อมถังลม': 'HITACHI BEBICON piston compressor with receiver tank',
    'เครื่องทำลมแห้ง ORION หน้างาน': 'ORION air dryer on site',
    'เครื่องทำลมแห้งหลายขนาดให้เลือก': 'Air dryers in a range of capacities',
    'ไส้กรองและชุดกรองในระบบอัดอากาศ': 'Filter elements and compressed-air filter sets',
    'ชุดอะไหล่เปลี่ยนตามระยะของปั๊มลม': 'Scheduled service parts kit for a compressor',
    'น้ำมันปั๊มลมพร้อมส่ง': 'Compressor oil ready to ship',
    'ชั้นวางอะไหล่ในคลังสินค้า': 'Parts racking in our warehouse',
    'คลังอะไหล่จัดแยกตามประเภท': 'Warehouse stock sorted by part type',
    'สต็อกอะไหล่พร้อมจัดส่ง': 'Parts in stock ready for despatch',
    'น้ำมันปั๊มลมในคลังสินค้า': 'Compressor oil in the warehouse',
    'น้ำมันและสารหล่อลื่นหลายชนิด': 'A range of oils and lubricants',
    'อะไหล่เข้าคลังรอตรวจรับ': 'Incoming parts awaiting goods-in check',
    'ชิ้นส่วนหัวอัดสกรูระหว่างงาน Overhaul': 'Screw airend components during an overhaul',
    'ถอดหัวอัดออกตรวจสภาพก่อนประกอบกลับ': 'Airend stripped for inspection before reassembly',
    'ถังลม (Air Tank)': 'Air Tank',
    'ถังเก็บลมและระบบท่อลมในโรงงาน': 'Receiver tank and air pipework in a plant',

    /* ---------- หน้าสินค้าแบบ 5 หมวด จบหน้าเดียว (14 ต.ค. 2569) ---------- */
    'เดินเครื่องต่อเนื่อง ลมสม่ำเสมอ เสียงเงียบ มีทั้งแบบมีน้ำมันและออยล์ฟรี ครบทุกขนาด': 'Continuous duty, steady air and low noise. Oil-flooded and oil-free, in every size.',
    'ทนทาน ดูแลรักษาง่าย มีทั้งแบบมีถังลม แบบตู้เก็บเสียง และแบบเคลื่อนที่': 'Durable and easy to maintain. Tank-mounted, sound-proof cabinet and portable types.',
    'ถังเก็บลมแนวตั้งและแนวนอน มีหลายขนาด พร้อมชุดกรองและวาล์วระบายน้ำ': 'Vertical and horizontal receiver tanks in a range of sizes, with filters and drain valves.',
    'ไส้กรอง ชุดแยกน้ำมัน หัวอัด สายพาน และน้ำมันปั๊มลม ครบทุกรุ่น รับจัดหาได้ทุกยี่ห้อ': 'Filters, oil separators, airends, belts and compressor oil for every model, sourced for any brand.',
    'เครื่องปั๊มลมสกรู HITACHI NEXT Series': 'HITACHI NEXT Series screw air compressor',
    'เครื่องปั๊มลมสกรูพร้อมส่งมอบ': 'Screw air compressor ready for handover',
    'เครื่องปั๊มลมสกรูออยล์ฟรีขนาดใหญ่': 'Large oil-free screw air compressor',
    'ปั๊มลมลูกสูบแบบสายพาน พร้อมถังลม': 'Belt-drive piston air compressor with receiver tank',
    'ปั๊มลมลูกสูบแบบขับตรง': 'Direct-drive piston air compressor',
    'ปั๊มลมลูกสูบแบบเคลื่อนที่': 'Portable piston air compressor',
    'เครื่องทำลมแห้ง ORION': 'ORION air dryer',
    'เครื่องทำลมแห้งพร้อมติดตั้ง': 'Air dryer ready for installation',
    'เครื่องทำลมแห้งที่ติดตั้งแล้วหน้างาน': 'Air dryer installed on site',
    'ถังเก็บลมแนวตั้งพร้อมชุดกรอง': 'Vertical receiver tank with filter set',
    'ถังเก็บลมที่ติดตั้งในห้องปั๊มลม': 'Receiver tank installed in a compressor room',
    'อะไหล่หัวอัดเครื่องปั๊มลม': 'Compressor airend spare parts',
    'โรเตอร์สกรูของหัวอัด': 'Screw rotors from an airend',
    'หัวปั๊มลมลูกสูบ': 'Piston compressor pump head',
    'ภาพงานติดตั้ง งานบริการ และเครื่องที่เราส่งมอบจริงหน้างาน คลิกที่ภาพเพื่อดูขนาดเต็ม': 'Photographs of our own installation and service work and the machines we have handed over on site. Click an image for the full size.',

    /* ---------- คำบรรยายรูปงานจริงของลูกค้า (7 ต.ค. 2569) ---------- */
    'งานติดตั้งเครื่องปั๊มลมและถังเก็บลมในห้องปั๊มลม': 'Compressor and receiver tank installed in a compressor room',
    'ชุดกรองลมและชุดดักน้ำติดตั้งบนผนัง': 'Wall-mounted air filters and water traps',
    'ชุดกรองลมและวาล์วที่ทางออกถังเก็บลม': 'Air filters and valves at the receiver tank outlet',
    'ชุดกรองในระบบอัดอากาศพร้อมวาล์วระบาย': 'Compressed-air filter set with drain valves',
    'ตรวจสอบค่าการทำงานจากหน้าจอควบคุม': 'Checking running values on the control panel',
    'ติดตั้งตู้ควบคุมไฟฟ้าของระบบลมอัด': 'Electrical control panel installed for a compressed-air system',
    'ติดตั้งถังเก็บลม เครื่องปั๊มลม และเครื่องทำลมแห้งครบชุด': 'Complete install: receiver tank, compressor and air dryer',
    'ติดตั้งถังเก็บลมพร้อมเครื่องทำลมแห้งในห้องปั๊มลม': 'Air receiver tank and dryer installed in a compressor room',
    'ติดตั้งถังเก็บลมสองใบพร้อมเดินระบบท่อลม': 'Two receiver tanks installed with air pipework',
    'ติดตั้งวาล์วระบายน้ำอัตโนมัติใต้ถังเก็บลม': 'Automatic drain valve fitted under a receiver tank',
    'ติดตั้งหัวอัดชุดใหม่เข้ากับเครื่อง': 'Fitting a replacement airend to the machine',
    'ติดตั้งเครื่องทำลมแห้งพร้อมเดินท่อลม': 'Air dryer installed together with its pipework',
    'ติดตั้งเครื่องทำลมแห้งในโรงงานแปรรูปไม้': 'Air dryer installed in a timber processing plant',
    'ตู้ควบคุมไฟฟ้าของระบบลมอัด': 'Electrical control panel for the compressed-air system',
    'ถอดชิ้นส่วนหัวอัดออกมาตรวจสภาพ': 'Airend components stripped down for inspection',
    'ถังเก็บลมพร้อมชุดกรองลมและชุดดักน้ำ': 'Receiver tank with air filters and water traps',
    'ถังเก็บลมแนวตั้งพร้อมชุดกรองและวาล์วหน้างาน': 'Vertical receiver tank with filters and valves on site',
    'ถังเก็บลมและระบบท่อลมภายในโรงงาน': 'Receiver tank and air pipework inside a plant',
    'ทีมช่างตรวจเช็คเครื่องปั๊มลมสกรูถึงหน้างาน': 'Technicians inspecting a screw compressor on site',
    'ทีมช่างตรวจเช็คเครื่องปั๊มลมสกรูหน้างาน': 'Technicians inspecting a screw compressor on site',
    'ทีมช่างยกมอเตอร์เข้าติดตั้งระหว่างงานซ่อม': 'Technicians lifting a motor into place during a repair',
    'ทีมช่างเดินระบบท่อลมภายในโรงงาน': 'Our technicians running air pipework inside a plant',
    'ท่อลมและชุดกรองภายในห้องปั๊มลม': 'Air pipework and filters inside the compressor room',
    'ท่อเดรนน้ำที่ต่อออกจากถังเก็บลม': 'Condensate drain line from the receiver tank',
    'ปั๊มลมสกรู HITACHI NEXT Series ก่อนส่งมอบ': 'HITACHI NEXT Series screw compressor before handover',
    'ปั๊มลมสกรูออยล์ฟรีขนาดใหญ่พร้อมส่งมอบ': 'Large oil-free screw compressor ready for handover',
    'ภาพงานติดตั้ง งานบริการ และเครื่องที่เราส่งมอบจริง รวมถึงรุ่นปั๊มลมที่เราจำหน่าย คลิกที่ภาพเพื่อดูขนาดเต็ม': 'Photographs of our own installation and service work and the machines we have handed over, plus the compressor models we supply. Click an image for the full size.',
    'ภายในหัวอัดสกรูระหว่างงาน Overhaul': 'Inside a screw airend during overhaul',
    'ยกมอเตอร์ออกจากเครื่องด้วยรอกโซ่': 'Lifting a motor off the machine with a chain hoist',
    'ยกมอเตอร์เข้าติดตั้งกลับหลังซ่อม': 'Refitting the motor after repair',
    'ห้องปั๊มลมที่จัดวางเครื่องและระบบระบายความร้อนแล้ว': 'A compressor room laid out with its machines and cooling',
    'อะไหล่หัวอัดที่เตรียมส่งให้ลูกค้า': 'Airend parts prepared for despatch to a customer',
    'เครื่องทำลมแห้ง ORION พร้อมจัดส่ง': 'ORION air dryer ready to ship',
    'เครื่องทำลมแห้งพร้อมติดตั้งหน้างาน': 'Air dryer ready for site installation',
    'เครื่องทำลมแห้งและถังเก็บลมหลังติดตั้งเสร็จ': 'Air dryer and receiver tank after installation',
    'เดินท่อลมเหนือพื้นที่การผลิต': 'Air pipe run above the production floor',
    'เดินท่อลมและติดตั้งชุดกรองจากถังเก็บลม': 'Air pipework and filter set run from the receiver tank',
    'เดินท่อเดรนน้ำออกจากถังเก็บลม': 'Condensate drain line run from a receiver tank',
    'แนวท่อลมเหนือพื้นที่การผลิตในโรงงาน': 'Air pipe run above the production floor',
    'โรเตอร์สกรูหลังทำความสะอาดและตรวจสภาพ': 'Screw rotors after cleaning and inspection',
    'ชนิดเครื่องทำลมแห้ง': 'By Type',
    'ลดความชื้นในระบบลมอัด ป้องกันสนิมและความเสียหายของเครื่องจักรปลายทาง': 'Removes moisture from compressed air to prevent rust and damage to downstream machinery.',
    'เครื่องปั๊มลมสกรู (Screw Air Compressor)': 'Screw Air Compressor',
    'เครื่องปั๊มลมลูกสูบ (Piston Air Compressor)': 'Piston Air Compressor',
    'เครื่องทำลมแห้ง (Air Dryers)': 'Air Dryers',
    'อะไหล่และน้ำมัน (Sparepart & Oil Lubricant)': 'Sparepart & Oil Lubricant',
    'เดินเครื่องต่อเนื่อง เสียงเงียบ เหมาะกับสายการผลิตที่ต้องการลมสม่ำเสมอ มีทั้งแบบมีน้ำมันและออยล์ฟรี': 'Continuous duty and quiet running, for lines that need steady air. Oil-flooded and oil-free.',
    'ทนทาน ดูแลรักษาง่าย คุ้มค่าสำหรับงานทั่วไปและโรงงานขนาดเล็กถึงกลาง มีทั้งแบบตั้งพื้นและแบบเคลื่อนที่': 'Durable, easy to maintain and good value for general work and small to mid-size plants. Stationary and portable.',
    'ไส้กรองอากาศ ไส้กรองน้ำมัน ชุดแยกน้ำมัน หัวปั๊ม และน้ำมันปั๊มลม ครบทุกรุ่น': 'Air and oil filters, oil separators, pump heads and compressor oil for every model.',
    'อะไหล่ปั๊มลมและน้ำมันหล่อลื่น': 'Compressor spare parts and lubricants',
    'ถังลมแนวตั้ง': 'Vertical air receiver tank',
    'ถังลมแนวนอน': 'Horizontal air receiver tank',
    'สต็อกอะไหล่พร้อมส่ง ยืนยันความเข้ากันได้ของรุ่นก่อนจัดส่งทุกครั้ง ส่งถึงโรงงานทั่วประเทศ': 'Parts in stock and ready to ship. We confirm model compatibility before every despatch, delivered to plants nationwide.',

    /* ---------- โครงหมวดสินค้า/บริการตามที่ลูกค้าแจ้ง (6 ต.ค. 2569) ---------- */
    'เครื่องปั๊มลมสกรู': 'Screw Air Compressor',
    'เครื่องปั๊มลมลูกสูบ': 'Piston Air Compressor',
    'ถังลม': 'Air Tank',
    'อะไหล่และน้ำมัน': 'Sparepart & Oil Lubricant',
    'น้ำมันและสารหล่อลื่น': 'Compressor Oils',
    'ถังลมแนวตั้ง (Vertical)': 'Vertical',
    'ถังลมแนวนอน (Horizontal)': 'Horizontal',
    'ถังลมแรงดันสูง (High Pressure)': 'High Pressure',
    'ประหยัดพื้นที่ติดตั้ง เหมาะกับห้องปั๊มลมที่พื้นที่จำกัด มีให้เลือกหลายขนาดตั้งแต่ถังเล็กจนถึงขนาดโรงงาน': 'Saves floor space, for compressor rooms that are tight for room. Sizes from small tanks up to plant scale.',
    'ติดตั้งคู่กับเครื่องปั๊มลมได้สะดวก เหมาะกับพื้นที่ที่มีความสูงจำกัด หรือใช้เป็นถังพักลมเสริมหน้างาน': 'Easy to pair with a compressor, for areas with limited headroom or as an extra receiver out on the floor.',
    'สำหรับระบบลมแรงดันสูงเกินระบบปกติ ผลิตตามมาตรฐานถังรับแรงดัน พร้อมวาล์วนิรภัยและจุดระบายน้ำ': 'For systems above normal line pressure, built to pressure-vessel standard with a safety valve and drain point.',
    'น้ำมันปั๊มลมสกรู': 'Screw Compressor Oil',
    'น้ำมันปั๊มลมลูกสูบ': 'Piston Compressor Oil',
    'จาระบีและสารหล่อลื่น': 'Grease & Lubricants',
    'น้ำมันหล่อลื่นสำหรับปั๊มลมสกรู มีทั้งเกรดแร่และเกรดสังเคราะห์ เลือกตามชั่วโมงการใช้งานและรอบเปลี่ยนถ่าย': 'Lubricating oil for screw compressors in mineral and synthetic grades, chosen by running hours and change interval.',
    'น้ำมันหล่อลื่นสำหรับปั๊มลมลูกสูบ ช่วยลดการสึกหรอของแหวนลูกสูบและกระบอกสูบ ยืดอายุหัวปั๊ม': 'Lubricating oil for piston compressors, reducing ring and cylinder wear and extending pump head life.',
    'จาระบีลูกปืนมอเตอร์ สเปรย์หล่อลื่น และสารหล่อลื่นเฉพาะทางสำหรับงานบำรุงรักษาเครื่องปั๊มลม': 'Motor bearing grease, lubricating sprays and specialist lubricants for compressor maintenance work.',
    'ไส้กรองอากาศ ไส้กรองน้ำมัน ชุดแยกน้ำมัน วาล์ว สายพาน และหัวปั๊ม ครบทุกรุ่น รับจัดหาได้ทุกยี่ห้อ': 'Air and oil filters, oil separators, valves, belts and pump heads for every model, sourced for any brand.',
    'มากกว่าการขายเครื่อง เราออกแบบ ติดตั้ง และดูแลระบบลมอัดของคุณตลอดอายุการใช้งาน': 'More than selling machines: we design, install and look after your compressed-air system for its whole life.',
    'ตรวจเช็คเครื่องปั๊มลม': 'Compressor Inspection',
    'ตรวจสภาพเครื่องตามระยะชั่วโมงการทำงาน วัดค่าแรงดันและอุณหภูมิ ตรวจไส้กรองและน้ำมัน พร้อมสรุปผลและข้อแนะนำทุกครั้ง': 'Inspection on the running-hour schedule: pressure and temperature readings, filters and oil checked, with findings and advice reported every visit.',
    'ทีมช่างเข้าตรวจเช็คเครื่องปั๊มลมถึงหน้างาน': 'Service technicians inspecting a compressor on site',
    'สำรวจหน้างาน คำนวณปริมาณลมที่ต้องใช้ เลือกขนาดเครื่องให้เหมาะกับการผลิต แล้วติดตั้งและทดสอบระบบก่อนส่งมอบ': 'We survey the site, calculate the air demand, size the machine to the production line, then install and test the system before handover.',
    'งานออกแบบและติดตั้งเครื่องปั๊มลมในโรงงาน': 'Compressor design and installation work in a plant',
    'ออกแบบและติดตั้งระบบระบายความร้อนและห้องปั๊มลม': 'Cooling System & Compressor Room',
    'วางผังห้องปั๊มลม ระบบระบายอากาศและระบายความร้อน ให้เครื่องทำงานที่อุณหภูมิเหมาะสม ลดการตัดการทำงานและยืดอายุเครื่อง': 'Compressor room layout, ventilation and heat rejection, so the machine runs at the right temperature with fewer trips and a longer life.',
    'ออกแบบและติดตั้งท่อลมในห้องปั๊มลม': 'Air Piping in the Compressor Room',
    'เดินท่อลมภายในห้องปั๊มลม จัดวางวาล์วและจุดต่อให้ซ่อมบำรุงได้ง่าย และลดแรงดันตกตั้งแต่ต้นระบบ': 'Air pipework inside the compressor room, with valves and take-offs placed for easy maintenance and low pressure drop from the start.',
    'ออกแบบและติดตั้งท่อลมในโรงงาน': 'Factory Air Piping',
    'วางแนวท่อลมจากห้องปั๊มลมไปยังจุดใช้งานทั่วโรงงาน เลือกขนาดท่อให้แรงดันถึงปลายทางอย่างเพียงพอ': 'Pipe runs from the compressor room to every point of use, sized so pressure still arrives where the work is.',
    'ติดตั้งจุดดักน้ำและท่อเดรนน้ำออกจากระบบลม ป้องกันน้ำเข้าเครื่องจักรปลายทางและลดปัญหาสนิมในท่อ': 'Water traps and drain lines fitted to the air system, keeping condensate out of downstream machinery and rust out of the pipe.',
    'เดินระบบไฟฟ้าและตู้ควบคุมของเครื่องปั๊มลม ตามขนาดกำลังไฟและมาตรฐานความปลอดภัยของโรงงาน': 'Power wiring and control panels for the compressor, to its load rating and the plant safety standard.',
    'ซ่อมฉุกเฉินหน้างาน 24 ชั่วโมง': 'Emergency Repair, 24 Hours',
    'รับแจ้งเหตุเครื่องเสีย วิเคราะห์อาการ และเข้าแก้ไขถึงโรงงาน ทีมเซอร์วิสพร้อมรับสายตลอด 24 ชั่วโมง': 'Call us when a machine stops: we diagnose the fault and come to the plant. The service team answers around the clock.',
    'อะไหล่ปั๊มลมพร้อมจัดส่ง': 'Compressor spare parts ready to ship',

    /* ---------- alt รูปสินค้ารายชนิดย่อย ---------- */
    'ปั๊มลมสกรู แบบมีน้ำมัน ระบายความร้อนด้วยอากาศ': 'Air-cooled oil-flooded screw air compressor',
    'ปั๊มลมสกรู ระบายความร้อนด้วยน้ำ': 'Water-cooled screw air compressor',
    'ปั๊มลมสกรู แบบปรับรอบอินเวอร์เตอร์': 'Inverter-driven screw air compressor',
    'ปั๊มลมสกรู ออยล์ฟรี ระบายความร้อนด้วยอากาศ': 'Air-cooled oil-free screw air compressor',
    'ปั๊มลมสกรู ออยล์ฟรี ระบายความร้อนด้วยน้ำ': 'Water-cooled oil-free screw air compressor',
    'ปั๊มลมสกรู ออยล์ฟรี แบบปรับรอบอินเวอร์เตอร์': 'Inverter-driven oil-free screw air compressor',
    'ปั๊มลมลูกสูบ แบบสายพาน': 'Belt-drive piston air compressor',
    'ปั๊มลมลูกสูบ แบบขับตรง': 'Direct-drive piston air compressor',
    'ปั๊มลมลูกสูบ แบบอุตสาหกรรมขนาดใหญ่': 'Large industrial piston air compressor',
    'ปั๊มลมลูกสูบ ออยล์ฟรี แบบมีถังลม': 'Tank-mounted oil-free piston air compressor',
    'ปั๊มลมลูกสูบ ออยล์ฟรี แบบเงียบพิเศษ': 'Silent oil-free piston air compressor',
    'ปั๊มลมลูกสูบ ออยล์ฟรี แบบกะทัดรัด': 'Compact oil-free piston air compressor',
    'ปั๊มลมเคลื่อนที่ แบบใช้ไฟฟ้า': 'Electric portable air compressor',
    'ปั๊มลมเคลื่อนที่ แบบเครื่องยนต์': 'Engine-driven portable air compressor',
    'ปั๊มลมเคลื่อนที่ แบบมีล้อลากจูง': 'Trolley-mounted portable air compressor',
    'เครื่องทำลมแห้ง แบบใช้น้ำยา': 'Refrigerated compressed air dryer',

    /* ---------- ชนิดย่อยในแต่ละกลุ่มสินค้า (6 ต.ค. 2569) ---------- */
    'ระบายความร้อนด้วยอากาศ (Air Cooled)': 'Air Cooled',
    'ระบายความร้อนด้วยน้ำ (Water Cooled)': 'Water Cooled',
    'แบบปรับรอบอินเวอร์เตอร์ (Inverter)': 'Inverter / VSD',
    'แบบสายพาน (Belt Drive)': 'Belt Drive',
    'แบบขับตรง (Direct Drive)': 'Direct Drive',
    'แบบอุตสาหกรรมขนาดใหญ่ (Industrial)': 'Industrial',
    'แบบมีถังลม (Tank Mounted)': 'Tank Mounted',
    'แบบเงียบพิเศษ (Silent)': 'Silent Type',
    'แบบกะทัดรัด (Compact)': 'Compact',
    'แบบใช้ไฟฟ้า (Electric)': 'Electric',
    'แบบเครื่องยนต์ (Engine Driven)': 'Engine Driven',
    'แบบมีล้อลากจูง (Trolley)': 'Trolley',
    'แบบใช้น้ำยา (Refrigerated)': 'Refrigerated',
    'แบบสารดูดความชื้น (Desiccant)': 'Desiccant',
    'แบบแรงดันสูง (High Pressure)': 'High Pressure',
    'ใช้พัดลมระบายความร้อน ติดตั้งง่าย ไม่ต้องเดินระบบน้ำหล่อเย็น เหมาะกับโรงงานทั่วไปที่ระบายอากาศได้ดี': 'Fan-cooled and simple to install, with no cooling-water system needed. Suits most plants with good ventilation.',
    'เหมาะกับเครื่องกำลังสูงหรือห้องปั๊มลมที่ระบายความร้อนได้จำกัด คุมอุณหภูมิลมขาออกได้คงที่กว่า': 'For high-power units or compressor rooms with limited ventilation. Holds outlet air temperature steadier.',
    'ปรับรอบมอเตอร์ตามปริมาณลมที่ใช้จริง ช่วยลดค่าไฟในสายการผลิตที่ความต้องการลมไม่คงที่': 'Motor speed follows actual air demand, cutting the power bill on lines where demand varies.',
    'ลมไม่สัมผัสน้ำมันตั้งแต่ต้นทาง ติดตั้งง่าย เหมาะกับงานที่ต้องการลมสะอาดในพื้นที่ระบายอากาศได้ดี': 'Air never touches oil at any stage. Easy to install, for clean-air duties in well-ventilated areas.',
    'สำหรับงานออยล์ฟรีกำลังสูงที่เดินเครื่องต่อเนื่อง ควบคุมอุณหภูมิได้ดีกว่าแบบระบายด้วยอากาศ': 'For high-power oil-free duty running continuously, with better temperature control than air-cooled units.',
    'ได้ทั้งลมปลอดน้ำมันและประหยัดพลังงาน เหมาะกับโรงงานอาหาร ยา และอิเล็กทรอนิกส์': 'Oil-free air and energy savings together, for food, pharmaceutical and electronics plants.',
    'รอบต่ำ เสียงเบากว่าแบบขับตรง อายุการใช้งานยาว เหมาะกับงานที่ใช้ลมต่อเนื่องเป็นช่วง ๆ': 'Lower speed, quieter than direct drive and long-lived. Suits work that draws air continuously in spells.',
    'ขนาดกะทัดรัด น้ำหนักเบา ติดตั้งง่าย เหมาะกับงานซ่อมบำรุงและงานช่างทั่วไป': 'Compact, light and easy to install, for maintenance work and general workshop use.',
    'ลูกสูบหลายสูบพร้อมถังลมขนาดใหญ่ รองรับการใช้ลมปริมาณมากในโรงงาน': 'Multi-cylinder units with a large receiver tank, for heavy air consumption in a plant.',
    'ลูกสูบไม่ใช้น้ำมันในห้องอัด พร้อมถังพักลม ได้ลมสะอาดสำหรับงานที่ห้ามมีคราบน้ำมันปนเปื้อน': 'No oil in the compression chamber, with a receiver tank. Clean air for work where oil carry-over is not allowed.',
    'เสียงเบา ใช้ในพื้นที่ทำงานร่วมกับคนได้ เหมาะกับห้องแล็บ คลินิก และงานประกอบ': 'Quiet enough to run alongside people, for laboratories, clinics and assembly work.',
    'ขนาดเล็ก เคลื่อนย้ายสะดวก เหมาะกับงานที่ใช้ลมไม่มากแต่ต้องการลมปลอดน้ำมัน': 'Small and easy to move, for light air demand that still has to be oil-free.',
    'ย้ายจุดใช้งานในโรงงานได้สะดวก เสียบไฟใช้งานได้ทันที': 'Moves between points in the plant easily and runs straight off a power outlet.',
    'ใช้เครื่องยนต์เบนซินหรือดีเซล ทำงานได้ในพื้นที่ที่ไม่มีไฟฟ้า เหมาะกับงานก่อสร้างและงานภาคสนาม': 'Petrol or diesel driven, so it works where there is no power. For construction and field work.',
    'โครงมีล้อและมือจับ เข็นเข้าหน้างานได้ง่าย เหมาะกับงานซ่อมบำรุงนอกสถานที่': 'Wheeled frame with a handle, easy to push to the job. For maintenance work away from the plant.',
    'ลดอุณหภูมิลมให้ความชื้นกลั่นตัวแล้วระบายทิ้ง เป็นแบบที่ใช้กันมากที่สุดในโรงงานทั่วไป': 'Chills the air so moisture condenses and drains away. The type most plants use.',
    'ใช้สารดูดความชื้นให้จุดน้ำค้างต่ำมาก เหมาะกับงานพ่นสี งานอิเล็กทรอนิกส์ และงานที่ต้องการลมแห้งเป็นพิเศษ': 'Desiccant media for a very low dew point, for paint spraying, electronics and anywhere air must be especially dry.',
    'สำหรับระบบลมแรงดันสูง เช่น งานเป่าขวด PET และงานที่ต้องใช้แรงดันเกินระบบลมปกติ': 'For high-pressure air systems such as PET bottle blowing and any duty above normal line pressure.',

    /* ---------- การ์ดที่เติมให้แถวเต็ม (6 ต.ค. 2569) ---------- */
    'รออัปเดตรูปภาพ': 'Photo coming soon',
    'น้ำมันปั๊มลมและสารหล่อลื่น': 'Compressor Oil & Lubricants',
    'น้ำมันปั๊มลมสกรูและลูกสูบ จาระบี และสารหล่อลื่นเฉพาะทาง เลือกเกรดให้ตรงกับเครื่องและรอบการเปลี่ยนถ่าย': 'Screw and piston compressor oils, grease and specialist lubricants, graded to match your machine and its change interval.',
    'ท่อลมและข้อต่อ': 'Air Piping & Fittings',
    'ท่อลม ข้อต่อ วาล์ว และอุปกรณ์เดินระบบท่อลมในโรงงาน พร้อมบริการออกแบบและติดตั้งหน้างาน': 'Air pipe, fittings, valves and distribution hardware for factory air lines, with on-site design and installation.',

    /* ---------- ชื่อกลุ่มย่อยในแท็บสินค้า ---------- */
    'แบบมีน้ำมัน (Oil Flood)': 'Oil Flood',
    'ออยล์ฟรี (Oil Free)': 'Oil Free',
    'แบบเคลื่อนที่ (Portable)': 'Portable',

    /* ---------- กลุ่มย่อยในแท็บสินค้า (6 ต.ค. 2569) ---------- */
    'ออยล์ฟรี': 'Oil Free',
    'อะไหล่และชุดกรอง': 'Parts & Filters',
    'อุปกรณ์ลมและถังลม': 'Air Equipment & Tanks',
    'เครื่องทำลมแห้ง (ทุกแบบ)': 'Air Dryers (all types)',

    /* ---------- tab group สินค้า 2 ชั้น (6 ต.ค. 2569) ---------- */
    'เลือกหมวดจากแท็บด้านล่าง เราจำหน่ายเครื่องปั๊มลมและอุปกรณ์ในระบบลมอัดครบวงจร ทุกยี่ห้อ แจ้งรุ่นหรือสเปกที่ต้องการ ทีมงานจัดหาและเสนอราคาให้ได้': 'Pick a category from the tabs below. We supply air compressors and compressed-air equipment of every brand, end to end — tell us the model or spec you need and we will source it and quote.',
    'ห้องอัดมีน้ำมันหล่อลื่นและช่วยระบายความร้อน ให้แรงดันคงที่ ทนงานหนัก เดินเครื่องต่อเนื่องได้ตลอดกะการผลิต เป็นแบบที่โรงงานทั่วไปเลือกใช้มากที่สุด': 'Oil in the air end lubricates and carries heat away, giving steady pressure and continuous duty all shift — the type most factories choose.',
    'โครงสร้างเรียบง่าย ซ่อมบำรุงเองได้ คุ้มค่ากับงานที่ใช้ลมเป็นช่วง ๆ มีทั้งแบบพร้อมถังลมและแบบตู้เก็บเสียง': 'Simple to service in-house and cost-effective for intermittent air demand — available with a receiver tank or in a sound-proof cabinet.',
    'ลดความชื้นในระบบลมอัด ป้องกันสนิมและความเสียหายของเครื่องจักรปลายทาง มีทั้งแบบใช้น้ำยา (Refrigerated) แบบสารดูดความชื้น (Desiccant) และแบบแรงดันสูง': 'Removes moisture from compressed air to prevent rust and downstream damage — refrigerated, desiccant and high-pressure types.',
    'ชุดกรองและปรับแรงดัน (F.R.L.) วาล์ว กระบอกลม ข้อต่อ และสายลม สำหรับงานออโตเมชันในโรงงาน': 'Filter-regulator-lubricator sets, valves, cylinders, fittings and air hose for factory automation.',
    'ช่วยรักษาแรงดันให้คงที่ ลดการทำงานหนักของปั๊มลม และดักน้ำเบื้องต้น มีหลายขนาดให้เลือกตามระบบ': 'Holds pressure steady, eases the load on the compressor and traps initial condensate — sized to your system.',

    /* ---------- หน้าสินค้าแบบประเภทหลัก (6 ต.ค. 2569) ---------- */
    'สินค้าที่เราจำหน่าย': 'What We Supply',
    'เราจำหน่ายเครื่องปั๊มลมและอุปกรณ์ในระบบลมอัดครบวงจร ทุกยี่ห้อ แจ้งรุ่นหรือสเปกที่ต้องการ ทีมงานจัดหาและเสนอราคาให้ได้': 'We supply air compressors and compressed-air equipment of every brand, end to end. Tell us the model or spec you need and our team will source it and quote.',
    'เครื่องปั๊มลมแบบสกรู': 'Screw Air Compressor',
    'เครื่องปั๊มลมแบบลูกสูบ': 'Piston Air Compressor',
    'อะไหล่เครื่องปั๊มลม': 'Parts for Air Compressors',
    'ชุดกรองในระบบอัดอากาศ': 'Compressor Air Filter',
    'อุปกรณ์นิวเมติกส์ ไฮโดรลิค': 'Pneumatic & Hydraulic Equipment',
    'เดินเครื่องต่อเนื่อง ลมสม่ำเสมอ เสียงเงียบ เหมาะกับสายการผลิตที่ใช้ลมตลอดกะ มีทั้งแบบมีน้ำมันและออยล์ฟรี ครอบคลุมทุกขนาดกำลังผลิต': 'Continuous duty, steady air and low noise — suited to lines that run air all shift. Oil-flooded and oil-free, in every capacity.',
    'โครงสร้างเรียบง่าย ดูแลรักษาง่าย คุ้มค่ากับงานที่ใช้ลมเป็นช่วง ๆ มีทั้งแบบพร้อมถังลม แบบตู้เก็บเสียง และแบบเคลื่อนที่': 'Simple, easy to maintain and cost-effective for intermittent air demand. Available with tank, in sound-proof cabinets, and as portable units.',
    'ลดความชื้นในระบบลมอัด ป้องกันสนิมและความเสียหายของเครื่องจักรปลายทาง มีทั้งแบบใช้น้ำยา แบบสารดูดความชื้น และแบบแรงดันสูง': 'Removes moisture from compressed air to prevent rust and damage to downstream machinery. Refrigerated, desiccant and high-pressure types.',
    'ไส้กรองอากาศ ไส้กรองน้ำมัน ชุดแยกน้ำมัน วาล์ว สายพาน หัวปั๊ม และน้ำมันปั๊มลม ครบทุกรุ่น รับจัดหาได้ทุกยี่ห้อ': 'Air and oil filters, oil separators, valves, belts, pump heads and compressor oil for every model — sourced for any brand.',
    'ชุดกรองลม ดักน้ำ ดักน้ำมัน และวาล์วระบายน้ำอัตโนมัติ ปรับคุณภาพลมให้ได้ตามที่กระบวนการผลิตต้องการ': 'Air filter sets, water and oil traps and automatic drain valves — air quality matched to what your process needs.',
    'ชุดกรองและปรับแรงดัน (F.R.L.) วาล์ว กระบอกลม ข้อต่อ สายลม และถังเก็บลม สำหรับงานออโตเมชันในโรงงาน': 'Filter-regulator-lubricator sets, valves, cylinders, fittings, air hose and receiver tanks for factory automation.',

    /* ---------- แท็บหมวดสินค้าตามเว็บเดิม (6 ต.ค. 2569) ---------- */
    'ปั๊มลมสโครล': 'Scroll Air Compressor',
    'เลือกหมวดสินค้าที่ต้องการจากแท็บด้านล่าง หรือกรองตามแบรนด์ที่ใช้อยู่': 'Pick a product category from the tabs below, or filter by the brand you use',

    /* ---------- แยกหน้าสินค้า/บริการ (6 ต.ค. 2569) ---------- */
    'สินค้า': 'Products',
    'บริการ': 'Services',
    'สินค้า ปั๊มลม เครื่องทำลมแห้ง | เอส-คอมเพรสเซอร์': 'Products | S-COMPRESSOR CO., LTD.',
    'บริการติดตั้งซ่อมปั๊มลม | เอส-คอมเพรสเซอร์': 'Services | S-COMPRESSOR CO., LTD.',
    'บริการติดตั้ง ซ่อมบำรุง Overhaul ตรวจเช็คตามระยะ ออกแบบระบบท่อลมและระบบไฟฟ้า ขายและให้เช่าปั๊มลมมือสอง (Stand By) รับประกันเครื่องใหม่ 1 ปี ทีมเซอร์วิส 24 ชั่วโมง โดย บริษัท เอส - คอมเพรสเซอร์ จำกัด สมุทรปราการ': 'Installation, maintenance, overhaul, periodic inspection, air-piping and electrical system design, sale and rental of second-hand stand-by compressors, 1-year warranty on new machines and a 24-hour service team — S-COMPRESSOR CO., LTD., Samut Prakan.',
    'ขายและให้เช่าเครื่องปั๊มลมมือสอง (Stand By)': 'Second-hand & Stand-by Compressors for Sale and Rent',
    'สายการผลิตไม่ต้องหยุด แม้เครื่องหลักเสียกะทันหันหรืออยู่ระหว่าง Overhaul': 'Keep production running even when the main unit fails or is being overhauled',
    'เรามีเครื่องปั๊มลมสำรองพร้อมติดตั้งให้ทันที ทั้งแบบให้เช่าระยะสั้นระหว่างซ่อม และเครื่องมือสองคุณภาพดีที่ผ่านการตรวจเช็คจากทีมช่างของเรา สำหรับโรงงานที่ต้องการเพิ่มกำลังผลิตในงบที่คุ้มค่า': 'We keep stand-by compressors ready for immediate installation — short-term rental while your unit is repaired, and quality second-hand machines checked by our technicians for plants that need extra capacity on a sensible budget.',
    'ให้เช่าเครื่องปั๊มลมสำรอง (Stand By) ระหว่างซ่อมหรือ Overhaul': 'Stand-by compressor rental during repair or overhaul',
    'ขายเครื่องปั๊มลมมือสอง ผ่านการตรวจเช็คและทดสอบแล้ว': 'Second-hand compressors, inspected and tested',
    'บริการขนส่ง ติดตั้ง และต่อระบบให้พร้อมใช้งาน': 'Delivery, installation and hook-up, ready to run',
    'สอบถามเครื่องสำรอง': 'Ask about stand-by units',
    'เครื่องมีปัญหา หรือถึงรอบบำรุงรักษา?': 'Machine trouble, or due for maintenance?',
    'ทีมเซอร์วิสพร้อมรับสายตลอด 24 ชั่วโมง แจ้งรุ่นเครื่องและอาการเบื้องต้นได้เลย': 'Our service team takes calls 24 hours a day — just tell us the model and the symptoms',
    'แจ้งซ่อม / นัดสำรวจหน้างาน': 'Request repair / site survey',
    'บริการหลังการขาย': 'After-sales Service',
    'ดูแลเครื่องของลูกค้าตลอดอายุการใช้งาน': 'Looking after your machines for their whole working life',
    'ติดตั้งท่อลม ระบบไฟฟ้า และออกแบบห้องปั๊มลม': 'Air piping, electrical installation and compressor-room design',
    'รับประกันเครื่องใหม่ 1 ปี · ทีมเซอร์วิส 24 ชั่วโมง': '1-year warranty on new machines · 24-hour service team',
    'ดูบริการทั้งหมด': 'See all services',
    'เครื่องปั๊มลมสำรองพร้อมติดตั้ง': 'Stand-by compressor ready for installation',
    'ออฟฟิศ จันทร์ - ศุกร์ 08:00 - 17:00 น.': 'Office: Monday - Friday 08:00 - 17:00',
    'ทีมเซอร์วิส ทำงาน 24 ชั่วโมง': 'Service team: available 24 hours',
    'ทีมเซอร์วิสของเราพร้อมรับสายตลอด 24 ชั่วโมง': 'Our service team takes calls 24 hours a day',

    /* ---------- wording เว็บเก่า + ทุกยี่ห้อ (6 ต.ค. 2569) ---------- */
    'จำหน่ายและให้บริการ': 'Sales & Service of',
    'เครื่องอัดอากาศ ปั๊มลมทุกยี่ห้อ': 'Air Compressors of Every Brand',
    'ปั๊มลมทุกยี่ห้อ': 'of Every Brand',
    'บริการหลักคือจัดจำหน่ายและให้บริการหลังการขายเครื่องอัดอากาศ ปั๊มลม เครื่องทำลมแห้ง ทุกยี่ห้อ แบบครบวงจรและรับประกันผลงานที่ได้ดำเนินการไปแล้ว พร้อมชดเชยค่าเสียหายหากเกิดความผิดพลาดจากการดำเนินงานของบริษัทฯ เพื่อให้ความมั่นใจแก่ลูกค้า ให้ได้รับผลตอบแทนจากการใช้บริการอย่างสูงสุด': 'Our core business is selling and servicing air compressors, air pumps and air dryers of every brand, end to end, with a guarantee on completed work and compensation for any loss caused by our operations, so customers can be confident of getting the most from our service.',
    'เครื่องปั๊มลมแบบสกรู (Screw) แบบลูกสูบ (Piston) เครื่องทำลมแห้ง ชุดกรองในระบบอัดอากาศ และอุปกรณ์นิวเมติกส์ ไฮโดรลิค ทุกยี่ห้อ รับประกันเครื่องใหม่ 1 ปี': 'Screw and piston compressors, air dryers, compressed-air filter sets and pneumatic/hydraulic equipment of every brand, with a 1-year warranty on new machines',
    'อะไหล่เครื่องอัดอากาศ ปั๊มลม ชุดกรอง น้ำมันปั๊มลม ครบทุกรุ่น พร้อมขายและให้เช่าเครื่องปั๊มลมมือสอง (Stand By)': 'Compressor spare parts, filter sets and compressor oil for every model, plus sale and rental of second-hand stand-by compressors',
    'งานซ่อมแซม เปลี่ยนอะไหล่ และบำรุงรักษาเครื่อง (Overhaul & Service Maintenance) งานติดตั้งท่อลมและระบบไฟฟ้า (Piping & Electrical Work) ทีมบริการซ่อมตลอด 24 ชั่วโมง': 'Repair, parts replacement and maintenance (Overhaul & Service Maintenance), air-piping and electrical installation (Piping & Electrical Work), with a 24-hour repair team',
    'ให้คำปรึกษาเกี่ยวกับเครื่องอัดอากาศ ปั๊มลมทุกยี่ห้อฟรี ออกแบบและติดตั้งห้องปั๊มลม ระบบระบายความร้อน ท่อลม และท่อเดรนน้ำ': 'Free advice on air compressors of every brand; design and installation of compressor rooms, cooling systems, air piping and condensate drains',
    'บริษัท เอส - คอมเพรสเซอร์ จำกัด (S-COMPRESSOR COMPANY LIMITED) เริ่มจัดตั้งบริษัทโดยกลุ่มวิศวกรผู้เชี่ยวชาญด้านเครื่องอัดอากาศ ปั๊มลมทุกยี่ห้อ มากว่า 20 ปี ปัจจุบันสำนักงานตั้งอยู่ในจังหวัดสมุทรปราการ': 'S-COMPRESSOR COMPANY LIMITED was founded by a team of engineers with more than 20 years of expertise in air compressors of every brand. Our office is located in Samut Prakan.',
    'เราได้รับความไว้วางใจจากหลายโรงงานอุตสาหกรรม ในการเป็นตัวแทนจำหน่ายเครื่องปั๊มลมแบบสกรู แบบลูกสูบ เครื่องทำลมแห้ง พร้อมอะไหล่ทุกยี่ห้อ และงานบริการหลังการขายครบวงจร ดังสโลแกนที่ว่า “บริการด้วยใจ ฉับไว มีคุณภาพ”': 'Industrial plants trust us as their dealer for screw and piston compressors, air dryers and spare parts of every brand, backed by complete after-sales service — true to our motto “Service from the heart, fast and with quality”.',
    'ทีมวิศวกรผู้เชี่ยวชาญเครื่องอัดอากาศ ปั๊มลมทุกยี่ห้อ มากว่า 20 ปี': 'Engineers with over 20 years of expertise in compressors of every brand',
    'ตลอดระยะเวลาที่ได้ดำเนินการ เราได้รับความไว้วางใจจากหลายโรงงานอุตสาหกรรม ในการเป็นตัวแทนจำหน่ายเครื่องปั๊มลมแบบสกรู แบบลูกสูบ เครื่องทำลมแห้ง พร้อมด้วยอะไหล่ทุกยี่ห้อ และงานบริการหลังการขาย คือ ซ่อมแซม เปลี่ยนอะไหล่ และบำรุงรักษาเครื่อง (Overhaul & Service Maintenance) งานติดตั้งท่อลมและระบบไฟฟ้า ทั้งยังบริการให้เช่าเครื่องปั๊มลมสำรอง (Stand by) อีกด้วย': 'Throughout our years in business, industrial plants have trusted us as their dealer for screw and piston compressors, air dryers and spare parts of every brand, together with after-sales service: repair, parts replacement and maintenance (Overhaul & Service Maintenance), air-piping and electrical installation, and stand-by compressor rental.',
    'เรายินดีให้คำปรึกษาเกี่ยวกับเครื่องอัดอากาศ ปั๊มลมแบบสกรูและแบบลูกสูบ ทุกยี่ห้อ แก่ลูกค้าอย่างเต็มที่และเต็มใจ ตลอดระยะเวลาที่ผ่านมาได้สร้างผลงานอันเป็นที่น่าพึงพอใจแก่ลูกค้ามาไม่น้อย และในอนาคตเรามุ่งมั่นที่จะพัฒนาระบบโครงสร้างงานทางด้านบริการโรงงานอุตสาหกรรมให้ได้มาตรฐานเทียบเท่าระดับสากล พร้อมที่จะก้าวไปสู่ระดับแนวหน้าของอุตสาหกรรมโรงงานต่อไป': 'We are glad to advise customers on screw and piston air compressors of every brand. Over the years we have delivered work our customers are pleased with, and we are committed to raising our industrial service to international standards and to becoming a leader in the industry.',
    'จำหน่ายปั๊มลมสกรู ลูกสูบ และเครื่องทำลมแห้ง ทุกยี่ห้อ พร้อมอะไหล่': 'Screw and piston compressors, air dryers and parts of every brand',
    'จำหน่ายเครื่องปั๊มลมและอะไหล่ทุกยี่ห้อ พร้อมงานซ่อมบำรุง ติดตั้งท่อลมและระบบไฟฟ้า และให้เช่าเครื่องสำรอง เพื่อให้สายการผลิตของลูกค้าเดินได้ไม่สะดุด': 'Supply compressors and parts of every brand, with maintenance, air-piping and electrical installation and stand-by rental, so our customers’ production lines never stop.',
    'บริษัท เอส - คอมเพรสเซอร์ จำกัด ก่อตั้งโดยทีมวิศวกรผู้เชี่ยวชาญปั๊มลมทุกยี่ห้อ กว่า 20 ปี จำหน่ายปั๊มลมสกรู ลูกสูบ เครื่องทำลมแห้ง พร้อมบริการ Overhaul และซ่อมบำรุงถึงโรงงาน สมุทรปราการ': 'S-COMPRESSOR COMPANY LIMITED was founded by engineers with over 20 years of expertise in compressors of every brand. Screw and piston compressors, air dryers and parts, with overhaul and on-site maintenance. Samut Prakan, Thailand.',
    'S-COMPRESSOR — จำหน่ายปั๊มลม แอร์คอมเพรสเซอร์ทุกยี่ห้อ และอะไหล่': 'S-COMPRESSOR — air compressors of every brand, spare parts and service',
    'การรับประกัน': 'Warranty',
    'ความมั่นใจที่ลูกค้าได้รับจากทุกงาน': 'The assurance behind every job',
    'รับประกันเครื่องใหม่ 1 ปี พร้อมบริการฟรีตามข้อตกลงอย่างน้อย 1 ปี': '1-year warranty on new machines, with free service per agreement for at least 1 year',
    'รับประกันงานซ่อม ตามข้อตกลง': 'Repair work guaranteed per agreement',
    'ทีมบริการซ่อมเครื่องอัดอากาศ ปั๊มลม ตลอด 24 ชั่วโมง เน้นการให้บริการที่รวดเร็ว มีประสิทธิภาพ เชื่อถือได้': '24-hour compressor repair team — fast, efficient and reliable',
    'การออกแบบและติดตั้ง': 'Design & Installation',
    'งานระบบที่เราออกแบบและติดตั้งให้โรงงาน': 'Systems we design and install for factories',
    'ออกแบบและติดตั้งเครื่องปั๊มลม': 'Design and installation of air compressors',
    'ออกแบบและติดตั้งระบบระบายความร้อนของเครื่องปั๊มลม และห้องปั๊มลม': 'Design and installation of compressor and compressor-room cooling systems',
    'ออกแบบและติดตั้งท่อลมในห้องปั๊มลม และท่อลมในโรงงาน': 'Design and installation of air piping in the compressor room and throughout the factory',
    'ออกแบบและติดตั้งท่อเดรนน้ำออกจากท่อลม': 'Design and installation of condensate drain lines',
    'ออกแบบและติดตั้งระบบไฟฟ้าของเครื่องปั๊มลม': 'Design and installation of compressor electrical systems',

    /* ---------- เกี่ยวกับเรา (ข้อความชุดใหม่ 19 ก.ย. 2569) + SEO ---------- */
    'S-COMPRESSOR — จำหน่ายปั๊มลม แอร์คอมเพรสเซอร์ HITACHI และอะไหล่': 'S-COMPRESSOR — HITACHI air compressors, spare parts and service',
    'Language / ภาษา': 'Language',
    'ตรวจเช็คตามระยะ (PM) ซ่อมฉุกเฉิน ติดตั้งเครื่องใหม่ และวางระบบท่อลม โดยทีมวิศวกรและช่างเทคนิคที่มีประสบการณ์ในงานอุตสาหกรรมมากว่า 20 ปี': 'Preventive maintenance (PM), emergency repair, new installation and air-piping work by engineers and technicians with over 20 years of industrial experience',
    'บริษัท เอส - คอมเพรสเซอร์ จำกัด (S-COMPRESSOR COMPANY LIMITED) เริ่มจัดตั้งบริษัทโดยกลุ่มวิศวกรผู้เชี่ยวชาญด้านเครื่องอัดอากาศและปั๊มลม HITACHI มากว่า 20 ปี ปัจจุบันสำนักงานตั้งอยู่ในจังหวัดสมุทรปราการ': 'S-COMPRESSOR COMPANY LIMITED was founded by a team of engineers with more than 20 years of expertise in HITACHI air compressors. Our office is located in Samut Prakan.',
    'เราได้รับความไว้วางใจจากหลายโรงงานอุตสาหกรรม ในการเป็นตัวแทนจำหน่ายเครื่องปั๊มลมแบบสกรู แบบลูกสูบ เครื่องทำลมแห้ง พร้อมอะไหล่ยี่ห้อ HITACHI และงานบริการหลังการขายครบวงจร ดังสโลแกนที่ว่า “บริการด้วยใจ ฉับไว มีคุณภาพ”': 'Industrial plants across Thailand trust us as their dealer for HITACHI screw and piston compressors, air dryers and genuine parts, backed by complete after-sales service — true to our motto “Service from the heart, fast and with quality”.',
    'ทีมวิศวกรผู้เชี่ยวชาญเครื่องอัดอากาศ HITACHI มากว่า 20 ปี': 'Engineers with over 20 years of HITACHI compressor expertise',
    'ซ่อมแซม เปลี่ยนอะไหล่ และบำรุงรักษาเครื่อง (Overhaul & Service Maintenance)': 'Repair, parts replacement and maintenance (Overhaul & Service Maintenance)',
    'ติดตั้งท่อลม ระบบไฟฟ้า และให้เช่าปั๊มลมสำรอง (Stand by)': 'Air piping, electrical installation and stand-by compressor rental',
    'บริษัท เอส - คอมเพรสเซอร์ จำกัด ก่อตั้งโดยทีมวิศวกรผู้เชี่ยวชาญปั๊มลม HITACHI กว่า 20 ปี ตัวแทนจำหน่ายปั๊มลมสกรู ลูกสูบ เครื่องทำลมแห้ง พร้อมบริการ Overhaul และซ่อมบำรุงถึงโรงงาน สมุทรปราการ': 'S-COMPRESSOR COMPANY LIMITED was founded by engineers with over 20 years of HITACHI compressor expertise. Dealer for HITACHI screw and piston compressors, air dryers and parts, with overhaul and on-site maintenance service. Samut Prakan, Thailand.',
    'ตลอดระยะเวลาที่ได้ดำเนินการ เราได้รับความไว้วางใจจากหลายโรงงานอุตสาหกรรม ในการเป็นตัวแทนจำหน่ายเครื่องปั๊มลมแบบสกรู แบบลูกสูบ เครื่องทำลมแห้ง พร้อมด้วยอะไหล่ยี่ห้อ HITACHI และงานบริการหลังการขาย คือ ซ่อมแซม เปลี่ยนอะไหล่ และบำรุงรักษาเครื่อง (Overhaul & Service Maintenance) งานติดตั้งท่อลมและระบบไฟฟ้า ทั้งยังบริการให้เช่าเครื่องปั๊มลมสำรอง (Stand by) อีกด้วย': 'Throughout our years in business, industrial plants have trusted us as their dealer for HITACHI screw and piston compressors, air dryers and genuine parts, together with after-sales service: repair, parts replacement and maintenance (Overhaul & Service Maintenance), air-piping and electrical installation, and stand-by compressor rental.',
    'ด้านงานบริการ เราได้สร้างความมั่นใจให้กับลูกค้าเป็นอย่างดี เพราะลูกค้าคือ “บุคคลสำคัญ” ทุกบริการรับประกันได้ว่า “ลูกค้าจะได้รับทั้งความพึงพอใจและคุ้มค่าอย่างแน่นอน” ประกอบกับเรามีทีมวิศวกรและช่างเทคนิคจำนวนเพียงพอต่อความต้องการของลูกค้า ซึ่งเต็มไปด้วยความสามารถระดับมืออาชีพ และให้บริการรวดเร็วทันใจ แก้ไขปัญหาได้ทุกกรณี ดังสโลแกนที่ว่า “บริการด้วยใจ ฉับไว มีคุณภาพ”': 'On the service side we have earned our customers’ confidence, because to us the customer is the “most important person”. Every job comes with the assurance that “the customer will be both satisfied and get full value”. We keep a team of professional engineers and technicians large enough to respond quickly and solve any problem — true to our motto “Service from the heart, fast and with quality”.',
    'เรายินดีให้คำปรึกษาเกี่ยวกับเครื่องอัดอากาศ ปั๊มลมแบบสกรูและแบบลูกสูบ ยี่ห้อ HITACHI แก่ลูกค้าอย่างเต็มที่และเต็มใจ ตลอดระยะเวลาที่ผ่านมาได้สร้างผลงานอันเป็นที่น่าพึงพอใจแก่ลูกค้ามาไม่น้อย และในอนาคตเรามุ่งมั่นที่จะพัฒนาระบบโครงสร้างงานทางด้านบริการโรงงานอุตสาหกรรมให้ได้มาตรฐานเทียบเท่าระดับสากล พร้อมที่จะก้าวไปสู่ระดับแนวหน้าของอุตสาหกรรมโรงงานต่อไป': 'We are glad to advise customers on HITACHI screw and piston air compressors. Over the years we have delivered work our customers are pleased with, and we are committed to raising our industrial service to international standards and to becoming a leader in the industry.',
    'ตัวแทนจำหน่ายปั๊มลมสกรู ลูกสูบ และเครื่องทำลมแห้ง HITACHI พร้อมอะไหล่': 'Dealer for HITACHI screw and piston compressors, air dryers and parts',
    'งานซ่อมแซม เปลี่ยนอะไหล่ และบำรุงรักษาเครื่อง (Overhaul & Service Maintenance)': 'Repair, parts replacement and maintenance (Overhaul & Service Maintenance)',
    'ติดตั้งท่อลมและระบบไฟฟ้า พร้อมบริการให้เช่าปั๊มลมสำรอง (Stand by)': 'Air piping and electrical installation, plus stand-by compressor rental',
    'พัฒนาระบบโครงสร้างงานด้านบริการโรงงานอุตสาหกรรมให้ได้มาตรฐานเทียบเท่าระดับสากล และก้าวไปสู่ระดับแนวหน้าของอุตสาหกรรมโรงงานต่อไป': 'To raise our industrial service to international standards and move to the front rank of the industry.',
    'จำหน่ายเครื่องปั๊มลมและอะไหล่ HITACHI พร้อมงานซ่อมบำรุง ติดตั้งท่อลมและระบบไฟฟ้า และให้เช่าเครื่องสำรอง เพื่อให้สายการผลิตของลูกค้าเดินได้ไม่สะดุด': 'Supply HITACHI compressors and parts, with maintenance, air-piping and electrical installation and stand-by rental, so our customers’ production lines never stop.',
    '“บริการด้วยใจ ฉับไว มีคุณภาพ” เพราะลูกค้าคือบุคคลสำคัญ เราจึงให้บริการด้วยทีมมืออาชีพที่รวดเร็วทันใจ และแก้ไขปัญหาได้ทุกกรณี': '“Service from the heart, fast and with quality” — the customer is the most important person, so we serve with a professional team that responds quickly and solves every problem.',
    'สินค้า PUMA': 'PUMA products',
    'PUMA NE350K ปั๊มลมแบบเคลื่อนที่': 'PUMA NE350K portable compressor',
    'PUMA ถังเก็บลม 30-1000 ลิตร': 'PUMA air receiver tank 30-1000 L',
    'PUMA PK15300 — ปั๊มลมลูกสูบพร้อมถัง 300 ลิตร': 'PUMA PK15300 — piston compressor with 300 L tank',
    'PUMA TK7300A — ปั๊มลมลูกสูบพร้อมถัง 300 ลิตร': 'PUMA TK7300A — piston compressor with 300 L tank',
    'PUMA BE160 — ปั๊มลมลูกสูบพร้อมถัง': 'PUMA BE160 — piston compressor with tank',
    'PUMA BT10300 — ปั๊มลมลูกสูบพร้อมถัง 300 ลิตร': 'PUMA BT10300 — piston compressor with 300 L tank',
    'PUMA CE150500 — ปั๊มลมลูกสูบพร้อมถัง 500 ลิตร': 'PUMA CE150500 — piston compressor with 500 L tank',
    'PUMA CT50270 — ปั๊มลมลูกสูบพร้อมถัง 270 ลิตร': 'PUMA CT50270 — piston compressor with 270 L tank',
    'PUMA AE350 — ปั๊มลมลูกสูบขนาดเล็กพร้อมถัง': 'PUMA AE350 — compact piston compressor with tank',
    'PUMA DE230VP — ปั๊มลมถังตั้ง ประหยัดพื้นที่': 'PUMA DE230VP — vertical-tank compressor, space saving',
    'PUMA — ปั๊มลมถังนอนขนาดเล็ก หิ้วได้': 'PUMA — small portable tank unit',
    'PUMA OF105 — ปั๊มลมออยล์ฟรีขนาดเล็ก': 'PUMA OF105 — compact oil-free compressor',
    'PUMA OF230 — ปั๊มลมออยล์ฟรีพร้อมถัง': 'PUMA OF230 — oil-free compressor with tank',
    'PUMA WE125 — ปั๊มลม Oil-less เสียงเงียบ': 'PUMA WE125 — quiet oil-less compressor',
    'PUMA DC0715 — ปั๊มลม Oil-less พร้อมถัง': 'PUMA DC0715 — oil-less compressor with tank',
    'PUMA NE350K — ปั๊มลมแบบเคลื่อนที่ มีล้อเข็น': 'PUMA NE350K — wheeled portable compressor',
    'PUMA DC02L — ปั๊มลมแบบเคลื่อนที่ขนาดเล็ก': 'PUMA DC02L — compact portable compressor',
    'PUMA DG5516HP — ปั๊มลมแบบหิ้ว แรงดันสูง': 'PUMA DG5516HP — hand-carry high-pressure compressor',
    'PUMA PUK10250AD — ปั๊มลมขับด้วยเครื่องยนต์ ใช้งานนอกสถานที่': 'PUMA PUK10250AD — engine-driven compressor for field work',
    'PUMA PP2.10 — ปั๊มลมสกรูขนาดเล็ก': 'PUMA PP2.10 — compact screw compressor',
    'PUMA BE10 — หัวปั๊มลมลูกสูบ (อะไหล่ทดแทน)': 'PUMA BE10 — piston pump head (replacement unit)',
    'PUMA — ถังเก็บลม 30–1,000 ลิตร': 'PUMA — air receiver tanks 30–1,000 L',
    'PUMA LD5 — เครื่องทำลมแห้งแบบใช้น้ำยา': 'PUMA LD5 — refrigerated air dryer',
    'PUMA AA235102 — ชุดกรองลมและปรับแรงดัน (F.R.L.)': 'PUMA AA235102 — filter-regulator-lubricator set',
    'PUMA TLP70 — ไส้กรองลม': 'PUMA TLP70 — air line filter',
    'ตัวอย่างงานติดตั้ง งานบริการ คลังสินค้า และรุ่นปั๊มลม HITACHI / PUMA ที่เราจำหน่าย คลิกที่ภาพเพื่อดูขนาดเต็ม': 'Installation, service and warehouse photos, plus the HITACHI and PUMA models we supply. Click a photo to enlarge.',
    'HITACHI HISCREW V PLUS 15 NEXT II — ปั๊มลมสกรู 15 kW': 'HITACHI HISCREW V PLUS 15 NEXT II — 15 kW screw compressor',
    'HITACHI HISCREW V PLUS 100 — ปั๊มลมสกรู 100 kW': 'HITACHI HISCREW V PLUS 100 — 100 kW screw compressor',
    'HITACHI HISCREW V 150 Dual — ปั๊มลมสกรูแบบ 2 หัวอัด': 'HITACHI HISCREW V 150 Dual — twin-airend screw compressor',
    'HITACHI HISCREW V PLUS 75 และ 37 — ปั๊มลมสกรู NEXT II series': 'HITACHI HISCREW V PLUS 75 and 37 — NEXT II series screw compressors',
    'HITACHI OIL FREE SCREW 22 NEXT II — ปั๊มลมสกรูออยล์ฟรี 22 kW': 'HITACHI OIL FREE SCREW 22 NEXT II — 22 kW oil-free screw compressor',
    'HITACHI OIL FREE SCREW V 75 — ปั๊มลมสกรูออยล์ฟรี 75 kW': 'HITACHI OIL FREE SCREW V 75 — 75 kW oil-free screw compressor',
    'HITACHI AIR ZEUS — ปั๊มลมสกรูออยล์ฟรีขนาดใหญ่': 'HITACHI AIR ZEUS — large oil-free screw compressor',
    'HITACHI Package BEBICON PB 11 — ปั๊มลมลูกสูบแบบตู้เก็บเสียง': 'HITACHI Package BEBICON PB 11 — enclosed piston compressor',
    'HITACHI Package BEBICON PO 11 — ปั๊มลมลูกสูบแบบตู้เก็บเสียง': 'HITACHI Package BEBICON PO 11 — enclosed piston compressor',
    'HITACHI BEBICON — ปั๊มลมลูกสูบแบบมีน้ำมัน พร้อมถังลม': 'HITACHI BEBICON — lubricated piston compressor with tank',
    'HITACHI OIL-FREE BEBICON — ปั๊มลมลูกสูบออยล์ฟรี พร้อมถังลม': 'HITACHI OIL-FREE BEBICON — oil-free piston compressor with tank',
    'HITACHI OIL FREE SCROLL 2.2 NEXT II — ปั๊มลมสโครลออยล์ฟรี 2.2 kW': 'HITACHI OIL FREE SCROLL 2.2 NEXT II — 2.2 kW oil-free scroll compressor',
    'HITACHI OIL FREE SCROLL 22 NEXT II — ปั๊มลมสโครลออยล์ฟรีหลายหัวอัด 22 kW': 'HITACHI OIL FREE SCROLL 22 NEXT II — 22 kW multi-airend oil-free scroll',
    'HITACHI Nitrogen Gas Generator NEXT II — เครื่องผลิตก๊าซไนโตรเจน': 'HITACHI Nitrogen Gas Generator NEXT II',
    'HITACHI ปั๊มลมสกรู แบบมีน้ำมัน': 'HITACHI oil-flooded screw compressor',
    'HITACHI ปั๊มลมสกรู ออยล์ฟรี': 'HITACHI oil-free screw compressor',
    'HITACHI ปั๊มลมลูกสูบ แบบมีน้ำมัน': 'HITACHI lubricated piston compressor',
    'HITACHI ปั๊มลมลูกสูบ ออยล์ฟรี': 'HITACHI oil-free piston compressor',
    'HITACHI ปั๊มลมสโครล ออยล์ฟรี': 'HITACHI oil-free scroll compressor',
    'ติดตั้งปั๊มลมสกรูในโรงงานผลิตชิ้นส่วน': 'Screw compressor installed at a parts manufacturing plant',
    'ติดตั้งปั๊มลมสกรูในโรงงาน': 'Screw compressor installation',
    'งานวางระบบท่อลมภายในไลน์ผลิต': 'Air piping installed along a production line',
    'งานวางระบบท่อลม': 'Air piping work',
    'ตรวจเช็คเครื่องตามระยะ (PM)': 'Scheduled inspection (PM)',
    'ตรวจเช็คเครื่องตามระยะ': 'Scheduled machine inspection',
    'คลังอะไหล่พร้อมส่ง': 'Spare parts ready to ship',
    'คลังอะไหล่ปั๊มลม': 'Compressor spare parts warehouse',
    'เปลี่ยนไส้กรองและชุดแยกน้ำมัน': 'Changing filters and oil separator',
    'ติดตั้งเครื่องทำลมแห้งและถังเก็บลม': 'Air dryer and receiver tank installation',
    'ทีมช่างเข้าซ่อมฉุกเฉินหน้างาน': 'Technicians on an emergency call-out',
    'ทีมช่างเข้าซ่อมฉุกเฉิน': 'Emergency repair team',
    'ตรวจรับสินค้าเข้าคลัง': 'Goods inspection at the warehouse',
    'ทดสอบระบบก่อนส่งมอบงาน': 'System testing before handover',
    'ทดสอบระบบก่อนส่งมอบ': 'Testing before handover',
    'ทุกงานที่เราส่งมอบ คือความมั่นใจว่าระบบลมของโรงงาน': 'Every job we hand over is the assurance that your plant’s air system',
    'จะเดินได้อย่างต่อเนื่อง': 'will keep running without interruption',
    'สนใจให้เราดูแลระบบลมอัดของโรงงานคุณ?': 'Want us to look after your plant’s compressed air?',
    'ส่งรายละเอียดหน้างานมาได้เลย เรายินดีเข้าไปสำรวจและประเมินให้':
      'Send us your site details — we are glad to survey and assess it for you.',
    'ภาพขยาย': 'Enlarged image',
    'ปิด': 'Close',

    /* ---------- หน้าติดต่อเรา ---------- */
    'ติดต่อเรา | บริษัท เอส-คอมเพรสเซอร์ จำกัด': 'Contact | S-COMPRESSOR CO., LTD.',
    'ติดต่อบริษัท เอส - คอมเพรสเซอร์ จำกัด 95/10 หมู่ที่ 21 ต.บางพลีใหญ่ อ.บางพลี จ.สมุทรปราการ 10540 ขอใบเสนอราคาปั๊มลม อะไหล่ และบริการซ่อมบำรุง':
      'Contact S-COMPRESSOR CO., LTD. at 95/10 Moo 21, Bang Phli Yai, Bang Phli, Samut Prakan 10540 for air compressor, spare part and maintenance quotations.',
    'ข้อมูลการติดต่อ': 'Contact Information',
    'ยินดีให้คำปรึกษาเรื่องปั๊มลม อะไหล่ และงานบริการทุกประเภท':
      'We are happy to advise on compressors, spare parts and any kind of service work.',
    '95/10 หมู่ที่ 21 ตำบลบางพลีใหญ่': '95/10 Moo 21, Bang Phli Yai',
    'อำเภอบางพลี จังหวัดสมุทรปราการ 10540': 'Bang Phli, Samut Prakan 10540, Thailand',
    '95/10 หมู่ที่ 21 ตำบลบางพลีใหญ่ อำเภอบางพลี จังหวัดสมุทรปราการ 10540':
      '95/10 Moo 21, Bang Phli Yai, Bang Phli, Samut Prakan 10540, Thailand',
    'โทรศัพท์': 'Telephone',
    '(ฝ่ายขาย)': '(Sales)',
    '(ฝ่ายบริการ)': '(Service)',
    'เวลาทำการ': 'Business Hours',
    'จันทร์ - ศุกร์ 08:30 - 17:30 น.': 'Monday - Friday, 08:30 - 17:30',
    'เสาร์ 08:30 - 12:00 น. (อาทิตย์และวันหยุดนักขัตฤกษ์ปิดทำการ)':
      'Saturday, 08:30 - 12:00 (closed Sundays and public holidays)',
    'ส่งข้อความถึงเรา': 'Send Us a Message',
    'กรอกรายละเอียดด้านล่าง ทีมงานจะติดต่อกลับภายใน 24 ชั่วโมงทำการ':
      'Fill in the form below and our team will get back to you within 24 business hours.',
    'ขอบคุณสำหรับข้อความ เราได้รับข้อมูลของท่านเรียบร้อยแล้ว และจะติดต่อกลับโดยเร็วที่สุด':
      'Thank you for your message. We have received your details and will contact you as soon as possible.',
    'ชื่อ - นามสกุล': 'Full name',
    'กรอกชื่อของท่าน': 'Enter your name',
    'บริษัท / โรงงาน': 'Company / plant',
    'ชื่อบริษัท': 'Company name',
    'เบอร์โทรศัพท์': 'Phone number',
    'เรื่องที่ต้องการติดต่อ': 'Subject',
    'ขอใบเสนอราคาปั๊มลม / แอร์คอมเพรสเซอร์': 'Air compressor quotation',
    'แจ้งซ่อม / นัดหมายช่าง': 'Report a fault / book a technician',
    'ปรึกษาการวางระบบลมอัด': 'Compressed air system consulting',
    'อื่น ๆ': 'Other',
    'รายละเอียด': 'Details',
    'ระบุยี่ห้อ รุ่น ขนาดเครื่อง หรือลักษณะงานที่ต้องการ เพื่อให้เราเสนอราคาได้แม่นยำยิ่งขึ้น':
      'Tell us the brand, model, machine size or type of work so we can quote more accurately.',
    'ส่งข้อความ': 'Send message',
    'กำลังส่ง…': 'Sending…',
    'ส่งข้อความไม่สำเร็จ กรุณาลองใหม่อีกครั้ง หรือโทร 02-077-4808 หรือทักไลน์หาเราได้โดยตรง':
      'Could not send your message. Please try again, or call +66 2 077 4808 or reach us on LINE.',
    'ขณะนี้ระบบรับข้อความทางเว็บยังไม่เปิดใช้งาน กรุณาโทร 02-077-4808 หรือทักไลน์หาเราได้โดยตรง':
      'Online messaging is not active yet. Please call +66 2 077 4808 or reach us on LINE.',
    '* ข้อมูลของท่านจะถูกใช้เพื่อการติดต่อกลับเท่านั้น': '* Your details are used only to contact you back.',
    'แผนที่': 'Location Map',
    'นำทาง': 'Get directions',
    'เปิดใน Google Maps': 'Open in Google Maps',
    'แผนที่ บริษัท เอส - คอมเพรสเซอร์ จำกัด': 'Map of S-COMPRESSOR CO., LTD.',
    'ต้องการความช่วยเหลือเร่งด่วน?': 'Need urgent assistance?',
    'โทรหาฝ่ายบริการของเราได้โดยตรงในเวลาทำการ': 'Call our service department directly during business hours.',
    'โทร 02-077-4808': 'Call 02-077-4808',
    '(สำนักงาน)': '(Office)',
    '(คุณวันชัย ม้าทอง)': '(Khun Wanchai Mathong)',
    '(คุณคชาชาญ เอียดเฉลิม)': '(Khun Khachachan Iadchaloem)',
    'แผนที่การเดินทางมาบริษัท': 'Directions Map',
    'ดูขนาดเต็ม': 'View full size',
    'ดาวน์โหลด': 'Download',
    'คลิกเพื่อดูแผนที่ขนาดเต็ม': 'Click to view the full-size map',
    'จากถนนแพรกษา เข้าซอยเพชรงาม ข้ามสะพานผ่านโรงเรียนปทุมคงคา บริษัทอยู่ในหมู่บ้านเพชรลดา 2':
      'From Phraek Sa Road, turn into Soi Phet Ngam and cross the bridge past Pathum Khongkha School. We are inside Phet Lada 2 village.'
  };

  /* =============================================================
     Engine
     ============================================================= */
  var STORE_KEY = 'sc-lang';
  var ATTRS = ['placeholder', 'aria-label', 'alt', 'title', 'content', 'data-suffix'];
  var textNodes = null;   // [{node, original}]
  var attrNodes = null;   // [{el, attr, original}]

  function norm(s) { return s.replace(/\s+/g, ' ').trim(); }

  function collect() {
    textNodes = [];
    attrNodes = [];

    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentNode;
        if (!p) return NodeFilter.FILTER_REJECT;
        var tag = p.nodeName;
        if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT') return NodeFilter.FILTER_REJECT;
        if (p.hasAttribute && p.hasAttribute('data-no-i18n')) return NodeFilter.FILTER_REJECT;
        return norm(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    var n;
    while ((n = walker.nextNode())) textNodes.push({ node: n, original: n.nodeValue });

    // <title> lives in <head>, walk it separately
    var titleEl = document.querySelector('title');
    if (titleEl && titleEl.firstChild) {
      textNodes.push({ node: titleEl.firstChild, original: titleEl.firstChild.nodeValue });
    }

    var all = document.querySelectorAll('[' + ATTRS.join('],[') + ']');
    Array.prototype.forEach.call(all, function (el) {
      ATTRS.forEach(function (a) {
        if (el.hasAttribute(a)) attrNodes.push({ el: el, attr: a, original: el.getAttribute(a) });
      });
    });
    // meta tags in <head>
    Array.prototype.forEach.call(document.querySelectorAll('head meta[content]'), function (el) {
      attrNodes.push({ el: el, attr: 'content', original: el.getAttribute('content') });
    });
  }

  function translate(value, lang) {
    if (lang !== 'en') return value;
    var key = norm(value);
    var hit = w.I18N_EN[key];
    if (!hit) return value;
    var lead = value.match(/^\s*/)[0];
    var trail = value.match(/\s*$/)[0];
    return lead + hit + trail;
  }

  function apply(lang) {
    if (!textNodes) collect();

    textNodes.forEach(function (t) { t.node.nodeValue = translate(t.original, lang); });
    attrNodes.forEach(function (a) {
      var v = translate(a.original, lang);
      if (a.el.getAttribute(a.attr) !== v) a.el.setAttribute(a.attr, v);
    });

    document.documentElement.lang = lang;
    document.documentElement.setAttribute('data-lang', lang);

    // ปีใน footer : ไทยใช้ พ.ศ. / อังกฤษใช้ ค.ศ.
    var y = new Date().getFullYear();
    Array.prototype.forEach.call(document.querySelectorAll('[data-year]'), function (el) {
      el.textContent = lang === 'en' ? y : y + 543;
    });

    // ตัวเลขสถิติ : เขียนค่าสุดท้ายใหม่พร้อมหน่วยที่แปลแล้ว
    Array.prototype.forEach.call(document.querySelectorAll('[data-count]'), function (el) {
      if (el.getAttribute('data-counted') === '1') {
        el.textContent = el.getAttribute('data-count') + (el.getAttribute('data-suffix') || '');
      }
    });

    // พาภาษาไปกับลิงก์ภายในเว็บ เพื่อให้เปลี่ยนหน้าแล้วยังเป็นภาษาเดิม
    Array.prototype.forEach.call(document.querySelectorAll('a[href]'), function (a) {
      var raw = a.getAttribute('href');
      if (!raw || /^(https?:|mailto:|tel:|#|\/\/)/i.test(raw)) return;
      var hash = '', base = raw, i = raw.indexOf('#');
      if (i > -1) { hash = raw.slice(i); base = raw.slice(0, i); }
      base = base.split('?')[0];
      // เฉพาะลิงก์ไปหน้าในเว็บ: about / products / ./ (หน้าแรก) หรือแบบมี .html เดิม
      if (!/^(?:[a-z0-9-]+(?:\.html)?|\.\/|\/)$/i.test(base)) return;
      a.setAttribute('href', base + '?lang=' + lang + hash);
    });

    // ปุ่มสลับภาษา
    Array.prototype.forEach.call(document.querySelectorAll('[data-lang-btn]'), function (b) {
      var on = b.getAttribute('data-lang-btn') === lang;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });

    try { localStorage.setItem(STORE_KEY, lang); } catch (e) { /* private mode */ }
    document.dispatchEvent(new CustomEvent('langchange', { detail: { lang: lang } }));
  }

  function initial() {
    var q = new URLSearchParams(location.search).get('lang');
    if (q === 'en' || q === 'th') return q;
    try {
      var saved = localStorage.getItem(STORE_KEY);
      if (saved === 'en' || saved === 'th') return saved;
    } catch (e) { /* ignore */ }
    return (navigator.language || '').toLowerCase().indexOf('th') === 0 ? 'th' : 'th';
  }

  w.SCLang = {
    get: function () { return document.documentElement.lang || 'th'; },
    set: apply
  };

  function boot() {
    apply(initial());
    document.addEventListener('click', function (e) {
      var btn = e.target.closest ? e.target.closest('[data-lang-btn]') : null;
      if (!btn) return;
      e.preventDefault();
      apply(btn.getAttribute('data-lang-btn'));
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

})(window);
