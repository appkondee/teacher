/* จัดใบงานเป็นเรื่อง: วิชา → เรื่อง: รหัสใบงาน (ใบหนึ่งอยู่เรื่องเดียว · อีโมจิหน้าชื่อเรื่อง = ภาพบนปุ่ม) ใบใหม่ต้องเพิ่มที่นี่ ถ้าไม่เพิ่มจะไปอยู่ "อื่น ๆ" */
WS.TICON = {};
WS.TOPICS = Object.fromEntries(`
= ภาษาไทย
🔤 พยัญชนะ สระ วรรณยุกต์: th-p1-1 th-p1-2 th-p1-4 th-p6-1 th-m1-1 th-p2-6 th-p3-5
✏️ ตัวสะกดและการสะกดคำ: th-p1-3 th-p2-1 th-matra th-p4-1 th-p2-2 th-p3-1 th-p1-7 th-p2-7 th-p4-8
🏷️ ชนิดและความหมายของคำ: th-p2-3 th-p2-4 th-p3-2 th-p3-4 th-p5-1 th-p4-6 th-p6-5 th-m1-5
🧩 การสร้างคำและคำยืม: th-p6-3 th-m1-2 th-m2-1 th-m3-1 th-p5-7 th-m2-7
💬 ประโยค: th-p1-5 th-p3-3 th-p4-3 th-p6-2 th-m2-2 th-p2-9 th-p5-5 th-m3-6
👑 ราชาศัพท์และระดับภาษา: th-royal th-m3-4 th-m2-6
🦜 สำนวนและสุภาษิต: th-p4-2 th-p5-2 th-m1-3 th-p6-6
📖 การอ่าน: th-p2-5 th-p4-4 th-p5-3 th-p6-4 th-read th-m2-4 th-m3-3 th-p1-8 th-p3-8 th-p5-6
✍️ การเขียน: th-p4-5 th-m1-4 th-m3-5 th-p2-10 th-p3-9 th-p5-8 th-p6-8 th-m2-8 th-m3-7
🗣️ ภาษาถิ่น: th-p3-7 th-p4-9
🎤 การฟัง การดู และการพูด: th-m1-7 th-m3-8
🎵 คำคล้องจอง คำขวัญ และบทร้อยกรอง: th-p1-6 th-p2-8 th-p3-6 th-p4-7 th-p5-4 th-p6-7 th-m1-6 th-m2-3 th-m3-2
📚 วรรณคดีและวรรณกรรม: th-p1-9 th-p2-11 th-p3-10 th-p4-10 th-p5-9 th-p6-9 th-m1-8 th-m1-9 th-m1-10 th-m1-11 th-m2-9 th-m2-10 th-m2-11 th-m2-12 th-m2-13 th-m2-5 th-m2-14 th-m3-9 th-m3-10 th-m3-11 th-m3-12 th-m3-13
= คณิตศาสตร์
🔢 จำนวนนับ: ma-p1-1 ma-p1-4 ma-p2-1 ma-p3-1 ma-p4-1
➕ การบวกและการลบ: ma-p1-2 ma-p1-3 ma-p1-5 ma-p2-2 ma-p3-2 ma-p4-6
✖️ การคูณและการหาร: ma-p2-3 ma-p2-4 ma-p3-3 ma-p4-2
🧮 ตัวประกอบ ห.ร.ม. ค.ร.น.: ma-p6-1
🍕 เศษส่วน: ma-p3-4 ma-p4-3 ma-p5-1 ma-p5-2 ma-p4-8
💧 ทศนิยม: ma-p4-4 ma-p5-3 ma-p6-2
🏷️ อัตราส่วนและร้อยละ: ma-p5-4 ma-p6-3 ma-p6-5 ma-m1-4 ma-p5-7
⏰ เวลา เงิน และการวัด: ma-p2-5 ma-p3-5 ma-p1-7 ma-p2-6 ma-p3-8 ma-p4-7
📐 รูปเรขาคณิต พื้นที่ และปริมาตร: ma-p4-5 ma-p5-5 ma-p6-4 ma-m2-1 ma-m3-4 ma-p1-6 ma-p2-7 ma-p3-6 ma-p6-8 ma-m1-8 ma-m2-4
🌡️ จำนวนเต็มและเลขยกกำลัง: integers ma-m1-5 ma-m1-3 ma-m1-6 ma-m2-6
🅰️ เอกนามและพหุนาม: mono-add poly-add factoring ma-m2-7 ma-m3-6
⚖️ สมการและอสมการ: linear-eq ma-m3-1 ma-m3-2 ma-m3-3
📊 สถิติและความน่าจะเป็น: ma-m2-2 ma-m3-5 ma-m1-10 ma-m2-8 ma-m3-9
➗ การบวก ลบ คูณ หารระคน: ma-p2-8 ma-p3-9
📏 มุม เส้นขนาน และรูปสามเหลี่ยม: ma-p4-9 ma-p5-8 ma-p6-7 ma-m2-9 ma-m2-10 ma-m3-7 ma-m3-11
🧭 การสร้าง การแปลง และการให้เหตุผล: ma-m1-7 ma-m2-5 ma-m2-11
⭕ วงกลม: ma-m3-10
🧩 แบบรูป: ma-p6-6
🔣 จำนวนจริง: ma-m2-3
📈 กราฟและฟังก์ชัน: ma-m1-9 ma-m3-8
📋 แผนภูมิและการนำเสนอข้อมูล: ma-p1-8 ma-p2-9 ma-p3-7 ma-p4-10 ma-p5-6 ma-p6-9
= วิทยาศาสตร์และเทคโนโลยี
🐘 สัตว์และสิ่งมีชีวิต: sci-p1-1 sci-p2-2 sci-p3-1 sci-p4-1
🌱 พืช: sci-p1-2 sci-p2-1 sci-p4-2 sci-m1-4 sci-m1-10
🧍 ร่างกายมนุษย์: sci-p1-3 sci-p6-1 sci-m2-1 sci-m2-10
🧬 เซลล์และพันธุกรรม: sci-p5-2 sci-cell sci-m3-1 sci-m1-9
🏞️ ระบบนิเวศ: sci-p5-1 sci-m3-4 sci-m3-8
🧱 วัสดุและสมบัติของสาร: sci-p1-4 sci-p2-3 sci-p3-4 sci-p4-3 sci-m1-3 sci-m1-8
🧪 การแยกสาร สารละลาย และปฏิกิริยา: sci-p5-3 sci-p6-2 sci-m2-2 sci-m2-3 sci-m3-2 sci-m3-7
🚀 แรงและการเคลื่อนที่: sci-p3-2 sci-p4-4 sci-p5-4 sci-m2-4 sci-m2-6 sci-m2-7 sci-m2-8
🌈 แสง เสียง คลื่น และความร้อน: sci-p2-4 sci-m1-5 sci-m3-3 sci-p5-6 sci-m3-9
💡 ไฟฟ้า: sci-p3-3 sci-p6-3 sci-ohm sci-m3-6
🌍 โลก ดิน หิน น้ำ และอากาศ: sci-p2-5 sci-p6-4 sci-p6-5 sci-m1-6 sci-m2-5 sci-p1-6 sci-p3-6 sci-p6-7 sci-m1-11 sci-m2-9
🪐 ดาราศาสตร์และท้องฟ้า: sci-p1-5 sci-p3-5 sci-solar sci-p5-5 sci-p4-5 sci-p5-7 sci-p6-6 sci-m3-5
🔬 ทักษะกระบวนการวิทยาศาสตร์: sci-p1-7 sci-p2-6 sci-p3-7 sci-p4-6 sci-p5-8 sci-p6-8 sci-m1-7
🤖 วิทยาการคำนวณ: การแก้ปัญหาและโปรแกรม: sci-p1-8 sci-p2-7 sci-p3-8 sci-p4-7 sci-p5-9 sci-p6-9 sci-m1-14 sci-m2-13 sci-m3-12
💻 วิทยาการคำนวณ: ข้อมูลและความปลอดภัย: sci-p1-9 sci-p2-8 sci-p3-9 sci-p4-8 sci-p5-10 sci-p6-10 sci-m1-15 sci-m2-14 sci-m3-13
⚙️ การออกแบบและเทคโนโลยี: sci-m1-12 sci-m1-13 sci-m2-11 sci-m2-12 sci-m3-10 sci-m3-11
= สังคมศึกษา ศาสนาและวัฒนธรรม
🙏 ศาสนาและหลักธรรม: soc-p1-4 soc-p2-3 soc-p4-3 soc-p5-4 soc-buddha soc-m2-4 soc-p4-6 soc-p6-5 soc-p6-6 soc-m1-7 soc-m3-7
🏠 ครอบครัว โรงเรียน และชุมชน: soc-p1-1 soc-p1-2 soc-p2-1 soc-p2-2
🗳️ หน้าที่พลเมืองและประชาธิปไตย: soc-p1-3 soc-p3-4 soc-p4-1 soc-p5-2 soc-p1-8 soc-p2-7 soc-p6-8 soc-m2-8 soc-m3-9
⚖️ กฎหมายและสิทธิ: soc-p6-2 soc-m1-4 soc-m3-5 soc-p5-9 soc-m2-7
💰 เงินและเศรษฐศาสตร์: soc-p1-5 soc-p2-4 soc-p3-3 soc-p4-5 soc-p5-3 soc-p6-3 soc-m1-5 soc-m2-5 soc-m3-4 soc-p1-11 soc-p2-8 soc-p3-9 soc-p5-12 soc-p6-12 soc-m1-15 soc-m2-12 soc-m3-14
📅 เวลาและศักราช: soc-p3-1 soc-era soc-p1-9 soc-p2-9
🏯 ประวัติศาสตร์ไทย: soc-p3-2 soc-p4-2 soc-p5-1 soc-p6-1 soc-m2-1 soc-m3-1 soc-p4-10 soc-m1-11 soc-m1-12 soc-m2-11 soc-m3-12
🗿 ประวัติศาสตร์สากล: soc-m2-3 soc-m3-2
🗺️ แผนที่และภูมิศาสตร์ไทย: soc-p2-5 soc-p3-5 soc-p4-4 soc-region soc-p6-4 soc-p2-11 soc-p5-11 soc-m1-14
🌏 ทวีปและประเทศต่าง ๆ: soc-m1-3 soc-m2-2 soc-m3-3 soc-p6-11 soc-m1-13
🪷 พุทธประวัติ พุทธสาวก และชาดก: soc-p1-6 soc-p2-6 soc-p3-6 soc-p5-6 soc-m1-6 soc-m2-6 soc-m3-6
🕯️ ศาสนพิธีและหน้าที่ชาวพุทธ: soc-p1-7 soc-p3-7 soc-p4-7 soc-p5-7 soc-p6-7 soc-m1-8 soc-m3-8
🎎 วัฒนธรรม ประเพณี และภูมิปัญญา: soc-p2-10 soc-p3-8 soc-p4-8 soc-p5-8 soc-p6-9 soc-m1-9 soc-m2-9 soc-m3-10
🔎 หลักฐานและวิธีการทางประวัติศาสตร์: soc-p3-10 soc-p4-9 soc-p5-10 soc-p6-10 soc-m1-10 soc-m2-10 soc-m3-11
♻️ สิ่งแวดล้อมและทรัพยากร: soc-p1-10 soc-p3-11 soc-p4-11 soc-m2-13 soc-m3-13
= สุขศึกษาและพลศึกษา
🦴 ร่างกายและอวัยวะ: pe-p1-1 pe-p2-1 pe-p4-1 pe-p5-1 pe-p6-2 pe-m1-3
🧒 การเจริญเติบโตและวัยรุ่น: pe-p2-2 pe-p3-1 pe-p5-2 pe-m2-1 pe-m3-1 pe-m1-7 pe-m3-5
🥗 อาหารและโภชนาการ: pe-p1-3 pe-p3-2 pe-food pe-p4-3 pe-m1-4 pe-m3-2 pe-p2-6
😊 อารมณ์ ครอบครัว และความสัมพันธ์: pe-p1-5 pe-p4-2 pe-p6-3 pe-p1-8 pe-p3-6 pe-p5-6
💊 โรค ยา และการดูแลสุขภาพ: pe-p2-3 pe-p3-3 pe-p5-3 pe-p6-4 pe-m2-2 pe-p1-7 pe-p3-7 pe-p4-6 pe-p5-7 pe-m3-8
🩹 ความปลอดภัยและปฐมพยาบาล: pe-p1-4 pe-p2-5 pe-p3-4 pe-aid pe-m2-3 pe-p2-7 pe-m3-6
🚭 สารเสพติดและความรุนแรง: pe-p5-4 pe-m1-6 pe-m3-3 pe-p4-5 pe-p6-6 pe-m2-6
🏃 การเคลื่อนไหวและออกกำลังกาย: pe-p1-2 pe-p2-4 pe-p3-5 pe-p6-5 pe-heart pe-m3-4 pe-p1-6 pe-p3-8 pe-p4-7
⚽ กีฬา: pe-p4-4 pe-p5-5 pe-m1-5 pe-m2-4 pe-p5-8 pe-p6-7 pe-m1-8 pe-m2-7 pe-m3-7
= ศิลปะ
🌈 สี: art-p1-1 art-p2-1 art-p4-1 art-color
📏 เส้น รูปร่าง และองค์ประกอบศิลป์: art-p1-2 art-p2-2 art-p3-1 art-p3-2 art-p5-1 art-p6-1 art-m1-2 art-p6-5
🖌️ งานปั้น วาด และออกแบบ: art-p1-5 art-p3-5 art-m1-3 art-m2-1 art-m2-2 art-m3-1 art-m3-2 art-p2-7 art-p4-5 art-p5-4 art-m1-6
🧵 ศิลปะไทยและท้องถิ่น: art-p2-5 art-p4-4 art-p6-2 art-p1-7 art-m2-6 art-m3-6
🔔 เสียงและจังหวะ: art-p1-3 art-p2-3 art-p3-3 art-p1-6 art-p2-6
🎸 เครื่องดนตรีและวงดนตรี: art-p4-2 art-thai art-p5-2 art-m1-4 art-p3-6 art-m1-7
🎼 โน้ตและองค์ประกอบดนตรี: art-p6-3 art-note art-m2-3 art-p4-6 art-p5-5 art-m3-7
🎧 ดนตรีกับสังคม: art-m2-4 art-m3-3 art-m3-4 art-p6-6 art-m2-7
💃 นาฏศิลป์และการละคร: art-p1-4 art-p2-4 art-p3-4 art-p4-3 art-p5-3 art-p6-4 art-m1-5 art-m2-5 art-m3-5 art-p3-7 art-p4-7 art-p5-6 art-p6-7 art-m2-8 art-m3-8
= การงานอาชีพ
🧺 งานบ้านและเสื้อผ้า: wk-p1-1 wk-p2-1 wk-p3-1 wk-p4-2 wk-p6-3 wk-m3-1 wk-p5-6 wk-m1-8 wk-m2-7
🍳 อาหาร: wk-p2-3 wk-p5-3 wk-m1-3 wk-m2-4 wk-p1-6 wk-p3-6 wk-p4-6 wk-p6-6 wk-m3-7
🌾 งานเกษตร: wk-p1-3 wk-p2-2 wk-p3-2 wk-garden wk-p6-4 wk-m2-2 wk-m3-3 wk-m1-7
🔨 งานช่างและเครื่องมือ: wk-p1-2 wk-p3-3 wk-p4-4 wk-m1-4 wk-m3-4 wk-p5-7 wk-p6-7 wk-m2-6
🧶 งานประดิษฐ์และงานผ้า: wk-p1-5 wk-p2-4 wk-p3-4 wk-p4-3 wk-p5-4 wk-p6-5 wk-m2-3 wk-m1-6 wk-m3-6
🤝 การทำงานและการจัดการ: wk-p3-5 wk-p4-5 wk-m1-2 wk-m2-1
🧾 บัญชีและธุรกิจ: wk-p5-5 wk-account wk-m3-2
👩‍🍳 อาชีพ: wk-p1-4 wk-p2-5 wk-job wk-m1-5 wk-m2-5 wk-m3-5
= ภาษาต่างประเทศ
🔠 ตัวอักษร ตัวเลข และเวลา: en-p1-1 en-p1-2 en-p3-1 en-p4-1 en-p1-10 en-p2-6 en-p2-9 en-p3-9 en-p3-10 en-p4-8
🍎 คำศัพท์รอบตัว: en-p1-3 en-p1-4 en-p1-5 en-p2-2 en-p2-3 en-p2-4 en-p3-4 en-p4-4 en-p5-2 en-p1-7 en-p1-8 en-p1-9 en-p1-11 en-p2-7 en-p2-8 en-p2-10 en-p3-6 en-p3-8 en-p4-6 en-p4-7 en-p5-8 en-p6-6
👋 การสนทนา: en-p2-1 en-p2-5 en-p5-4 en-p5-5 en-m1-1 en-p1-6 en-p5-7 en-p6-10 en-m1-7 en-m3-7
📦 คำนาม บุพบท และกริยาพื้นฐาน: en-p3-2 en-p3-3 en-plural en-p4-3 en-m1-3 en-p3-7 en-p4-9 en-p5-6 en-p5-9 en-p6-8 en-m2-7
☀️ Present Tense: en-p4-2 en-p5-1 en-present en-m1-2 en-m2-2 en-p4-5 en-m1-8
⏪ Past Tense: en-p6-1 en-past en-m1-4 en-m2-1 en-p6-9 en-m3-6 en-m3-8
🔮 Future, Modals และประโยคเงื่อนไข: en-p6-2 en-m2-3 en-m3-3 en-p6-5 en-m1-6 en-m2-6 en-m2-8
📏 การเปรียบเทียบ: en-p5-3 en-p6-3 en-m1-5 en-m2-5
🔗 Passive, Relative Clauses และ Reported Speech: en-m3-1 en-m3-2 en-m3-4
📖 การอ่านและการเขียน: en-p3-5 en-p6-4 en-m2-4 en-m3-5 en-p5-10 en-p6-7 en-m1-9 en-m2-9 en-m3-9 en-m3-10 en-m3-11
= กิจกรรมพัฒนาผู้เรียน
😊 รู้จักตนเองและอารมณ์: act-p1-1 act-p1-3 act-p2-3 act-p4-1 act-p5-1 act-self act-m2-3
🎯 เป้าหมาย เวลา และการเรียน: act-p2-1 act-p3-1 act-p6-1 act-m1-1 act-goal
💼 อาชีพและการศึกษาต่อ: act-p6-2 act-m3-1 act-m3-2
📱 การเงินและโลกออนไลน์: act-p4-2 act-p5-2 act-m2-1
⚜️ ลูกเสือ: act-p1-2 act-p2-2 act-p3-2 act-scout act-p4-5 act-p5-5 act-p6-5 act-m1-3 act-m3-3
💚 จิตอาสา: act-p1-4 act-p2-4 act-p3-4 act-p4-3 act-p5-3 act-m1-2
🤝 การอยู่ร่วมกันและทำงานเป็นทีม: act-p3-3 act-p6-3 act-m2-2
🧠 ชุมนุมนักคิดและนักอ่าน: act-p1-5 act-p2-5 act-p3-5 act-p4-4 act-p5-4 act-p6-4 act-m1-4 act-m2-4 act-m3-4
`.trim().split(/^= /m).filter(Boolean).map(b => { const L = b.trim().split('\n'); return [L[0].trim(), L.slice(1).map(x => { const i = x.lastIndexOf(':'), j = x.indexOf(' '), t = x.slice(j + 1, i); WS.TICON[L[0].trim() + '/' + t] = x.slice(0, j); return [t, x.slice(i + 1).trim().split(' ')]; })]; }));
