/* Portfolio translations. Key = the English text on the page (spaces collapsed); value = [Korean, Bangla].
   Text that is the same in every language (product names, model numbers) is simply left out. */
window.PORTFOLIO_I18N = {
  // ---------- page ----------
  'Nazmul Haque Portfolio': ['Nazmul Haque 포트폴리오', 'নাজমুল হক পোর্টফোলিও'],
  'Language': ['언어', 'ভাষা'],

  // ---------- hero ----------
  'Open to automation & robotics roles': ['자동화·로봇 분야 채용 문의 환영', 'অটোমেশন ও রোবোটিক্স পদে কাজের জন্য প্রস্তুত'],
  'Md Nazmul Haque': ['Md Nazmul Haque', 'মোঃ নাজমুল হক'],
  'Automation & Robotics Engineer': ['자동화 · 로봇 엔지니어', 'অটোমেশন ও রোবোটিক্স ইঞ্জিনিয়ার'],
  'I build industrial automation cells end to end: PLC ladder logic and motion control, HMI and SCADA screens, and the Python vision and robot code that ties them together. My projects include a cell that sorts parts by weight using a PLC-driven gantry, a 6-axis robot arm and a 3D depth camera, a conveyor line that sorts parts by length, and a 6-floor elevator controlled by a PLC and an HMI.': [
    '저는 산업 자동화 설비를 처음부터 끝까지 만듭니다. PLC 래더 로직과 모션 제어, HMI·SCADA 화면, 그리고 이 모두를 연결하는 Python 비전·로봇 코드를 직접 개발합니다. 대표 프로젝트로는 PLC 갠트리와 6축 로봇팔, 3D 깊이 카메라로 부품을 무게별로 분류하는 설비, 부품을 길이별로 분류하는 컨베이어 라인, 그리고 PLC와 HMI로 제어하는 6층 승강기가 있습니다.',
    'আমি শুরু থেকে শেষ পর্যন্ত শিল্প অটোমেশন সেল তৈরি করি: PLC ল্যাডার লজিক ও মোশন কন্ট্রোল, HMI ও SCADA স্ক্রিন, এবং এগুলোকে একসাথে যুক্ত করা Python ভিশন ও রোবট কোড। আমার প্রজেক্টগুলোর মধ্যে আছে PLC-চালিত গ্যান্ট্রি, ৬-অক্ষের রোবট আর্ম ও 3D ডেপথ ক্যামেরা দিয়ে ওজন অনুযায়ী যন্ত্রাংশ বাছাইয়ের একটি সেল, দৈর্ঘ্য অনুযায়ী যন্ত্রাংশ বাছাইয়ের একটি কনভেয়র লাইন, এবং PLC ও HMI দিয়ে নিয়ন্ত্রিত একটি ৬ তলার লিফট।'],
  'Weight sorting cell ↓': ['무게 분류 설비 ↓', 'ওজন বাছাই সেল ↓'],
  '3D simulator ↓': ['3D 시뮬레이터 ↓', '3D সিমুলেটর ↓'],
  'Conveyor sorter + 3D ↓': ['컨베이어 분류기 + 3D ↓', 'কনভেয়র সর্টার + 3D ↓'],
  '6-floor elevator + 3D ↓': ['6층 승강기 + 3D ↓', '৬ তলার লিফট + 3D ↓'],

  // ---------- skills ----------
  'Skills': ['보유 기술', 'দক্ষতা'],
  'What I work with': ['다루는 기술', 'যা নিয়ে আমি কাজ করি'],
  'PLC & motion': ['PLC · 모션', 'PLC ও মোশন'],
  'XG5000 ladder': ['XG5000 래더', 'XG5000 ল্যাডার'],
  '2-axis positioning': ['2축 위치 제어', '২-অক্ষ পজিশনিং'],
  'Load-cell module': ['로드셀 모듈', 'লোড-সেল মডিউল'],
  'AC motor control': ['AC 모터 제어', 'AC মোটর নিয়ন্ত্রণ'],
  'Pneumatics': ['공압', 'নিউমেটিক্স'],
  'Sensors': ['센서', 'সেন্সর'],
  'Alarm design': ['알람 설계', 'অ্যালার্ম ডিজাইন'],
  'Robotics & vision': ['로봇 · 비전', 'রোবোটিক্স ও ভিশন'],
  'G-code over serial': ['시리얼 G-code 제어', 'সিরিয়াল G-code নিয়ন্ত্রণ'],
  'Hand-eye calibration': ['핸드-아이 캘리브레이션', 'হ্যান্ড-আই ক্যালিব্রেশন'],
  'Software': ['소프트웨어', 'সফটওয়্যার'],

  // ---------- weight sorting cell ----------
  'Featured project': ['대표 프로젝트', 'প্রধান প্রজেক্ট'],
  'Automated Weight Sorting Cell': ['자동 무게 분류 설비', 'স্বয়ংক্রিয় ওজন বাছাই সেল'],
  'Team': ['팀', 'দল'],
  'Group 1': ['1조', 'গ্রুপ ১'],
  'Group 2': ['2조', 'গ্রুপ ২'],
  'When': ['기간', 'সময়'],
  'Nov 2026': ['2026년 11월', 'নভেম্বর ২০২৬'],
  'Controller': ['컨트롤러', 'কন্ট্রোলার'],
  'Output': ['출력', 'আউটপুট'],
  '9 slots, ordered by weight': ['무게 순으로 9칸에 적재', 'ওজন অনুযায়ী সাজানো ৯টি স্লট'],
  "A working sorting cell that picks blocks, weighs each one on a load cell and places it into one of nine positions in weight order. A 2-axis servo gantry with a pneumatic gripper does the sorting under PLC control. On top of that, a 3D camera finds blocks on the table and a 6-axis robot arm feeds them to the load cell, waiting for the PLC's weight reading before it starts the next pick.": [
    '블록을 집어 로드셀에서 하나씩 무게를 재고, 무게 순서대로 9개 위치 중 한 곳에 놓는 실제 동작하는 분류 설비입니다. 공압 그리퍼가 달린 2축 서보 갠트리가 PLC 제어로 분류를 합니다. 여기에 3D 카메라가 테이블 위의 블록을 찾고, 6축 로봇팔이 블록을 로드셀에 올립니다. 로봇은 PLC의 무게 값을 받은 뒤에 다음 블록을 집습니다.',
    'এটি একটি সচল বাছাই সেল, যা ব্লক তুলে লোড সেলে প্রতিটির ওজন মাপে এবং ওজনের ক্রম অনুযায়ী নয়টি অবস্থানের একটিতে রাখে। নিউমেটিক গ্রিপারসহ একটি ২-অক্ষের সার্ভো গ্যান্ট্রি PLC নিয়ন্ত্রণে বাছাইয়ের কাজ করে। এর সাথে একটি 3D ক্যামেরা টেবিলের ব্লক খুঁজে বের করে, আর একটি ৬-অক্ষের রোবট আর্ম সেগুলো লোড সেলে দেয়। পরের ব্লক তোলার আগে রোবট PLC-এর ওজন রিডিংয়ের জন্য অপেক্ষা করে।'],
  'depth + colour camera': ['깊이 + 컬러 카메라', 'ডেপথ + কালার ক্যামেরা'],
  'Python vision app': ['Python 비전 프로그램', 'Python ভিশন অ্যাপ'],
  'OpenCV · block pose': ['OpenCV · 블록 위치', 'OpenCV · ব্লকের অবস্থান'],
  '6-axis arm': ['6축 로봇팔', '৬-অক্ষের আর্ম'],
  'G-code / serial': ['G-code / 시리얼', 'G-code / সিরিয়াল'],
  'USB serial · RS-485 · Ethernet': ['USB 시리얼 · RS-485 · 이더넷', 'USB সিরিয়াল · RS-485 · ইথারনেট'],
  'Ethernet · FEnet': ['이더넷 · FEnet', 'ইথারনেট · FEnet'],
  'ladder · step sequencer': ['래더 · 스텝 시퀀스', 'ল্যাডার · স্টেপ সিকোয়েন্সার'],
  'Load cell': ['로드셀', 'লোড সেল'],
  'weight → D00400': ['무게 → D00400', 'ওজন → D00400'],
  'places block': ['블록 올림', 'ব্লক রাখে'],
  'analog in': ['아날로그 입력', 'অ্যানালগ ইনপুট'],
  '2-axis gantry': ['2축 갠트리', '২-অক্ষের গ্যান্ট্রি'],
  'servo + pneumatic gripper': ['서보 + 공압 그리퍼', 'সার্ভো + নিউমেটিক গ্রিপার'],
  'sorted output, light → heavy': ['분류 결과: 가벼움 → 무거움', 'বাছাই ফল: হালকা → ভারী'],
  'System diagram: the D455 camera feeds a Python vision program, which drives the Mirobot arm over USB serial. The arm places blocks on the load cell. The XGB PLC reads the load cell, drives the 2-axis gantry into 9 sorted slots, and reports the weight back to Python over RS-485. HMI and SCADA connect to the PLC over Ethernet.': [
    '시스템 구성도: D455 카메라가 Python 비전 프로그램에 영상을 보내고, 프로그램은 USB 시리얼로 Mirobot 로봇팔을 움직입니다. 로봇팔은 블록을 로드셀에 올립니다. XGB PLC는 로드셀 값을 읽어 2축 갠트리로 9칸에 분류하고, 무게를 RS-485로 Python에 보냅니다. HMI와 SCADA는 이더넷으로 PLC에 연결됩니다.',
    'সিস্টেম ডায়াগ্রাম: D455 ক্যামেরা একটি Python ভিশন প্রোগ্রামে তথ্য পাঠায়, যা USB সিরিয়ালের মাধ্যমে Mirobot আর্ম চালায়। আর্ম ব্লকগুলো লোড সেলে রাখে। XGB PLC লোড সেল পড়ে, ২-অক্ষের গ্যান্ট্রি দিয়ে ৯টি স্লটে বাছাই করে এবং RS-485 দিয়ে ওজন Python-এ ফেরত পাঠায়। HMI ও SCADA ইথারনেটের মাধ্যমে PLC-এর সাথে যুক্ত।'],
  'How the parts talk to each other. The dashed link is the weight reading the PLC sends back to the Python program.': [
    '각 장치가 서로 통신하는 방식입니다. 점선은 PLC가 Python 프로그램으로 보내는 무게 값입니다.',
    'যন্ত্রাংশগুলো কীভাবে একে অপরের সাথে যোগাযোগ করে। ড্যাশ দেওয়া লাইনটি হলো PLC থেকে Python প্রোগ্রামে ফেরত পাঠানো ওজনের রিডিং।'],
  'The weight sorting cell from the operator side: the Mirobot arm beside the load cell, the RealSense D455 camera on its stand, numbered blue blocks on the infeed plate, the 9 numbered slots under the gantry, a signal tower, and the TOP HMI with start, stop and emergency stop buttons.': [
    '작업자 쪽에서 본 무게 분류 설비: 로드셀 옆의 Mirobot 로봇팔, 스탠드에 단 RealSense D455 카메라, 투입판 위의 번호 붙은 파란 블록, 갠트리 아래 번호가 붙은 9칸, 신호등 타워, 그리고 시작·정지·비상정지 버튼이 있는 TOP HMI.',
    'অপারেটরের দিক থেকে ওজন বাছাই সেল: লোড সেলের পাশে Mirobot আর্ম, স্ট্যান্ডে RealSense D455 ক্যামেরা, ইনফিড প্লেটে নম্বর দেওয়া নীল ব্লক, গ্যান্ট্রির নিচে নম্বর দেওয়া ৯টি ঘর, একটি সিগন্যাল টাওয়ার, আর স্টার্ট, স্টপ ও জরুরি স্টপ বোতামসহ TOP HMI।'],
  'The whole machine: the aluminium frame with the 2-axis ball-screw gantry and cable chains on top, the Mirobot arm and blue blocks on the right, and the control cabinet below with the PLC, servo drives, terminal blocks and wiring ducts.': [
    '설비 전체: 위쪽에 2축 볼스크루 갠트리와 케이블 체인이 있는 알루미늄 프레임, 오른쪽의 Mirobot 로봇팔과 파란 블록, 그리고 아래쪽에 PLC, 서보 드라이브, 단자대, 배선 덕트가 있는 제어반.',
    'পুরো মেশিন: উপরে ২-অক্ষের বল-স্ক্রু গ্যান্ট্রি ও কেবল চেইনসহ অ্যালুমিনিয়াম ফ্রেম, ডানদিকে Mirobot আর্ম ও নীল ব্লক, আর নিচে PLC, সার্ভো ড্রাইভ, টার্মিনাল ব্লক ও ওয়্যারিং ডাক্টসহ কন্ট্রোল ক্যাবিনেট।'],
  'The finished cell. Left: the Mirobot arm next to the load cell, the RealSense D455 on its stand, the infeed plate with numbered blocks, the 9 slots and the TOP HMI. Right: the whole machine, with the gantry on top and the PLC, servo drives and wiring in the cabinet below.': [
    '완성된 설비. 왼쪽: 로드셀 옆의 Mirobot 로봇팔, 스탠드의 RealSense D455, 번호 붙은 블록이 놓인 투입판, 9칸, TOP HMI. 오른쪽: 설비 전체로, 위에는 갠트리, 아래 제어반에는 PLC, 서보 드라이브, 배선이 있습니다.',
    'সম্পূর্ণ সেল। বাঁয়ে: লোড সেলের পাশে Mirobot আর্ম, স্ট্যান্ডে RealSense D455, নম্বর দেওয়া ব্লকসহ ইনফিড প্লেট, ৯টি ঘর আর TOP HMI। ডানে: পুরো মেশিন, উপরে গ্যান্ট্রি আর নিচের ক্যাবিনেটে PLC, সার্ভো ড্রাইভ ও ওয়্যারিং।'],
  'PLC sorting logic': ['PLC 분류 로직', 'PLC বাছাই লজিক'],
  'Ladder program in six parts: basic operation, coordinate setup, auto run, manual jog, errors and lamps. Step registers drive homing, pick and place, and sorting. A 9-slot weight table is reordered by swapping entries.': [
    '래더 프로그램은 기본 동작, 좌표 설정, 자동 운전, 수동 조그, 에러, 램프의 6개 부분으로 나뉩니다. 스텝 레지스터가 원점 복귀, 픽앤플레이스, 분류를 순서대로 진행합니다. 9칸 무게 테이블은 값을 서로 바꾸는 방식으로 정렬합니다.',
    'ল্যাডার প্রোগ্রামটি ছয় ভাগে বিভক্ত: বেসিক অপারেশন, কোঅর্ডিনেট সেটআপ, অটো রান, ম্যানুয়াল জগ, এরর ও ল্যাম্প। স্টেপ রেজিস্টার হোমিং, পিক অ্যান্ড প্লেস ও বাছাই পরিচালনা করে। ৯-স্লটের ওজন টেবিলটি মান অদলবদল করে সাজানো হয়।'],
  'XG5000 · XGB · positioning · load-cell module': ['XG5000 · XGB · 위치 제어 · 로드셀 모듈', 'XG5000 · XGB · পজিশনিং · লোড-সেল মডিউল'],
  '3D vision and robot': ['3D 비전과 로봇', '3D ভিশন ও রোবট'],
  "Finds blue blocks by colour and depth. Fits the table plane, then gets each block's centre, size and rotation. Sends the Mirobot raw G-code over USB serial, with no vendor library.": [
    '색상과 깊이 정보로 파란 블록을 찾습니다. 테이블 평면을 맞춘 뒤 각 블록의 중심, 크기, 회전각을 구합니다. 제조사 라이브러리 없이 USB 시리얼로 Mirobot에 G-code를 직접 보냅니다.',
    'রং ও গভীরতা দেখে নীল ব্লক খুঁজে বের করে। টেবিলের সমতল নির্ধারণ করে প্রতিটি ব্লকের কেন্দ্র, আকার ও ঘূর্ণন বের করে। কোনো ভেন্ডর লাইব্রেরি ছাড়াই USB সিরিয়ালে Mirobot-কে সরাসরি G-code পাঠায়।'],
  'Operator app with face login': ['얼굴 인식 로그인 운영 프로그램', 'ফেস লগইনসহ অপারেটর অ্যাপ'],
  'A desktop app with face-recognition sign-in, Admin and Operator roles, English and Korean screens, calibration tools, a run log and a live 3D view of the robot.': [
    '얼굴 인식 로그인, 관리자·작업자 권한, 영어·한국어 화면, 캘리브레이션 도구, 운전 기록, 로봇 실시간 3D 화면을 갖춘 데스크톱 프로그램입니다.',
    'ফেস-রিকগনিশন সাইন-ইন, অ্যাডমিন ও অপারেটর রোল, ইংরেজি ও কোরিয়ান স্ক্রিন, ক্যালিব্রেশন টুল, রান লগ এবং রোবটের লাইভ 3D ভিউসহ একটি ডেস্কটপ অ্যাপ।'],
  'HMI, SCADA and simulators': ['HMI, SCADA, 시뮬레이터', 'HMI, SCADA ও সিমুলেটর'],
  'An HMI panel for the sorter, a CIMON SCADA tag set covering two production lines, and browser-based 3D simulators of the machine packaged as Windows apps.': [
    '분류기용 HMI 화면, 두 생산 라인을 다루는 CIMON SCADA 태그 세트, 그리고 Windows 프로그램으로 만든 브라우저 기반 3D 설비 시뮬레이터입니다.',
    'সর্টারের জন্য একটি HMI প্যানেল, দুটি প্রোডাকশন লাইনের জন্য CIMON SCADA ট্যাগ সেট, এবং Windows অ্যাপ হিসেবে প্যাকেজ করা ব্রাউজার-ভিত্তিক 3D মেশিন সিমুলেটর।'],
  'PLC, Python and SCADA files on GitHub ↗': ['GitHub의 PLC · Python · SCADA 파일 ↗', 'GitHub-এ PLC, Python ও SCADA ফাইল ↗'],

  // ---------- weight sorter simulator ----------
  'Try it in your browser': ['브라우저에서 직접 해 보기', 'ব্রাউজারে চালিয়ে দেখুন'],
  '3D machine simulator': ['3D 설비 시뮬레이터', '3D মেশিন সিমুলেটর'],
  "A 3D model of the sorting machine and the Mirobot arm, built with Three.js from the machine's CAD mesh and the official Mirobot model. Drag to turn the view and scroll to zoom. It runs a full sorting cycle on screen, so anyone can see how the machine works without the hardware. The first load takes a few seconds because the model is about 15 MB.": [
    '설비의 CAD 모델과 Mirobot 공식 모델로 Three.js를 사용해 만든 분류 설비와 로봇팔의 3D 모델입니다. 드래그하면 시점이 돌아가고, 스크롤하면 확대됩니다. 화면에서 전체 분류 과정이 실행되므로 실제 장비 없이도 설비가 어떻게 동작하는지 볼 수 있습니다. 모델 크기가 약 15MB라 처음 불러올 때 몇 초 걸립니다.',
    'মেশিনের CAD মেশ ও অফিসিয়াল Mirobot মডেল থেকে Three.js দিয়ে তৈরি বাছাই মেশিন ও Mirobot আর্মের একটি 3D মডেল। ভিউ ঘোরাতে ড্র্যাগ করুন, জুম করতে স্ক্রল করুন। স্ক্রিনে পুরো বাছাই চক্রটি চলে, তাই হার্ডওয়্যার ছাড়াই যে কেউ মেশিনটি কীভাবে কাজ করে দেখতে পারেন। মডেলটি প্রায় ১৫ MB হওয়ায় প্রথমবার লোড হতে কয়েক সেকেন্ড লাগে।'],
  '3D simulator of the weight sorting machine': ['무게 분류 설비 3D 시뮬레이터', 'ওজন বাছাই মেশিনের 3D সিমুলেটর'],
  'Load the 3D simulator': ['3D 시뮬레이터 불러오기', '3D সিমুলেটর লোড করুন'],
  'Open full screen ↗': ['전체 화면으로 열기 ↗', 'পূর্ণ স্ক্রিনে খুলুন ↗'],

  // ---------- Motion-X Studio ----------
  'The operator app we wrote in Python to run the vision, weighing and robot cell from one window. It links the D455 camera, the PLC load cell (over RS-485) and the WLKATA Mirobot, and shows a live 3D view of the robot.': [
    '비전, 계량, 로봇 설비를 한 화면에서 운영하기 위해 Python으로 만든 운영 프로그램입니다. D455 카메라, PLC 로드셀(RS-485), WLKATA Mirobot을 연결하고, 로봇의 실시간 3D 화면을 보여 줍니다.',
    'ভিশন, ওজন মাপা ও রোবট সেল এক উইন্ডো থেকে চালাতে আমরা Python-এ এই অপারেটর অ্যাপটি লিখেছি। এটি D455 ক্যামেরা, PLC লোড সেল (RS-485-এর মাধ্যমে) ও WLKATA Mirobot-কে যুক্ত করে এবং রোবটের লাইভ 3D ভিউ দেখায়।'],
  'Motion-X Studio dashboard during a live run, in Korean: the D455 camera view with a detected blue block and its robot coordinates, the 3D robot simulator, machine state, the PLC start bit and block count, load-cell weight, session counts, the live HMI panel and the START, STOP and AUTO buttons.': [
    '실제 운전 중인 Motion-X Studio 대시보드(한국어 화면): 파란 블록을 찾아 로봇 좌표를 표시한 D455 카메라 화면, 3D 로봇 시뮬레이터, 설비 상태, PLC 시작 비트와 블록 수, 로드셀 무게, 작업 수량, 실시간 HMI 화면, START·STOP·AUTO 버튼.',
    'লাইভ রানের সময় Motion-X Studio ড্যাশবোর্ড (কোরিয়ান স্ক্রিন): শনাক্ত করা নীল ব্লক ও তার রোবট স্থানাঙ্কসহ D455 ক্যামেরার ছবি, 3D রোবট সিমুলেটর, মেশিনের অবস্থা, PLC স্টার্ট বিট ও ব্লকের সংখ্যা, লোড সেলের ওজন, সেশনের গণনা, লাইভ HMI প্যানেল আর START, STOP ও AUTO বোতাম।'],
  'The dashboard during a real run (Korean screen). The camera has found a block and shows its X, Y, Z and height; the 3D robot follows the real arm, and the live HMI panel mirrors the TOP touchscreen. One button switches the whole app to English.': [
    '실제 운전 중인 대시보드(한국어 화면). 카메라가 블록을 찾아 X, Y, Z와 높이를 표시하고, 3D 로봇은 실제 로봇팔을 따라 움직이며, 실시간 HMI 화면은 TOP 터치스크린과 같은 내용을 보여 줍니다. 버튼 하나로 프로그램 전체를 영어로 바꿀 수 있습니다.',
    'আসল রানের সময় ড্যাশবোর্ড (কোরিয়ান স্ক্রিন)। ক্যামেরা একটি ব্লক খুঁজে তার X, Y, Z ও উচ্চতা দেখায়; 3D রোবট আসল আর্মকে অনুসরণ করে, আর লাইভ HMI প্যানেল TOP টাচস্ক্রিনের মতোই দেখায়। একটি বোতামেই পুরো অ্যাপ ইংরেজিতে বদলে যায়।'],
  'Motion-X Studio Learning screen, in Korean: a table of the pick-height correction learned for stack layers 1, 2 and 3, with weighed and missed counts and success rates of 87, 96 and 100 percent.': [
    'Motion-X Studio 학습 화면(한국어): 적층 1·2·3단마다 학습한 집기 높이 보정값, 계량 완료·실패 수, 성공률 87·96·100 %를 보여 주는 표.',
    'Motion-X Studio-এর লার্নিং স্ক্রিন (কোরিয়ান): স্তূপের ১, ২ ও ৩ নম্বর স্তরের জন্য শেখা তোলার উচ্চতার সংশোধন, ওজন নেওয়া ও মিস হওয়ার সংখ্যা এবং ৮৭, ৯৬ ও ১০০ শতাংশ সাফল্যের হারসহ একটি টেবিল।'],
  'The Learning screen after real runs: the pick-height correction learned for each stack layer, with 13, 24 and 22 blocks weighed and success rates of 87 %, 96 % and 100 %.': [
    '실제 운전 후의 학습 화면: 적층 단마다 학습한 집기 높이 보정값으로, 13개·24개·22개 블록을 계량했고 성공률은 87 %, 96 %, 100 %입니다.',
    'আসল রানের পর লার্নিং স্ক্রিন: স্তূপের প্রতিটি স্তরের জন্য শেখা তোলার উচ্চতার সংশোধন; ১৩, ২৪ ও ২২টি ব্লকের ওজন নেওয়া হয়েছে, সাফল্যের হার ৮৭ %, ৯৬ % ও ১০০ %।'],
  'Motion-X Studio automatic calibration screen, in Korean: the run and cancel buttons, the last calibration on 2026-12-17 with an average error of 1.0 mm, and the D455 camera view with a detected block marked with its robot coordinates.': [
    'Motion-X Studio 자동 보정 화면(한국어): 실행·취소 버튼, 2026-12-17 최근 보정과 평균 오차 1.0 mm, 그리고 찾은 블록을 로봇 좌표와 함께 표시한 D455 카메라 화면.',
    'Motion-X Studio-এর স্বয়ংক্রিয় ক্যালিব্রেশন স্ক্রিন (কোরিয়ান): চালু ও বাতিল বোতাম, ২০২৬-১২-১৭ তারিখের শেষ ক্যালিব্রেশন ও গড় ত্রুটি ১.০ মিমি, আর রোবট স্থানাঙ্কসহ শনাক্ত করা ব্লক দেখানো D455 ক্যামেরার ছবি।'],
  'Automatic camera-to-robot calibration: the robot visits 36 points in about 3 minutes. The last run gave an average error of 1.0 mm; the camera view shows a block found at X164 Y62 Z119, 94 mm high.': [
    '카메라-로봇 자동 보정: 로봇이 약 3분 동안 36개 지점을 이동합니다. 최근 보정의 평균 오차는 1.0 mm이며, 카메라 화면은 X164 Y62 Z119, 높이 94 mm에서 찾은 블록을 보여 줍니다.',
    'ক্যামেরা-থেকে-রোবট স্বয়ংক্রিয় ক্যালিব্রেশন: রোবট প্রায় ৩ মিনিটে ৩৬টি বিন্দুতে যায়। শেষবারের গড় ত্রুটি ছিল ১.০ মিমি; ক্যামেরার ছবিতে X164 Y62 Z119-এ পাওয়া ৯৪ মিমি উঁচু একটি ব্লক দেখা যাচ্ছে।'],
  'Motion-X Studio Users screen, in Korean: buttons to add a face ID, re-scan, set Admin or Operator and delete, and a table of registered users with role, department, photo count and date. Other team members\' names are blurred.': [
    'Motion-X Studio 사용자 화면(한국어): 얼굴 ID 등록, 다시 스캔, 관리자·작업자 지정, 삭제 버튼과 권한, 부서, 사진 수, 등록일이 있는 사용자 표. 다른 팀원의 이름은 흐리게 처리했습니다.',
    'Motion-X Studio-এর ব্যবহারকারী স্ক্রিন (কোরিয়ান): ফেস আইডি যোগ, আবার স্ক্যান, অ্যাডমিন বা অপারেটর নির্ধারণ ও মুছে ফেলার বোতাম, আর ভূমিকা, বিভাগ, ছবির সংখ্যা ও তারিখসহ নিবন্ধিত ব্যবহারকারীদের টেবিল। দলের অন্য সদস্যদের নাম ঝাপসা করা হয়েছে।'],
  'Part of the Motion-X log: the app auto-locks after no use, a face login unlocks it, the PLC login and pause bits switch with it, and a dropped PLC Ethernet link is reopened automatically.': [
    'Motion-X 기록의 일부: 사용하지 않으면 자동으로 잠기고, 얼굴 로그인으로 풀리며, PLC 로그인·일시정지 비트가 함께 바뀌고, 끊어진 PLC 이더넷 연결을 자동으로 다시 엽니다.',
    'Motion-X লগের একটি অংশ: ব্যবহার না হলে অ্যাপ নিজে লক হয়, ফেস লগইনে খোলে, PLC লগইন ও পজ বিট সাথে সাথে বদলায়, আর বিচ্ছিন্ন PLC ইথারনেট সংযোগ স্বয়ংক্রিয়ভাবে আবার চালু হয়।'],
  'Left: the Users screen, where an Admin adds or re-scans face IDs and sets roles; the face model retrains after every change (teammates\' names blurred). Right: the log, showing auto-lock, face login, the PLC bits M00950 and M0002E following the login, and the PLC link reconnecting by itself.': [
    '왼쪽: 사용자 화면. 관리자가 얼굴 ID를 등록하거나 다시 스캔하고 권한을 정하며, 변경할 때마다 얼굴 모델이 다시 학습됩니다(팀원 이름은 흐리게 처리). 오른쪽: 기록 화면으로, 자동 잠금, 얼굴 로그인, 로그인에 따라 바뀌는 PLC 비트 M00950·M0002E, 스스로 다시 연결되는 PLC 통신을 보여 줍니다.',
    'বাঁয়ে: ব্যবহারকারী স্ক্রিন, যেখানে অ্যাডমিন ফেস আইডি যোগ বা আবার স্ক্যান করেন এবং ভূমিকা ঠিক করেন; প্রতিটি পরিবর্তনের পর ফেস মডেল আবার শেখে (সহকর্মীদের নাম ঝাপসা)। ডানে: লগ, যেখানে স্বয়ংক্রিয় লক, ফেস লগইন, লগইনের সাথে বদলানো PLC বিট M00950 ও M0002E, আর নিজে থেকে আবার সংযুক্ত হওয়া PLC লিংক দেখা যায়।'],
  'Try Motion-X in your browser': ['브라우저에서 Motion-X 체험하기', 'ব্রাউজারে Motion-X চালিয়ে দেখুন'],
  "A web version of the Motion-X operator app, driving a 3D Mirobot cell. Press START, or set a block count and press START on the HMI panel: the simulated D455 finds the top block, the robot picks it and puts it on the load cell, and the PLC's gantry takes it away by weight. Missed picks teach the pick height on the Learning page, Calibration runs the 36-point routine, and Lock shows the face-login screen. Everything runs in the browser; no camera is used.": [
    'Motion-X 운영 프로그램의 웹 버전으로, 3D Mirobot 설비를 움직입니다. START를 누르거나 블록 수를 정하고 HMI 패널의 START를 누르세요. 시뮬레이션 D455가 맨 위 블록을 찾고, 로봇이 집어 로드셀에 올리면, PLC의 갠트리가 무게에 따라 가져갑니다. 집기에 실패하면 학습 페이지에서 집는 높이를 학습하고, 보정은 36개 지점 루틴을 실행하며, 잠금은 얼굴 로그인 화면을 보여 줍니다. 모두 브라우저에서 동작하며 카메라는 사용하지 않습니다.',
    'Motion-X অপারেটর অ্যাপের একটি ওয়েব সংস্করণ, যা একটি 3D Mirobot সেল চালায়। START চাপুন, অথবা ব্লকের সংখ্যা ঠিক করে HMI প্যানেলে START চাপুন: সিমুলেটেড D455 সবচেয়ে উপরের ব্লক খুঁজে নেয়, রোবট সেটি তুলে লোড সেলে রাখে, আর PLC-এর গ্যান্ট্রি ওজন অনুযায়ী সেটি নিয়ে যায়। মিস হলে লার্নিং পেজে তোলার উচ্চতা শেখে, ক্যালিব্রেশন ৩৬-বিন্দুর রুটিন চালায়, আর লক ফেস-লগইন স্ক্রিন দেখায়। সবকিছু ব্রাউজারেই চলে; কোনো ক্যামেরা ব্যবহার হয় না।'],
  'Load the Motion-X demo': ['Motion-X 데모 불러오기', 'Motion-X ডেমো লোড করুন'],
  'Open the demo full screen ↗': ['데모를 전체 화면으로 열기 ↗', 'ডেমো পূর্ণ স্ক্রিনে খুলুন ↗'],
  'Motion-X Studio web demo': ['Motion-X Studio 웹 데모', 'Motion-X Studio ওয়েব ডেমো'],
  'Results on the real machine: after learning, 87 %, 96 % and 100 % of picks succeeded on stack layers 1, 2 and 3, and automatic calibration reached an average error of 1.0 mm.': ['실제 설비 결과: 학습 후 적층 1, 2, 3단에서 집기 성공률 87 %, 96 %, 100 %를 달성했고, 자동 보정의 평균 오차는 1.0 mm였습니다.', 'আসল মেশিনে ফলাফল: শেখার পর স্তূপের ১, ২ ও ৩ নম্বর স্তরে তোলার সাফল্য ছিল ৮৭ %, ৯৬ % ও ১০০ %, আর স্বয়ংক্রিয় ক্যালিব্রেশনের গড় ত্রুটি ছিল ১.০ মিমি।'],
  'Screen': ['화면', 'স্ক্রিন'],
  'What it does': ['기능', 'কী করে'],
  'Face login': ['얼굴 인식 로그인', 'ফেস লগইন'],
  'Webcam sign-in with OpenCV face recognition. A person is logged in after 5 matching frames, and the app locks itself after 10 minutes without use.': [
    'OpenCV 얼굴 인식으로 웹캠 로그인을 합니다. 5프레임 연속으로 일치하면 로그인되고, 10분 동안 사용하지 않으면 자동으로 잠깁니다.',
    'OpenCV ফেস রিকগনিশন দিয়ে ওয়েবক্যামে সাইন-ইন। পরপর ৫টি ফ্রেম মিললে লগইন হয়, আর ১০ মিনিট ব্যবহার না হলে অ্যাপ নিজে থেকে লক হয়ে যায়।'],
  'Dashboard': ['대시보드', 'ড্যাশবোর্ড'],
  'Live camera view, 3D robot simulator, machine state, load cell weight, session counts and the START / STOP / AUTO controls.': [
    '실시간 카메라 화면, 3D 로봇 시뮬레이터, 설비 상태, 로드셀 무게, 작업 수량, START / STOP / AUTO 버튼.',
    'লাইভ ক্যামেরা ভিউ, 3D রোবট সিমুলেটর, মেশিনের অবস্থা, লোড সেলের ওজন, সেশনের গণনা এবং START / STOP / AUTO কন্ট্রোল।'],
  'Learning': ['학습', 'লার্নিং'],
  'Pick height learned per stack layer. A good pick moves the next one 1 mm higher, a miss 3 mm lower, within set limits.': [
    '적층 단마다 집는 높이를 학습합니다. 성공하면 다음 높이를 1mm 올리고, 실패하면 3mm 내립니다(정해진 범위 안에서).',
    'প্রতিটি স্তূপের স্তরের জন্য তোলার উচ্চতা শেখে। সফল হলে পরেরটি ১ মিমি উপরে, ব্যর্থ হলে ৩ মিমি নিচে—নির্ধারিত সীমার মধ্যে।'],
  'Calibration': ['캘리브레이션', 'ক্যালিব্রেশন'],
  'One-click automatic camera-to-robot calibration. The result is rejected if the error is over 15 mm. Admin only.': [
    '버튼 한 번으로 카메라-로봇 자동 캘리브레이션을 합니다. 오차가 15mm를 넘으면 결과를 버립니다. 관리자 전용.',
    'এক ক্লিকে স্বয়ংক্রিয় ক্যামেরা-থেকে-রোবট ক্যালিব্রেশন। ত্রুটি ১৫ মিমির বেশি হলে ফল বাতিল হয়। শুধু অ্যাডমিনের জন্য।'],
  'Users': ['사용자', 'ব্যবহারকারী'],
  'Add, re-scan or delete face IDs with Admin or Operator roles. The face model retrains itself after every change.': [
    '관리자 또는 작업자 권한으로 얼굴 ID를 추가, 재등록, 삭제합니다. 변경할 때마다 얼굴 모델이 자동으로 다시 학습됩니다.',
    'অ্যাডমিন বা অপারেটর রোলসহ ফেস আইডি যোগ, পুনরায় স্ক্যান বা মুছে ফেলা যায়। প্রতিটি পরিবর্তনের পর ফেস মডেল নিজে থেকে আবার প্রশিক্ষিত হয়।'],
  'Log': ['기록', 'লগ'],
  'Machine log and access log.': ['설비 기록과 접속 기록.', 'মেশিন লগ ও অ্যাক্সেস লগ।'],
  'Live 3D robot': ['실시간 3D 로봇', 'লাইভ 3D রোবট'],
  'With the real robot, the 3D arm follows the joint angles read from every status reply. In dry-run mode every robot command is turned into joint angles and animated, so a whole run can be checked without moving the robot.': [
    '실제 로봇과 연결되면 3D 로봇팔이 상태 응답에서 읽은 관절 각도를 그대로 따라 움직입니다. 드라이런 모드에서는 모든 로봇 명령을 관절 각도로 바꿔 애니메이션으로 보여 주므로, 로봇을 움직이지 않고도 전체 작업을 확인할 수 있습니다.',
    'আসল রোবটের সাথে, 3D আর্মটি প্রতিটি স্ট্যাটাস উত্তর থেকে পড়া জয়েন্ট অ্যাঙ্গেল অনুসরণ করে। ড্রাই-রান মোডে প্রতিটি রোবট কমান্ড জয়েন্ট অ্যাঙ্গেলে রূপান্তর করে অ্যানিমেট করা হয়, তাই রোবট না নড়িয়েই পুরো কাজ যাচাই করা যায়।'],
  'Python · NumPy · robot kinematics': ['Python · NumPy · 로봇 기구학', 'Python · NumPy · রোবট কাইনেমেটিক্স'],
  'Pick height per block': ['블록별 집는 높이', 'প্রতি ব্লকে তোলার উচ্চতা'],
  'Each block is picked at its own height: 12.0 + 1.05 × the height the camera measures. The rule was fitted to heights taught in WLKATA Studio and checked on the real robot.': [
    '블록마다 자기 높이에서 집습니다: 12.0 + 1.05 × 카메라가 잰 높이. 이 식은 WLKATA Studio에서 티칭한 높이에 맞춰 만들었고, 실제 로봇으로 검증했습니다.',
    'প্রতিটি ব্লক তার নিজের উচ্চতায় তোলা হয়: ১২.০ + ১.০৫ × ক্যামেরার মাপা উচ্চতা। নিয়মটি WLKATA Studio-তে শেখানো উচ্চতার সাথে মিলিয়ে তৈরি এবং আসল রোবটে যাচাই করা হয়েছে।'],
  'Depth camera · fitted model': ['깊이 카메라 · 보정 모델', 'ডেপথ ক্যামেরা · ফিটেড মডেল'],
  'English and Korean': ['영어와 한국어', 'ইংরেজি ও কোরিয়ান'],
  'One button switches the whole app between English and Korean, and the choice is remembered. A status bar shows lights for the robot, camera, PLC and face model.': [
    '버튼 하나로 프로그램 전체를 영어와 한국어로 바꾸고, 선택한 언어를 기억합니다. 상태 표시줄에는 로봇, 카메라, PLC, 얼굴 모델의 상태 표시등이 있습니다.',
    'একটি বোতামে পুরো অ্যাপ ইংরেজি ও কোরিয়ানের মধ্যে বদলায়, এবং পছন্দটি মনে রাখে। স্ট্যাটাস বারে রোবট, ক্যামেরা, PLC ও ফেস মডেলের সংকেত বাতি দেখায়।'],
  'Source code on GitHub ↗': ['GitHub의 소스 코드 ↗', 'GitHub-এ সোর্স কোড ↗'],

  // ---------- problems solved ----------
  'Engineering details': ['기술 상세', 'ইঞ্জিনিয়ারিং বিবরণ'],
  'Problems I solved': ['해결한 문제들', 'যে সমস্যাগুলো সমাধান করেছি'],
  'Camera-to-robot calibration': ['카메라-로봇 캘리브레이션', 'ক্যামেরা-থেকে-রোবট ক্যালিব্রেশন'],
  "The arm visits 36 points at three heights while the camera tracks a marker on the tool. OpenCV's solvePnPRansac then works out exactly where the camera is relative to the robot, with no manual measuring.": [
    '로봇팔이 세 높이에서 36개 지점을 돌고, 그동안 카메라가 툴의 마커를 추적합니다. 그런 다음 OpenCV의 solvePnPRansac이 로봇 기준 카메라 위치를 정확히 계산하므로 수동 측정이 필요 없습니다.',
    'ক্যামেরা টুলের একটি মার্কার অনুসরণ করার সময় আর্মটি তিনটি উচ্চতায় ৩৬টি বিন্দুতে যায়। এরপর OpenCV-এর solvePnPRansac রোবটের তুলনায় ক্যামেরার সঠিক অবস্থান বের করে, কোনো হাতে মাপজোখ ছাড়াই।'],
  'Weight as feedback': ['무게를 피드백으로 활용', 'ফিডব্যাক হিসেবে ওজন'],
  'If no weight appears after a place, the block was missed, so the next pick goes 3 mm lower. To find a block by touch, the arm lowers in 1 mm steps while watching the load cell.': [
    '내려놓은 뒤 무게가 잡히지 않으면 블록을 놓친 것이므로 다음에는 3mm 더 낮게 집습니다. 블록을 촉감으로 찾을 때는 로드셀 값을 보면서 1mm씩 내려갑니다.',
    'রাখার পর ওজন না এলে বুঝতে হবে ব্লকটি ধরা যায়নি, তাই পরের বার ৩ মিমি নিচে তোলা হয়। স্পর্শে ব্লক খুঁজতে আর্মটি লোড সেল দেখতে দেখতে ১ মিমি করে নামে।'],
  'Talking to the PLC directly': ['PLC와 직접 통신', 'সরাসরি PLC-এর সাথে যোগাযোগ'],
  "I wrote my own client for LS's XGT Cnet protocol over RS-485, so Python can read the weight register in real time. A SCADA tag generator builds 182 tags with alarms for two PLCs over FEnet.": [
    'RS-485용 LS XGT Cnet 프로토콜 클라이언트를 직접 작성해 Python이 무게 레지스터를 실시간으로 읽게 했습니다. SCADA 태그 생성기는 FEnet으로 연결된 PLC 두 대의 태그 182개와 알람을 만듭니다.',
    'RS-485-এর উপর LS-এর XGT Cnet প্রোটোকলের জন্য আমি নিজের ক্লায়েন্ট লিখেছি, যাতে Python রিয়েল টাইমে ওজনের রেজিস্টার পড়তে পারে। একটি SCADA ট্যাগ জেনারেটর FEnet-এর মাধ্যমে দুটি PLC-এর জন্য অ্যালার্মসহ ১৮২টি ট্যাগ তৈরি করে।'],
  'Reliable on the shop floor': ['현장에서도 안정적', 'কারখানায় নির্ভরযোগ্য'],
  'COM ports are found automatically by USB ID, and the serial link reopens itself if the RS-485 adapter drops out.': [
    'COM 포트를 USB ID로 자동으로 찾고, RS-485 어댑터 연결이 끊기면 시리얼 통신을 스스로 다시 엽니다.',
    'USB আইডি দিয়ে COM পোর্ট স্বয়ংক্রিয়ভাবে খুঁজে নেয়, আর RS-485 অ্যাডাপ্টার বিচ্ছিন্ন হলে সিরিয়াল সংযোগ নিজে থেকে আবার চালু হয়।'],
  'Easy to demo': ['쉬운 시연', 'সহজে প্রদর্শনযোগ্য'],
  'The 3D simulators are bundled into Windows .exe files that run with no internet connection, so anyone can try the machine without the hardware.': [
    '3D 시뮬레이터를 인터넷 없이 실행되는 Windows .exe 파일로 만들어, 누구나 실제 장비 없이 설비를 체험할 수 있습니다.',
    '3D সিমুলেটরগুলো ইন্টারনেট ছাড়াই চলা Windows .exe ফাইলে প্যাকেজ করা, তাই হার্ডওয়্যার ছাড়াই যে কেউ মেশিনটি চালিয়ে দেখতে পারেন।'],

  // ---------- hardware ----------
  'Hardware list': ['하드웨어 목록', 'হার্ডওয়্যার তালিকা'],
  'Hardware used': ['사용한 하드웨어', 'ব্যবহৃত হার্ডওয়্যার'],
  'Component': ['구성 요소', 'উপাদান'],
  'Model': ['모델', 'মডেল'],
  'Role': ['역할', 'ভূমিকা'],
  'Sequencing, motion, weighing': ['시퀀스, 모션, 계량', 'সিকোয়েন্সিং, মোশন, ওজন মাপা'],
  'Robot arm': ['로봇팔', 'রোবট আর্ম'],
  'WLKATA Mirobot (6-axis)': ['WLKATA Mirobot (6축)', 'WLKATA Mirobot (৬-অক্ষ)'],
  'Picks blocks and places them on the load cell': ['블록을 집어 로드셀에 올림', 'ব্লক তুলে লোড সেলে রাখে'],
  '3D camera': ['3D 카메라', '3D ক্যামেরা'],
  'Finds blocks and their position': ['블록과 위치를 찾음', 'ব্লক ও তার অবস্থান খুঁজে বের করে'],
  'Gantry': ['갠트리', 'গ্যান্ট্রি'],
  '2-axis servo, pneumatic gripper': ['2축 서보, 공압 그리퍼', '২-অক্ষের সার্ভো, নিউমেটিক গ্রিপার'],
  'Moves blocks into the 9 sorted slots': ['블록을 9개 분류 칸으로 옮김', 'ব্লকগুলো ৯টি বাছাই স্লটে সরায়'],
  'Weighing': ['계량', 'ওজন মাপা'],
  'Load cell + PLC input module': ['로드셀 + PLC 입력 모듈', 'লোড সেল + PLC ইনপুট মডিউল'],
  'Weight with zero, span and 2-point calibration': ['영점·스팬·2점 보정으로 무게 측정', 'জিরো, স্প্যান ও ২-পয়েন্ট ক্যালিব্রেশনসহ ওজন'],
  'Links': ['통신', 'সংযোগ'],
  'Robot · PLC to PC · PLC to HMI and SCADA': ['로봇 · PLC↔PC · PLC↔HMI·SCADA', 'রোবট · PLC থেকে PC · PLC থেকে HMI ও SCADA'],

  // ---------- conveyor ----------
  'Project': ['프로젝트', 'প্রজেক্ট'],
  'Conveyor Sorter for Three Part Lengths': ['컨베이어 길이별 3종 분류기', 'তিন দৈর্ঘ্যের যন্ত্রাংশের কনভেয়র সর্টার'],
  'Aug 25 – Oct 2, 2026': ['2026년 8월 25일 – 10월 2일', '২৫ আগস্ট – ২ অক্টোবর, ২০২৬'],
  'Parts': ['대상', 'যন্ত্রাংশ'],
  '35 / 55 / 85 mm blocks': ['35 / 55 / 85mm 블록', '৩৫ / ৫৫ / ৮৫ মিমি ব্লক'],
  'Two conveyors carry 3D-printed blocks past a row of three sensors that measure each block\'s length. Pneumatic cylinders then push each block into the right bin for small, medium or large. The line runs from a touchscreen HMI. Optionally, a camera and robot arm can load the blocks onto the belt.': [
    '두 대의 컨베이어가 3D 프린팅 블록을 세 개의 센서 앞으로 운반하고, 센서가 블록의 길이를 잽니다. 그다음 공압 실린더가 블록을 소형·중형·대형 상자로 밀어 넣습니다. 라인은 터치스크린 HMI로 운전합니다. 필요하면 카메라와 로봇팔이 블록을 벨트에 올릴 수도 있습니다.',
    'দুটি কনভেয়র 3D-প্রিন্টেড ব্লকগুলোকে তিনটি সেন্সরের সারির পাশ দিয়ে নিয়ে যায়, যা প্রতিটি ব্লকের দৈর্ঘ্য মাপে। তারপর নিউমেটিক সিলিন্ডার প্রতিটি ব্লককে ছোট, মাঝারি বা বড় বাক্সে ঠেলে দেয়। লাইনটি একটি টাচস্ক্রিন HMI থেকে চালানো হয়। চাইলে একটি ক্যামেরা ও রোবট আর্ম বেল্টে ব্লক তুলে দিতে পারে।'],
  'Line layout: blocks enter conveyor 1, pass three length sensors, transfer to conveyor 2, and are pushed by pneumatic cylinders into small, medium and large bins.': [
    '라인 배치: 블록이 컨베이어 1로 들어와 길이 센서 세 개를 지나고, 컨베이어 2로 넘어간 뒤 공압 실린더에 밀려 소형·중형·대형 상자로 들어갑니다.',
    'লাইনের বিন্যাস: ব্লক কনভেয়র ১-এ ঢোকে, তিনটি দৈর্ঘ্য সেন্সর পার হয়, কনভেয়র ২-এ যায়, এবং নিউমেটিক সিলিন্ডার সেগুলোকে ছোট, মাঝারি ও বড় বাক্সে ঠেলে দেয়।'],
  'conveyor 1': ['컨베이어 1', 'কনভেয়র ১'],
  'conveyor 2': ['컨베이어 2', 'কনভেয়র ২'],
  'length sensors ×3': ['길이 센서 ×3', 'দৈর্ঘ্য সেন্সর ×৩'],
  'step transfer': ['단차 승계', 'স্টেপ ট্রান্সফার'],
  'pneumatic pushers': ['공압 푸셔', 'নিউমেটিক পুশার'],
  '3D simulator of the conveyor length sorter': ['컨베이어 길이 분류기 3D 시뮬레이터', 'কনভেয়র দৈর্ঘ্য সর্টারের 3D সিমুলেটর'],
  'Load the 3D conveyor simulator': ['3D 컨베이어 시뮬레이터 불러오기', '3D কনভেয়র সিমুলেটর লোড করুন'],
  "Built from the line's STEP assembly. It runs the PLC logic with the team's real variable names: length measuring, FIFO tracking, the RUN / DRAIN / FAULT / RESET states and the alarm words. The fault-injection panel lets you break a sensor or jam a cylinder to watch the error system respond.": [
    '라인의 STEP 어셈블리로 만들었습니다. 팀의 실제 변수 이름으로 PLC 로직을 실행합니다: 길이 측정, FIFO 추적, RUN / DRAIN / FAULT / RESET 상태, 알람 워드. 고장 주입 패널에서 센서를 고장 내거나 실린더를 막아 에러 시스템이 어떻게 반응하는지 볼 수 있습니다.',
    'লাইনের STEP অ্যাসেম্বলি থেকে তৈরি। এটি দলের আসল ভেরিয়েবল নাম দিয়ে PLC লজিক চালায়: দৈর্ঘ্য মাপা, FIFO ট্র্যাকিং, RUN / DRAIN / FAULT / RESET অবস্থা এবং অ্যালার্ম ওয়ার্ড। ফল্ট-ইনজেকশন প্যানেলে একটি সেন্সর নষ্ট করে বা সিলিন্ডার আটকে দিয়ে এরর সিস্টেম কীভাবে সাড়া দেয় দেখতে পারেন।'],
  'Tracking parts without extra hardware': ['추가 장비 없는 부품 추적', 'বাড়তি হার্ডওয়্যার ছাড়া যন্ত্রাংশ ট্র্যাকিং'],
  'When a block is measured, its expected arrival time at the bin is queued (FIFO), based on a 32-bit running time count. Several blocks can be on the belt at once, and no tracking hardware was bought. A block is pushed only when the arrival sensor and the queue agree.': [
    '블록을 측정하면 32비트 누적 가동 시간을 기준으로 상자 도착 예정 시간을 대기열(FIFO)에 넣습니다. 여러 블록이 동시에 벨트 위에 있을 수 있고, 추적용 장비를 따로 사지 않았습니다. 도착 센서와 대기열이 일치할 때만 블록을 밀어냅니다.',
    'একটি ব্লক মাপা হলে, ৩২-বিটের চলমান সময় গণনার ভিত্তিতে বাক্সে তার পৌঁছানোর প্রত্যাশিত সময় সারিতে (FIFO) রাখা হয়। একসাথে কয়েকটি ব্লক বেল্টে থাকতে পারে, এবং কোনো ট্র্যাকিং হার্ডওয়্যার কিনতে হয়নি। আগমন সেন্সর ও সারি মিললেই কেবল ব্লক ঠেলে দেওয়া হয়।'],
  'FIFO queue · 32-bit timer · zone handoff': ['FIFO 대기열 · 32비트 타이머 · 구역 인계', 'FIFO সারি · ৩২-বিট টাইমার · জোন হস্তান্তর'],
  'Fixes from the test run': ['시운전에서 고친 문제', 'পরীক্ষামূলক চালনার সংশোধন'],
  'The sensor reading changed while a block was leaving the sensors, so it went to the wrong bin. The fix holds the size result until the block has fully passed. The arrival sensor flickered, so it now has an on-delay filter.': [
    '블록이 센서를 빠져나가는 동안 센서 값이 바뀌어 잘못된 상자로 간 문제가 있었습니다. 블록이 완전히 지나갈 때까지 판정 결과를 유지하도록 고쳤습니다. 도착 센서 신호가 떨려서 온딜레이 필터를 추가했습니다.',
    'ব্লক সেন্সর ছেড়ে যাওয়ার সময় সেন্সরের রিডিং বদলে যেত, ফলে সেটি ভুল বাক্সে যেত। সমাধান হিসেবে ব্লক পুরোপুরি পার না হওয়া পর্যন্ত আকারের ফল ধরে রাখা হয়। আগমন সেন্সর কাঁপছিল, তাই এখন এতে অন-ডিলে ফিল্টার আছে।'],
  'Latch · on-delay filter · edge detection': ['래치 · 온딜레이 필터 · 엣지 검출', 'ল্যাচ · অন-ডিলে ফিল্টার · এজ ডিটেকশন'],
  'Safe stop and restart': ['안전한 정지와 재기동', 'নিরাপদে থামা ও পুনরায় চালু'],
  'A normal stop runs the belt until it is empty. An emergency stop cuts all outputs at once. To restart, the line steps from Reset (clear data, return cylinders) to Safe to Idle, so nothing moves suddenly.': [
    '일반 정지는 벨트가 빌 때까지 운전한 뒤 멈춥니다. 비상정지는 모든 출력을 즉시 차단합니다. 재기동은 리셋(데이터 초기화, 실린더 복귀) → 안전 → 대기 순서로 진행해 갑자기 움직이는 일이 없습니다.',
    'সাধারণ স্টপে বেল্ট খালি না হওয়া পর্যন্ত চলে। জরুরি স্টপ একসাথে সব আউটপুট বন্ধ করে দেয়। পুনরায় চালু করতে লাইনটি রিসেট (ডেটা মোছা, সিলিন্ডার ফেরানো) থেকে সেফ হয়ে আইডলে যায়, তাই হঠাৎ কিছু নড়ে না।'],
  'Drain mode · E-stop · interlocks': ['드레인 모드 · 비상정지 · 인터록', 'ড্রেন মোড · জরুরি স্টপ · ইন্টারলক'],
  'Error system': ['에러 시스템', 'এরর সিস্টেম'],
  'Alarms are bit-mapped by zone and split into guide messages, light alarms (the line waits) and heavy alarms (the line stops). A broken upstream sensor is found from an empty handoff buffer, not from an extra sensor.': [
    '알람은 구역별 비트맵으로 관리하며 가이드 메시지, 경알람(라인 대기), 중알람(라인 정지)으로 나뉩니다. 앞단 센서 고장은 센서를 추가하지 않고, 비어 있는 인계 버퍼로 찾아냅니다.',
    'অ্যালার্মগুলো জোন অনুযায়ী বিট-ম্যাপ করা এবং গাইড বার্তা, হালকা অ্যালার্ম (লাইন অপেক্ষা করে) ও ভারী অ্যালার্মে (লাইন থামে) ভাগ করা। আগের ধাপের নষ্ট সেন্সর বাড়তি সেন্সর দিয়ে নয়, খালি হস্তান্তর বাফার দেখে শনাক্ত হয়।'],
  'Bit-mapped alarms · HMI guidance': ['비트맵 알람 · HMI 안내', 'বিট-ম্যাপড অ্যালার্ম · HMI নির্দেশনা'],
  'Delivered with a wiring and pneumatic circuit diagram, flowchart, parts list, I/O list, error list, parameter list and a user and maintenance manual.': [
    '전기·공압 회로도, 플로차트, 부품표, I/O 목록, 에러 목록, 파라미터 목록, 사용자·유지보수 매뉴얼을 함께 제출했습니다.',
    'ওয়্যারিং ও নিউমেটিক সার্কিট ডায়াগ্রাম, ফ্লোচার্ট, যন্ত্রাংশের তালিকা, I/O তালিকা, এরর তালিকা, প্যারামিটার তালিকা এবং ব্যবহারকারী ও রক্ষণাবেক্ষণ ম্যানুয়ালসহ জমা দেওয়া হয়েছে।'],
  'PLC, HMI, Python and drawings on GitHub ↗': ['GitHub의 PLC · HMI · Python · 도면 ↗', 'GitHub-এ PLC, HMI, Python ও ড্রয়িং ↗'],

  // ---------- elevator ----------
  '6-Floor Elevator with AC Motor and Pneumatics': ['AC 모터와 공압을 활용한 6층 승강기', 'AC মোটর ও নিউমেটিক্সসহ ৬ তলার লিফট'],
  'Sep – Oct 2026': ['2026년 9월 – 10월', 'সেপ্টেম্বর – অক্টোবর ২০২৬'],
  'Result': ['결과', 'ফলাফল'],
  'passed acceptance test': ['검사 합격', 'গ্রহণযোগ্যতা পরীক্ষায় উত্তীর্ণ'],
  'HMI floor buttons: floors 5 and 2 are red because the car will stop there; the other floors are blue. The car is at floor 3, moving up.': [
    'HMI 층 버튼: 승강기가 멈출 5층과 2층은 빨간색, 나머지 층은 파란색입니다. 승강기는 3층에서 올라가는 중입니다.',
    'HMI তলার বোতাম: ৫ ও ২ তলা লাল, কারণ লিফট সেখানে থামবে; বাকি তলাগুলো নীল। লিফটটি ৩ তলায়, উপরে যাচ্ছে।'],
  'stop': ['정지', 'থামবে'],
  "HMI floor buttons: red means the car will stop there, blue means it won't.": [
    'HMI 층 버튼: 빨간색은 승강기가 멈추는 층, 파란색은 멈추지 않는 층입니다.',
    'HMI তলার বোতাম: লাল মানে লিফট সেখানে থামবে, নীল মানে থামবে না।'],
  'A working 6-floor elevator model. An AC motor with a speed controller moves the car, a pneumatic cylinder acts as the door, and a sensor on every floor reads a flag on the car. Each floor has hall call buttons (Up only at floor 1, Down only at floor 6). Inside the car, the floor buttons, the direction arrows and the door open/close buttons are on a touchscreen HMI.': [
    '실제로 동작하는 6층 승강기 모형입니다. 속도 조절기가 달린 AC 모터가 승강기를 움직이고, 공압 실린더가 문 역할을 하며, 각 층의 센서가 승강기의 센서 플래그를 감지합니다. 각 층에는 호출 버튼이 있습니다(1층은 상승만, 6층은 하강만). 승강기 안의 층 버튼, 방향 표시, 문 열림/닫힘 버튼은 터치스크린 HMI에 있습니다.',
    'একটি সচল ৬ তলার লিফট মডেল। স্পিড কন্ট্রোলারসহ একটি AC মোটর লিফট চালায়, একটি নিউমেটিক সিলিন্ডার দরজার কাজ করে, এবং প্রতিটি তলার সেন্সর লিফটের একটি ফ্ল্যাগ পড়ে। প্রতিটি তলায় কল বোতাম আছে (১ তলায় শুধু উপরে, ৬ তলায় শুধু নিচে)। লিফটের ভেতরের তলার বোতাম, দিক নির্দেশক তীর ও দরজা খোলা/বন্ধের বোতাম একটি টাচস্ক্রিন HMI-তে আছে।'],
  'Control sequence': ['제어 순서', 'নিয়ন্ত্রণের ধাপ'],
  'Read calls': ['호출 입력', 'কল পড়া'],
  'Find current floor': ['현재 층 확인', 'বর্তমান তলা নির্ণয়'],
  'Pick target floor': ['목표 층 결정', 'লক্ষ্য তলা বাছাই'],
  'Up or down': ['상승 / 하강 판단', 'উপরে না নিচে'],
  'Run motor': ['모터 운전', 'মোটর চালানো'],
  'Stop, open door': ['정지, 문 열림', 'থামা, দরজা খোলা'],
  'PLC program': ['PLC 프로그램', 'PLC প্রোগ্রাম'],
  'Split into six programs, one per job: switch input, floor sensing, direction, floor request, arrival and motor drive. Sensor states become position values in D00000, and the target goes in D00001. Comparing the two decides whether the car goes up or down. Timers handle the door after the car arrives.': [
    '기능별로 6개 프로그램으로 나눴습니다: 스위치 입력, 층 감지, 방향 판단, 층 입력, 도착, 모터 구동. 센서 상태를 D00000의 위치 값으로 바꾸고, 목표 층은 D00001에 저장합니다. 두 값을 비교해 상승·하강을 결정합니다. 도착 후 문 동작은 타이머로 처리합니다.',
    'প্রতিটি কাজের জন্য একটি করে ছয়টি প্রোগ্রামে ভাগ করা: সুইচ ইনপুট, তলা শনাক্তকরণ, দিক, তলার অনুরোধ, পৌঁছানো ও মোটর চালনা। সেন্সরের অবস্থা D00000-এ অবস্থানের মান হয়, আর লক্ষ্য তলা D00001-এ যায়। দুটির তুলনা করে লিফট উপরে না নিচে যাবে ঠিক হয়। লিফট পৌঁছানোর পর টাইমার দরজা সামলায়।'],
  'XG5000 ladder · counters · timers': ['XG5000 래더 · 카운터 · 타이머', 'XG5000 ল্যাডার · কাউন্টার · টাইমার'],
  'Safe elevator behaviour': ['안전한 승강기 동작', 'নিরাপদ লিফট আচরণ'],
  'The car stops only at floors called in its direction of travel and ignores calls for floors it has already passed. The door stays shut while the car is moving. An emergency stop halts everything, and the car runs again after the stop is released.': [
    '승강기는 진행 방향으로 호출된 층에서만 멈추고, 이미 지나친 층의 호출에는 반응하지 않습니다. 이동 중에는 문이 열리지 않습니다. 비상정지를 누르면 모든 동작이 멈추고, 해제하면 다시 운전합니다.',
    'লিফট শুধু তার চলার দিকে ডাকা তলাগুলোতেই থামে এবং আগেই পার হওয়া তলার কল উপেক্ষা করে। চলার সময় দরজা বন্ধ থাকে। জরুরি স্টপ সব থামিয়ে দেয়, আর স্টপ ছাড়ার পর লিফট আবার চলে।'],
  'Call priority · door interlock · E-stop': ['호출 우선순위 · 문 인터록 · 비상정지', 'কলের অগ্রাধিকার · দরজা ইন্টারলক · জরুরি স্টপ'],
  'HMI and documentation': ['HMI와 문서', 'HMI ও ডকুমেন্টেশন'],
  'The operator screen was built in TOP Design Studio, with a car status view, direction arrows, floor buttons and door controls. The team also wrote a user manual, a control flowchart, a parts list and a test report.': [
    '운영 화면은 TOP Design Studio로 만들었으며 승강기 상태, 방향 표시, 층 버튼, 문 조작 버튼이 있습니다. 팀은 사용자 매뉴얼, 제어 플로차트, 부품표, 시험 성적서도 작성했습니다.',
    'অপারেটর স্ক্রিনটি TOP Design Studio-তে তৈরি, যাতে লিফটের অবস্থা, দিক নির্দেশক তীর, তলার বোতাম ও দরজার নিয়ন্ত্রণ আছে। দলটি একটি ব্যবহারকারী ম্যানুয়াল, নিয়ন্ত্রণ ফ্লোচার্ট, যন্ত্রাংশের তালিকা ও পরীক্ষার প্রতিবেদনও লিখেছে।'],
  'TOP Design Studio · user manual · test report': ['TOP Design Studio · 사용자 매뉴얼 · 시험 성적서', 'TOP Design Studio · ব্যবহারকারী ম্যানুয়াল · পরীক্ষার প্রতিবেদন'],
  'Passed all 9 requirements and 9 of the 10 functional tests.': ['요구사항 9개를 모두 충족하고, 기능 시험 10개 중 9개를 통과했습니다.', '৯টি প্রয়োজনীয়তার সবগুলো এবং ১০টি কার্যকরী পরীক্ষার ৯টিতে উত্তীর্ণ।'],
  "The one marginal result was speed control: the motor speed setting is safe up to level 3 (limit 3.5). From level 4, the car's inertia carries it past the floor, so that range was written into the test report.": [
    '유일하게 조건부였던 항목은 속도 조절입니다. 모터 속도는 3단계까지 안전하고(한계 3.5), 4단계부터는 관성 때문에 층을 지나쳐 멈추므로 이 범위를 시험 성적서에 기록했습니다.',
    'একমাত্র সীমান্তবর্তী ফল ছিল গতি নিয়ন্ত্রণ: মোটরের গতি লেভেল ৩ পর্যন্ত নিরাপদ (সীমা ৩.৫)। লেভেল ৪ থেকে লিফটের জড়তা তাকে তলা পার করে নিয়ে যায়, তাই এই সীমাটি পরীক্ষার প্রতিবেদনে লেখা হয়েছে।'],
  'PLC, HMI and docs on GitHub ↗': ['GitHub의 PLC · HMI · 문서 ↗', 'GitHub-এ PLC, HMI ও ডকুমেন্ট ↗'],
  '3D simulator of the 6-floor elevator': ['6층 승강기 3D 시뮬레이터', '৬ তলার লিফটের 3D সিমুলেটর'],
  'Load the 3D elevator simulator': ['3D 승강기 시뮬레이터 불러오기', '3D লিফট সিমুলেটর লোড করুন'],
  "Built from the elevator's STEP assembly. Press hall buttons or the car's HMI floor buttons (also clickable in 3D) and watch the car serve calls in travel order. Try speed setting 4 to see the overshoot found in test 04, block the doorway, or hit the E-stop.": [
    '승강기의 STEP 어셈블리로 만들었습니다. 층 호출 버튼이나 승강기 HMI의 층 버튼(3D에서도 클릭 가능)을 누르면 승강기가 진행 순서대로 호출을 처리합니다. 속도를 4로 올려 시험 04에서 발견한 정지 위치 초과를 확인하거나, 문 앞을 막거나, 비상정지를 눌러 보세요.',
    'লিফটের STEP অ্যাসেম্বলি থেকে তৈরি। তলার কল বোতাম বা লিফটের HMI-এর তলার বোতাম চাপুন (3D-তেও ক্লিক করা যায়) এবং দেখুন লিফট চলার ক্রম অনুযায়ী কলগুলো সামলায়। পরীক্ষা ০৪-এ পাওয়া ওভারশুট দেখতে গতি ৪ দিন, দরজার পথ আটকান, অথবা জরুরি স্টপ চাপুন।'],

  // ---------- solar charger selector ----------
  'Solar charger selector ↓': ['태양광 충전 선택기 ↓', 'সোলার চার্জার সিলেক্টর ↓'],
  'Project · electronics': ['프로젝트 · 전자회로', 'প্রকল্প · ইলেকট্রনিক্স'],
  'Solar Charger Selector for Three Battery Banks': ['배터리 3종을 위한 태양광 충전 선택기', 'তিনটি ব্যাটারি ব্যাংকের জন্য সোলার চার্জার সিলেক্টর'],
  'Switching': ['스위칭', 'সুইচিং'],
  'Banks': ['배터리', 'ব্যাংক'],
  '3 relays on PV+, IRLZ44N': ['PV+ 릴레이 3개, IRLZ44N', 'PV+-এ ৩টি রিলে, IRLZ44N'],
  'The soldered Arduino proto shield with three IRLZ44N MOSFETs, the five LEDs and the push buttons, next to the 16x2 display.':
    ['납땜한 Arduino 프로토 실드: IRLZ44N MOSFET 3개, LED 5개, 푸시 버튼이 있고 옆에 16x2 디스플레이가 있습니다.',
     'সোল্ডার করা Arduino প্রোটো শিল্ড: তিনটি IRLZ44N MOSFET, পাঁচটি LED ও পুশ বোতাম, পাশে 16x2 ডিসপ্লে।'],
  'The 16x2 display held upright in front of the board, the way it sits in the box.':
    ['상자에 들어가는 모습처럼 보드 앞에 세워 든 16x2 디스플레이.', 'বাক্সে যেভাবে বসে, সেভাবে বোর্ডের সামনে খাড়া করে ধরা 16x2 ডিসপ্লে।'],
  'The finished board from the side, with the display module behind it.':
    ['옆에서 본 완성된 보드와 그 뒤의 디스플레이 모듈.', 'পাশ থেকে দেখা সম্পূর্ণ বোর্ড, পেছনে ডিসপ্লে মডিউল।'],
  'The board as built on an Arduino Uno proto shield. The 16x2 display fits the front window of the 3D-printed box.':
    ['Arduino Uno 프로토 실드에 제작한 실제 보드. 16x2 디스플레이는 3D 프린팅 케이스의 앞면 창에 맞게 들어갑니다.',
     'Arduino Uno প্রোটো শিল্ডে তৈরি আসল বোর্ড। 16x2 ডিসপ্লেটি 3D-প্রিন্টেড বাক্সের সামনের জানালায় বসে।'],
  "One solar array has to charge three battery banks at different voltages. I designed and built a controller that connects the panel to one bank's charger at a time, charges it until it is full, then moves on. I designed the circuit, soldered it on an Arduino proto shield, wrote the firmware and modelled a 3D-printed box for it.":
    ['하나의 태양광 어레이로 전압이 다른 배터리 3종을 충전해야 했습니다. 패널을 한 번에 한 배터리의 충전기에만 연결해 만충까지 충전한 뒤 다음 배터리로 넘어가는 컨트롤러를 설계하고 제작했습니다. 회로를 설계하고, Arduino 프로토 실드에 납땜하고, 펌웨어를 작성하고, 3D 프린팅 케이스까지 모델링했습니다.',
     'একটি সোলার অ্যারে দিয়ে ভিন্ন ভোল্টেজের তিনটি ব্যাটারি ব্যাংক চার্জ করতে হতো। আমি একটি কন্ট্রোলার ডিজাইন ও তৈরি করেছি, যা প্যানেলকে একবারে একটি ব্যাংকের চার্জারের সাথে যুক্ত করে, সেটি পূর্ণ হওয়া পর্যন্ত চার্জ করে, তারপর পরেরটিতে যায়। সার্কিট ডিজাইন করেছি, Arduino প্রোটো শিল্ডে সোল্ডার করেছি, ফার্মওয়্যার লিখেছি এবং এর জন্য একটি 3D-প্রিন্টেড বাক্স মডেল করেছি।'],
  "Final schematic: an Arduino Uno drives three IRLZ44N MOSFETs, each switching one relay that connects the solar array's PV+ to the 12 V, 48 V or 72 V controller; a divider feeds the panel voltage to A5; a 16x2 LCD, three buttons and five LEDs.":
    ['최종 회로도: Arduino Uno가 IRLZ44N MOSFET 3개를 구동하고, 각 MOSFET이 릴레이 하나를 스위칭해 태양광 어레이의 PV+를 12 V, 48 V, 72 V 컨트롤러에 연결합니다. 분압 저항으로 패널 전압을 A5에 입력하며, 16x2 LCD, 버튼 3개, LED 5개가 있습니다.',
     'চূড়ান্ত স্কিম্যাটিক: একটি Arduino Uno তিনটি IRLZ44N MOSFET চালায়, প্রতিটি একটি রিলে সুইচ করে সোলার অ্যারের PV+ কে 12 V, 48 V বা 72 V কন্ট্রোলারের সাথে যুক্ত করে; একটি ডিভাইডার প্যানেলের ভোল্টেজ A5-এ দেয়; একটি 16x2 LCD, তিনটি বোতাম ও পাঁচটি LED।'],
  'Final schematic as built. The first-version sheets, the shield layout and the wiring guide are in the project folder.':
    ['실제 제작 기준의 최종 회로도. 첫 번째 버전 도면, 실드 배치도, 배선 가이드는 프로젝트 폴더에 있습니다.', 'যেভাবে তৈরি হয়েছে সেই চূড়ান্ত স্কিম্যাটিক। প্রথম সংস্করণের শিট, শিল্ড লেআউট ও ওয়্যারিং গাইড প্রকল্প ফোল্ডারে আছে।'],
  'Break-before-make': ['Break-before-make (선개방 후투입)', 'ব্রেক-বিফোর-মেক'],
  'Only one relay may ever be closed. Every change opens all of them and waits 10 seconds for the relays to drop out before closing the next one, so two controllers can never be tied together.':
    ['릴레이는 항상 하나만 닫힐 수 있습니다. 전환할 때마다 모든 릴레이를 열고 10초 동안 완전히 떨어지기를 기다린 뒤 다음 릴레이를 닫으므로, 두 컨트롤러가 서로 연결될 수 없습니다.',
     'যেকোনো সময় শুধু একটি রিলে বন্ধ থাকতে পারে। প্রতিটি পরিবর্তনে সবগুলো খোলা হয় এবং পরেরটি বন্ধ করার আগে রিলেগুলো পুরো ছেড়ে দেওয়ার জন্য ১০ সেকেন্ড অপেক্ষা করা হয়, তাই দুটি কন্ট্রোলার কখনো একসাথে যুক্ত হতে পারে না।'],
  'Three modes': ['세 가지 모드', 'তিনটি মোড'],
  'AUTO charges each battery until it is full, then moves on. TIMER gives the 12 V bank three hours first, then fills the 48 V and 72 V banks. NEXT swaps by hand, and holding it for 5 seconds gives full manual control.':
    ['AUTO는 각 배터리를 만충까지 충전한 뒤 다음으로 넘어갑니다. TIMER는 12 V 배터리를 먼저 3시간 충전한 다음 48 V와 72 V를 채웁니다. NEXT로 수동 전환하고, 5초간 누르면 완전 수동 모드가 됩니다.',
     'AUTO প্রতিটি ব্যাটারি পূর্ণ হওয়া পর্যন্ত চার্জ করে, তারপর পরেরটিতে যায়। TIMER প্রথমে 12 V ব্যাংককে তিন ঘণ্টা দেয়, তারপর 48 V ও 72 V ব্যাংক পূর্ণ করে। NEXT দিয়ে হাতে বদলানো যায়, আর ৫ সেকেন্ড চেপে ধরলে পুরো ম্যানুয়াল নিয়ন্ত্রণ পাওয়া যায়।'],
  'Knowing when a battery is full': ['만충 판단', 'ব্যাটারি কখন পূর্ণ তা বোঝা'],
  "There are no battery sense wires. In every 10-second pause the Arduino reads the panel's open-circuit voltage on A5. A charging controller pulls the panel down to about 80 % of it; when its battery is full, the controller stops taking current and the panel climbs back above 95 %. Fifteen minutes there counts as full.":
    ['배터리 측정선이 없습니다. 10초 정지 시간마다 Arduino가 A5로 패널의 개방 전압을 읽습니다. 충전 중인 컨트롤러는 패널 전압을 그 약 80 %까지 끌어내리고, 배터리가 가득 차면 전류를 더 끌어가지 않아 패널 전압이 95 % 이상으로 다시 올라갑니다. 그 상태가 15분 이어지면 만충으로 판단합니다.',
     'কোনো ব্যাটারি সেন্স তার নেই। প্রতিটি ১০ সেকেন্ডের বিরতিতে Arduino A5 দিয়ে প্যানেলের ওপেন-সার্কিট ভোল্টেজ পড়ে। চার্জ করা কন্ট্রোলার প্যানেলকে তার প্রায় ৮০ %-এ নামিয়ে আনে; ব্যাটারি পূর্ণ হলে কন্ট্রোলার কারেন্ট নেওয়া বন্ধ করে, আর প্যানেল আবার ৯৫ %-এর উপরে ওঠে। সেখানে ১৫ মিনিট থাকলে পূর্ণ ধরা হয়।'],
  'Day and night': ['낮과 밤', 'দিন ও রাত'],
  'When the panel stays dark for 10 minutes, all relays open. When the sun comes back, the TIMER sequence starts again.':
    ['패널이 10분 동안 어두우면 모든 릴레이를 엽니다. 해가 다시 뜨면 TIMER 순서가 처음부터 다시 시작됩니다.',
     'প্যানেল ১০ মিনিট অন্ধকার থাকলে সব রিলে খুলে যায়। সূর্য ফিরে এলে TIMER ধাপগুলো আবার শুরু হয়।'],
  'Three relays instead of six': ['릴레이 6개 대신 3개', 'ছয়টির বদলে তিনটি রিলে'],
  'The controllers are common-negative, so their PV− terminals are joined and only PV+ is switched. That halves the relays and the coil current.':
    ['컨트롤러가 공통 음극(common negative)이라 PV− 단자를 서로 연결하고 PV+만 스위칭합니다. 릴레이 수와 코일 전류가 절반으로 줄었습니다.',
     'কন্ট্রোলারগুলো কমন-নেগেটিভ, তাই তাদের PV− টার্মিনাল যুক্ত করে শুধু PV+ সুইচ করা হয়। এতে রিলের সংখ্যা ও কয়েলের কারেন্ট অর্ধেক হয়ে যায়।'],
  'Working with the real board': ['실제 보드에 맞춘 해결', 'আসল বোর্ডের সাথে কাজ'],
  "When a shield track to the display's clock pin turned out to be broken, I moved the wire to D7 and wrote a small software I2C driver for the display, so no rework of the soldered board was needed.":
    ['디스플레이 클럭 핀으로 가는 실드 배선이 끊어져 있는 것을 발견하고, 선을 D7로 옮긴 뒤 디스플레이용 소프트웨어 I2C 드라이버를 직접 작성했습니다. 덕분에 납땜한 보드를 다시 작업할 필요가 없었습니다.',
     'ডিসপ্লের ক্লক পিনে যাওয়া শিল্ডের ট্র্যাক ভাঙা পাওয়া গেলে, আমি তারটি D7-এ সরিয়ে ডিসপ্লের জন্য একটি ছোট সফটওয়্যার I2C ড্রাইভার লিখেছি, তাই সোল্ডার করা বোর্ড আবার কাজ করতে হয়নি।'],
  'Simulator of the solar charger selector': ['태양광 충전 선택기 시뮬레이터', 'সোলার চার্জার সিলেক্টরের সিমুলেটর'],
  'Load the solar selector simulator': ['태양광 선택기 시뮬레이터 불러오기', 'সোলার সিলেক্টর সিমুলেটর লোড করুন'],
  'Runs the same logic as the final firmware. Press the buttons, hold NEXT for 5 seconds, speed up time to watch a whole day, or slide the sun down to see night mode.':
    ['최종 펌웨어와 같은 로직으로 동작합니다. 버튼을 누르거나, NEXT를 5초간 누르거나, 시간을 빠르게 해 하루 전체를 보거나, 햇빛을 낮춰 야간 모드를 확인해 보세요.',
     'চূড়ান্ত ফার্মওয়্যারের একই লজিকে চলে। বোতাম চাপুন, NEXT ৫ সেকেন্ড ধরে রাখুন, পুরো একটি দিন দেখতে সময় দ্রুত করুন, অথবা রাতের মোড দেখতে সূর্য কমিয়ে দিন।'],
  'First version with faults ↗': ['고장 시뮬레이션이 있는 첫 번째 버전 ↗', 'ত্রুটিসহ প্রথম সংস্করণ ↗'],
  'Code and drawings ↗': ['코드 및 도면 ↗', 'কোড ও ড্রয়িং ↗'],
  'Open full screen ↗': ['전체 화면으로 열기 ↗', 'পূর্ণ স্ক্রিনে খুলুন ↗'],

  // ---------- ESP32 smart home ----------
  'ESP32 smart home + simulator ↓': ['ESP32 스마트 홈 + 시뮬레이터 ↓', 'ESP32 স্মার্ট হোম + সিমুলেটর ↓'],
  'Project · IoT': ['프로젝트 · IoT', 'প্রকল্প · IoT'],
  'ESP32 Smart Home Controller with a Phone App': ['휴대폰 앱으로 제어하는 ESP32 스마트 홈 컨트롤러', 'ফোন অ্যাপসহ ESP32 স্মার্ট হোম কন্ট্রোলার'],
  'Dec 2026': ['2026년 12월', 'ডিসেম্বর ২০২৬'],
  'App': ['앱', 'অ্যাপ'],
  'web app, no install': ['웹 앱, 설치 불필요', 'ওয়েব অ্যাপ, ইনস্টল লাগে না'],
  'A phone controls lights, a fan, a TV and a water pump through an ESP32 and a driver board, over Bluetooth or Wi-Fi. Every output can be renamed, given an icon or moved to another pin from the app, and the ESP32 keeps the setup in its flash, so every phone sees the same buttons. Sensors can switch outputs by themselves, and outputs can run on timers and weekly schedules. I wrote the firmware, the phone app, a one-click firmware installer and a 3D-printed box.':
    ['휴대폰으로 ESP32와 드라이버 보드를 통해 조명, 선풍기, TV, 물 펌프를 Bluetooth 또는 Wi-Fi로 제어합니다. 모든 출력은 앱에서 이름, 아이콘, 핀을 바꿀 수 있고, ESP32가 설정을 플래시에 저장하므로 어느 휴대폰에서나 같은 버튼이 보입니다. 센서가 스스로 출력을 켜고 끌 수 있으며, 출력은 타이머와 주간 스케줄로도 동작합니다. 펌웨어, 휴대폰 앱, 원클릭 펌웨어 설치 페이지, 3D 프린팅 케이스를 직접 만들었습니다.',
     'একটি ফোন ESP32 ও একটি ড্রাইভার বোর্ডের মাধ্যমে Bluetooth বা Wi-Fi দিয়ে লাইট, ফ্যান, টিভি ও পানির পাম্প নিয়ন্ত্রণ করে। অ্যাপ থেকে প্রতিটি আউটপুটের নাম, আইকন বা পিন বদলানো যায়, আর ESP32 সেটআপটি তার ফ্ল্যাশে রাখে, তাই প্রতিটি ফোনে একই বোতাম দেখা যায়। সেন্সর নিজে থেকেই আউটপুট চালু-বন্ধ করতে পারে, আর আউটপুট টাইমার ও সাপ্তাহিক শিডিউলেও চলে। ফার্মওয়্যার, ফোন অ্যাপ, এক-ক্লিকের ফার্মওয়্যার ইনস্টলার ও একটি 3D-প্রিন্টেড বাক্স আমি নিজে তৈরি করেছি।'],
  'System overview: the phone app talks to the ESP32 firmware over Bluetooth LE or Wi-Fi, and a laptop over USB serial. The firmware drives the output driver board and the board LED, reads up to 8 sensors, and keeps its settings in flash.':
    ['시스템 구성: 휴대폰 앱은 Bluetooth LE 또는 Wi-Fi로, 노트북은 USB 시리얼로 ESP32 펌웨어와 통신합니다. 펌웨어는 출력 드라이버 보드와 보드 LED를 구동하고, 센서를 최대 8개 읽으며, 설정을 플래시에 저장합니다.',
     'সিস্টেমের রূপরেখা: ফোন অ্যাপ Bluetooth LE বা Wi-Fi দিয়ে, আর ল্যাপটপ USB সিরিয়াল দিয়ে ESP32 ফার্মওয়্যারের সাথে কথা বলে। ফার্মওয়্যার আউটপুট ড্রাইভার বোর্ড ও বোর্ডের LED চালায়, সর্বোচ্চ ৮টি সেন্সর পড়ে এবং সেটিং ফ্ল্যাশে রাখে।'],
  'Phone app': ['휴대폰 앱', 'ফোন অ্যাপ'],
  'Browser on Wi-Fi': ['Wi-Fi의 브라우저', 'Wi-Fi-তে ব্রাউজার'],
  'Laptop': ['노트북', 'ল্যাপটপ'],
  'serial monitor, 115200': ['시리얼 모니터, 115200', 'সিরিয়াল মনিটর, 115200'],
  'USB serial': ['USB 시리얼', 'USB সিরিয়াল'],
  'ESP32 firmware v3': ['ESP32 펌웨어 v3', 'ESP32 ফার্মওয়্যার v3'],
  'one text protocol on all 3 links': ['3가지 통신 모두 같은 텍스트 프로토콜', 'তিনটি সংযোগেই একই টেক্সট প্রোটোকল'],
  'outputs + timers': ['출력 + 타이머', 'আউটপুট + টাইমার'],
  'sensors + automations': ['센서 + 자동화', 'সেন্সর + অটোমেশন'],
  'weekly schedules': ['주간 스케줄', 'সাপ্তাহিক শিডিউল'],
  'serves the app over Wi-Fi': ['Wi-Fi로 앱 제공', 'Wi-Fi-তে অ্যাপ পরিবেশন'],
  'settings in NVS flash': ['설정은 NVS 플래시에', 'সেটিং NVS ফ্ল্যাশে'],
  'reply = whole state as JSON': ['응답 = 전체 상태 JSON', 'উত্তর = পুরো অবস্থা JSON-এ'],
  'Driver board': ['드라이버 보드', 'ড্রাইভার বোর্ড'],
  'Up to 8 sensors': ['센서 최대 8개', 'সর্বোচ্চ ৮টি সেন্সর'],
  'Board LED': ['보드 LED', 'বোর্ডের LED'],
  'GPIO 2, for testing': ['GPIO 2, 테스트용', 'GPIO 2, পরীক্ষার জন্য'],
  'The same one-line text commands (SET 0 ON, TIMER 1 900 OFF, SENRULE …) work over Bluetooth, Wi-Fi and USB. Every app command is answered with the whole state as one JSON line, so the app never gets out of step.':
    ['같은 한 줄 텍스트 명령(SET 0 ON, TIMER 1 900 OFF, SENRULE …)이 Bluetooth, Wi-Fi, USB에서 모두 동작합니다. 앱의 모든 명령에는 전체 상태가 JSON 한 줄로 응답되므로 앱 화면이 실제 상태와 어긋나지 않습니다.',
     'একই এক-লাইনের টেক্সট কমান্ড (SET 0 ON, TIMER 1 900 OFF, SENRULE …) Bluetooth, Wi-Fi ও USB-তে চলে। অ্যাপের প্রতিটি কমান্ডের উত্তরে পুরো অবস্থা এক লাইনের JSON-এ আসে, তাই অ্যাপ কখনো আসল অবস্থা থেকে পিছিয়ে পড়ে না।'],
  'Simulator of the ESP32 smart home controller': ['ESP32 스마트 홈 컨트롤러 시뮬레이터', 'ESP32 স্মার্ট হোম কন্ট্রোলারের সিমুলেটর'],
  'Load the ESP32 simulator': ['ESP32 시뮬레이터 불러오기', 'ESP32 সিমুলেটর লোড করুন'],
  'The phone in the simulator is the real app. It talks to a JavaScript port of the firmware: the same commands, automation rules, timers and schedules. Tap outputs in the app, move the sensor sliders, unplug a sensor, or type LIGHT ON into the serial monitor.':
    ['시뮬레이터 속 휴대폰 화면은 실제 앱입니다. 펌웨어를 JavaScript로 옮긴 코드와 통신하며, 명령, 자동화 규칙, 타이머, 스케줄이 모두 같습니다. 앱에서 출력을 누르거나, 센서 슬라이더를 움직이거나, 센서 연결을 끊거나, 시리얼 모니터에 LIGHT ON을 입력해 보세요.',
     'সিমুলেটরের ফোনটিতে আসল অ্যাপই চলছে। এটি ফার্মওয়্যারের JavaScript সংস্করণের সাথে কথা বলে: একই কমান্ড, অটোমেশন নিয়ম, টাইমার ও শিডিউল। অ্যাপে আউটপুট চাপুন, সেন্সরের স্লাইডার সরান, কোনো সেন্সরের সংযোগ খুলে দিন, অথবা সিরিয়াল মনিটরে LIGHT ON লিখুন।'],
  'The real app ↗': ['실제 앱 ↗', 'আসল অ্যাপ ↗'],
  'Firmware installer ↗': ['펌웨어 설치 페이지 ↗', 'ফার্মওয়্যার ইনস্টলার ↗'],
  'One protocol, three links': ['하나의 프로토콜, 세 가지 통신', 'এক প্রোটোকল, তিন সংযোগ'],
  'Bluetooth LE (Nordic UART service), HTTP and USB serial all feed the same command handler. I can test every feature from a serial monitor before the app has a button for it.':
    ['Bluetooth LE(Nordic UART 서비스), HTTP, USB 시리얼이 모두 같은 명령 처리기로 들어갑니다. 그래서 앱에 버튼을 만들기 전에 시리얼 모니터로 모든 기능을 먼저 시험할 수 있습니다.',
     'Bluetooth LE (Nordic UART সার্ভিস), HTTP ও USB সিরিয়াল সবই একই কমান্ড হ্যান্ডলারে যায়। তাই অ্যাপে বোতাম বানানোর আগেই সিরিয়াল মনিটর থেকে প্রতিটি ফিচার পরীক্ষা করতে পারি।'],
  'iPhone and Android': ['iPhone과 Android', 'iPhone ও Android'],
  'iPhones cannot use Classic Bluetooth, so the firmware uses Bluetooth LE. Safari has no Web Bluetooth, so on iPhone the app runs in the Bluefy browser; Android uses Chrome.':
    ['iPhone은 Classic Bluetooth를 쓸 수 없어서 펌웨어는 Bluetooth LE를 사용합니다. Safari에는 Web Bluetooth가 없으므로 iPhone에서는 Bluefy 브라우저에서 앱을 실행하고, Android에서는 Chrome을 사용합니다.',
     'iPhone Classic Bluetooth ব্যবহার করতে পারে না, তাই ফার্মওয়্যার Bluetooth LE ব্যবহার করে। Safari-তে Web Bluetooth নেই, তাই iPhone-এ অ্যাপটি Bluefy ব্রাউজারে চলে; Android-এ Chrome।'],
  'The ESP32 serves its own app': ['ESP32가 직접 앱을 제공', 'ESP32 নিজেই অ্যাপ পরিবেশন করে'],
  'A secure https page on GitHub cannot call a plain http device on the home network. So the firmware carries a copy of the app and serves it at esp32home.local, and a script regenerates that copy whenever the app changes.':
    ['GitHub의 보안 https 페이지는 집 네트워크의 일반 http 장치를 호출할 수 없습니다. 그래서 펌웨어 안에 앱 사본을 넣어 esp32home.local에서 제공하고, 앱이 바뀔 때마다 스크립트로 그 사본을 다시 만듭니다.',
     'GitHub-এর নিরাপদ https পেজ বাড়ির নেটওয়ার্কের সাধারণ http ডিভাইসকে কল করতে পারে না। তাই ফার্মওয়্যার অ্যাপের একটি কপি সাথে রাখে এবং esp32home.local-এ পরিবেশন করে, আর অ্যাপ বদলালেই একটি স্ক্রিপ্ট কপিটি নতুন করে তৈরি করে।'],
  'Set up from the phone': ['휴대폰에서 설정', 'ফোন থেকেই সেটআপ'],
  "Names, icons, pins, relay logic, sensors, automations and schedules are stored in the ESP32's flash (NVS). The firmware checks every pin it is given: flash and boot-strap pins are refused, and analog sensors must use ADC1, because ADC2 does not work while Wi-Fi is on.":
    ['이름, 아이콘, 핀, 릴레이 논리, 센서, 자동화, 스케줄은 ESP32의 플래시(NVS)에 저장됩니다. 펌웨어는 받은 핀을 모두 검사합니다. 플래시용 핀과 부팅 스트랩 핀은 거부하고, Wi-Fi가 켜져 있으면 ADC2가 동작하지 않으므로 아날로그 센서는 ADC1만 쓰게 합니다.',
     'নাম, আইকন, পিন, রিলে লজিক, সেন্সর, অটোমেশন ও শিডিউল ESP32-এর ফ্ল্যাশে (NVS) জমা থাকে। ফার্মওয়্যার দেওয়া প্রতিটি পিন যাচাই করে: ফ্ল্যাশ ও বুট-স্ট্র্যাপ পিন বাতিল হয়, আর অ্যানালগ সেন্সরকে ADC1 ব্যবহার করতে হয়, কারণ Wi-Fi চালু থাকলে ADC2 কাজ করে না।'],
  'Automations': ['자동화', 'অটোমেশন'],
  'Each sensor can switch an output when its value crosses a limit, with hysteresis so it does not chatter, and can switch it back after a hold time, for example: motion turns the light on, and it goes off 60 seconds after the motion stops.':
    ['각 센서는 값이 기준을 넘으면 출력을 켜거나 끌 수 있고, 떨림을 막기 위해 히스테리시스를 두며, 유지 시간 뒤에 원래대로 되돌릴 수 있습니다. 예: 움직임이 감지되면 조명이 켜지고, 움직임이 멈추고 60초 뒤에 꺼집니다.',
     'প্রতিটি সেন্সর তার মান একটি সীমা পার হলে আউটপুট চালু বা বন্ধ করতে পারে, হিস্টেরেসিস থাকায় বারবার কাঁপে না, আর নির্দিষ্ট সময় পরে আগের অবস্থায় ফেরাতে পারে। যেমন: নড়াচড়া হলে লাইট জ্বলে, আর নড়াচড়া থামার ৬০ সেকেন্ড পরে নিভে যায়।'],
  'Updates keep the settings': ['업데이트해도 설정 유지', 'আপডেটেও সেটিং থাকে'],
  'The web installer flashes the bootloader, partition table and app as separate parts instead of one 4 MB image, so an update never erases the saved outputs, sensors, schedules or Wi-Fi.':
    ['웹 설치 페이지는 4 MB 이미지 하나 대신 부트로더, 파티션 테이블, 앱을 따로 기록합니다. 그래서 업데이트해도 저장된 출력, 센서, 스케줄, Wi-Fi 설정이 지워지지 않습니다.',
     'ওয়েব ইনস্টলার একটি 4 MB ইমেজের বদলে বুটলোডার, পার্টিশন টেবিল ও অ্যাপ আলাদা অংশ হিসেবে লেখে, তাই আপডেট করলেও সংরক্ষিত আউটপুট, সেন্সর, শিডিউল বা Wi-Fi মুছে যায় না।'],
  'A build problem on my laptop': ['노트북에서 생긴 빌드 문제', 'আমার ল্যাপটপে বিল্ডের সমস্যা'],
  'The ESP32 linker failed because my Windows user folder name is in Korean. A junction did not help, so the build maps that folder to a drive letter (subst X:) before compiling.':
    ['Windows 사용자 폴더 이름이 한글이라 ESP32 링커가 실패했습니다. 정션(junction)으로는 해결되지 않아, 컴파일 전에 그 폴더를 드라이브 문자(subst X:)로 연결합니다.',
     'আমার Windows ইউজার ফোল্ডারের নাম কোরিয়ান ভাষায় হওয়ায় ESP32 লিংকার ব্যর্থ হচ্ছিল। জাংশন দিয়ে কাজ হয়নি, তাই কম্পাইলের আগে বিল্ড সেই ফোল্ডারকে একটি ড্রাইভ লেটারে (subst X:) যুক্ত করে।'],
  'Hardware': ['하드웨어', 'হার্ডওয়্যার'],
  'Part': ['부품', 'যন্ত্রাংশ'],
  'Use': ['용도', 'ব্যবহার'],
  'ESP32-WROOM-32 DevKit, 30 pins': ['ESP32-WROOM-32 DevKit, 30핀', 'ESP32-WROOM-32 DevKit, ৩০ পিন'],
  'Controller: Wi-Fi, Bluetooth LE, 4 MB flash': ['컨트롤러: Wi-Fi, Bluetooth LE, 4 MB 플래시', 'কন্ট্রোলার: Wi-Fi, Bluetooth LE, 4 MB ফ্ল্যাশ'],
  'Hand-soldered driver board, 4 × 6 cm': ['직접 납땜한 드라이버 보드, 4 × 6 cm', 'নিজে সোল্ডার করা ড্রাইভার বোর্ড, 4 × 6 cm'],
  'Six TO-220 power transistors with indicator LEDs switch the loads. The ON level can be set per output in the app, so a relay module works too.':
    ['TO-220 전력 트랜지스터 6개와 표시 LED가 부하를 켜고 끕니다. 앱에서 출력마다 ON 레벨을 정할 수 있어 릴레이 모듈도 쓸 수 있습니다.', 'ছয়টি TO-220 পাওয়ার ট্রানজিস্টর ও ইন্ডিকেটর LED লোড চালু-বন্ধ করে। অ্যাপে প্রতিটি আউটপুটের ON লেভেল ঠিক করা যায়, তাই রিলে মডিউলও চলে।'],
  'Screw-terminal adapter for the 30-pin ESP32': ['30핀 ESP32용 나사 단자 어댑터', '৩০-পিন ESP32-এর স্ক্রু-টার্মিনাল অ্যাডাপ্টার'],
  'Wiring without soldering': ['납땜 없이 배선', 'সোল্ডার ছাড়াই তার সংযোগ'],
  '3D-printed box, 84 × 69 × 64 mm': ['3D 프린팅 케이스, 84 × 69 × 64 mm', '3D-প্রিন্টেড বাক্স, 84 × 69 × 64 mm'],
  'Holds the DevKit on its terminal board, with wire slots, a USB-C opening and wall tabs. Designed in Python.':
    ['단자 보드에 꽂은 DevKit을 담으며, 배선 구멍, USB-C 구멍, 벽 고정 탭이 있습니다. Python으로 설계했습니다.', 'টার্মিনাল বোর্ডসহ DevKit রাখে, তারের খাঁজ, USB-C ছিদ্র ও দেয়ালে লাগানোর ট্যাব আছে। Python দিয়ে ডিজাইন করা।'],
  'Sensors (any mix, up to 8)': ['센서 (자유 조합, 최대 8개)', 'সেন্সর (যেকোনো মিশ্রণ, সর্বোচ্চ ৮টি)'],
  'PIR, door reed, buttons, TTP223 touch, LDR, soil, gas, DHT11/DHT22, DS18B20, HC-SR04':
    ['PIR, 문 리드 스위치, 버튼, TTP223 터치, LDR, 토양, 가스, DHT11/DHT22, DS18B20, HC-SR04', 'PIR, দরজার রিড সুইচ, বোতাম, TTP223 টাচ, LDR, মাটি, গ্যাস, DHT11/DHT22, DS18B20, HC-SR04'],
  'Tested on the real board over USB serial. The DHT, DS18B20 and HC-SR04 drivers are written but not yet tested with real parts.':
    ['실제 보드에서 USB 시리얼로 시험했습니다. DHT, DS18B20, HC-SR04 드라이버는 작성했지만 아직 실제 부품으로는 시험하지 않았습니다.', 'আসল বোর্ডে USB সিরিয়াল দিয়ে পরীক্ষা করা হয়েছে। DHT, DS18B20 ও HC-SR04-এর ড্রাইভার লেখা হয়েছে, কিন্তু এখনো আসল যন্ত্রাংশ দিয়ে পরীক্ষা হয়নি।'],
  'Default pin map': ['기본 핀 배치', 'ডিফল্ট পিন ম্যাপ'],
  'Notes': ['비고', 'মন্তব্য'],
  'Relay IN1, ON when LOW': ['릴레이 IN1, LOW일 때 ON', 'রিলে IN1, LOW হলে ON'],
  'Relay IN2, ON when LOW': ['릴레이 IN2, LOW일 때 ON', 'রিলে IN2, LOW হলে ON'],
  'Relay IN3, ON when LOW': ['릴레이 IN3, LOW일 때 ON', 'রিলে IN3, LOW হলে ON'],
  'Relay IN4, ON when LOW': ['릴레이 IN4, LOW일 때 ON', 'রিলে IN4, LOW হলে ON'],
  'Blue LED on the DevKit, ON when HIGH': ['DevKit의 파란 LED, HIGH일 때 ON', 'DevKit-এর নীল LED, HIGH হলে ON'],
  'Free output pins: 2, 4, 5, 13–19, 21–23, 25–27, 32, 33. Analog sensors: GPIO 32–36 and 39 (ADC1). GPIO 34–39 are inputs only.':
    ['출력으로 쓸 수 있는 핀: 2, 4, 5, 13–19, 21–23, 25–27, 32, 33. 아날로그 센서: GPIO 32–36, 39 (ADC1). GPIO 34–39는 입력 전용입니다.', 'আউটপুটের জন্য খালি পিন: 2, 4, 5, 13–19, 21–23, 25–27, 32, 33। অ্যানালগ সেন্সর: GPIO 32–36 ও 39 (ADC1)। GPIO 34–39 শুধু ইনপুট।'],
  'The ESP32 DevKit on its screw-terminal adapter, wired to the hand-soldered 4 × 6 cm driver board with six TO-220 power transistors and six indicator LEDs. Two grey cables lead out to the loads.':
    ['나사 단자 어댑터에 꽂은 ESP32 DevKit을, TO-220 전력 트랜지스터 6개와 표시 LED 6개가 있는 직접 납땜한 4 × 6 cm 드라이버 보드에 배선한 모습. 회색 케이블 2개가 부하로 나갑니다.',
     'স্ক্রু-টার্মিনাল অ্যাডাপ্টারে বসানো ESP32 DevKit, ছয়টি TO-220 পাওয়ার ট্রানজিস্টর ও ছয়টি ইন্ডিকেটর LED-সহ নিজে সোল্ডার করা 4 × 6 cm ড্রাইভার বোর্ডের সাথে যুক্ত। দুটি ধূসর কেবল লোডের দিকে যায়।'],
  'The closed box on the desk, with the USB cable entering through the opening in the end wall and the wall tab below it.':
    ['책상 위의 닫힌 케이스. USB 케이블이 끝면의 구멍으로 들어가고, 그 아래에 벽 고정 탭이 있습니다.', 'ডেস্কের উপর বন্ধ বাক্স: শেষ দেয়ালের ছিদ্র দিয়ে USB কেবল ঢুকেছে, তার নিচে দেয়ালে লাগানোর ট্যাব।'],
  'Assembly: the driver board on the lid standoffs above the ESP32, with the vents in the end wall.':
    ['조립 중: ESP32 위 뚜껑 스탠드오프에 붙인 드라이버 보드와 끝면의 통풍구.', 'সংযোজন: ESP32-এর উপরে ঢাকনার স্ট্যান্ডঅফে ড্রাইভার বোর্ড, আর শেষ দেয়ালে ভেন্ট।'],
  "Top view inside the open box: the soldered side of the driver board, and the wires to the ESP32's screw terminals.":
    ['열린 케이스 안을 위에서 본 모습: 드라이버 보드의 납땜 면과 ESP32 나사 단자로 가는 배선.', 'খোলা বাক্সের ভেতরের উপরের দৃশ্য: ড্রাইভার বোর্ডের সোল্ডার করা দিক, আর ESP32-এর স্ক্রু টার্মিনালে যাওয়া তার।'],
  "The finished box from the side: the cables leave through the wire slot, and the ESP32's red power LED shows through it.":
    ['옆에서 본 완성된 케이스: 케이블이 배선 슬롯으로 나오고, 그 사이로 ESP32의 빨간 전원 LED가 보입니다.', 'পাশ থেকে সম্পূর্ণ বাক্স: তারের খাঁজ দিয়ে কেবল বেরিয়েছে, আর তার ভেতর দিয়ে ESP32-এর লাল পাওয়ার LED দেখা যায়।'],
  'The real build. The ESP32 sits on a screw-terminal adapter in the base, my hand-soldered driver board hangs under the lid on standoffs, and the cables leave through the side slots.':
    ['실제 제작물. ESP32는 본체 안의 나사 단자 어댑터에 꽂혀 있고, 직접 납땜한 드라이버 보드는 뚜껑 아래 스탠드오프에 매달려 있으며, 케이블은 옆면 슬롯으로 나갑니다.',
     'আসল তৈরি জিনিস। ESP32 বেসের ভেতরে স্ক্রু-টার্মিনাল অ্যাডাপ্টারে বসানো, নিজে সোল্ডার করা ড্রাইভার বোর্ড ঢাকনার নিচে স্ট্যান্ডঅফে ঝুলানো, আর কেবলগুলো পাশের খাঁজ দিয়ে বেরোয়।'],
  'Firmware, app and box on GitHub ↗': ['GitHub의 펌웨어, 앱, 케이스 ↗', 'GitHub-এ ফার্মওয়্যার, অ্যাপ ও বাক্স ↗'],
  'Open the real app ↗': ['실제 앱 열기 ↗', 'আসল অ্যাপ খুলুন ↗'],

  // ---------- background (from CV) ----------
  'Education & experience ↓': ['학력 및 경력 ↓', 'শিক্ষা ও অভিজ্ঞতা ↓'],
  'Background': ['배경', 'পটভূমি'],
  'Education and experience': ['학력 및 경력', 'শিক্ষা ও অভিজ্ঞতা'],
  "I come to automation from physics and chip design. My master's research was on neuromorphic circuits, followed by two years as a design engineer for engine turbochargers. I am now training full time in PLC, HMI, SCADA, motion control and machine vision, and I am looking for a role as a maintenance or automation engineer.":
    ['물리학과 반도체 칩 설계를 거쳐 자동화 분야로 왔습니다. 석사 과정에서 뉴로모픽 회로를 연구했고, 이후 2년간 엔진 터보차저 설계 엔지니어로 일했습니다. 현재 PLC, HMI, SCADA, 모션 제어, 머신 비전을 전일제로 교육받고 있으며, 설비 보전 엔지니어 또는 자동화 엔지니어 직무를 찾고 있습니다.',
     'আমি পদার্থবিজ্ঞান ও চিপ ডিজাইন থেকে অটোমেশনে এসেছি। মাস্টার্সে আমার গবেষণা ছিল নিউরোমরফিক সার্কিট নিয়ে, এরপর দুই বছর ইঞ্জিন টার্বোচার্জারের ডিজাইন ইঞ্জিনিয়ার হিসেবে কাজ করেছি। এখন আমি PLC, HMI, SCADA, মোশন কন্ট্রোল ও মেশিন ভিশনে পূর্ণকালীন প্রশিক্ষণ নিচ্ছি এবং মেইনটেন্যান্স বা অটোমেশন ইঞ্জিনিয়ার পদে কাজ খুঁজছি।'],
  'Work experience': ['경력', 'কাজের অভিজ্ঞতা'],
  'Engine Turbocharger Design Engineer': ['엔진 터보차저 설계 엔지니어', 'ইঞ্জিন টার্বোচার্জার ডিজাইন ইঞ্জিনিয়ার'],
  'Professional training': ['전문 교육', 'পেশাগত প্রশিক্ষণ'],
  'Industrial automation and robotics': ['산업 자동화 및 로보틱스', 'শিল্প অটোমেশন ও রোবোটিক্স'],
  'PLC and HMI programming, SCADA, motion and servo control, sensors, machine vision and Python. The PLC, robot and elevator projects on this page were built during this course.':
    ['PLC·HMI 프로그래밍, SCADA, 모션 및 서보 제어, 센서, 머신 비전, Python. 이 페이지의 PLC·로봇·승강기 프로젝트는 이 과정에서 만들었습니다.',
     'PLC ও HMI প্রোগ্রামিং, SCADA, মোশন ও সার্ভো কন্ট্রোল, সেন্সর, মেশিন ভিশন ও Python। এই পাতার PLC, রোবট ও লিফট প্রকল্পগুলো এই কোর্সেই তৈরি।'],
  'Research': ['연구', 'গবেষণা'],
  'Neuromorphic circuits': ['뉴로모픽 회로', 'নিউরোমরফিক সার্কিট'],
  '· Nano Circuit Design Lab, Inje University ·': ['· 인제대학교 나노회로설계(NCDL) 연구실 ·', '· ন্যানো সার্কিট ডিজাইন ল্যাব, ইনজে বিশ্ববিদ্যালয় ·'],
  'Designed and built artificial neuron, synapse and TIA circuits in 65 nm CMOS, then measured and characterised the chips and analysed the test data.':
    ['65 nm CMOS 기반 인공 뉴런·시냅스·TIA 회로를 설계·구현하고, 칩 측정 및 특성 분석, 실험 데이터 분석과 성능 검증을 수행했습니다.',
     '65 nm CMOS-এ কৃত্রিম নিউরন, সিন্যাপ্স ও TIA সার্কিট ডিজাইন ও তৈরি করেছি, তারপর চিপ পরিমাপ ও বৈশিষ্ট্য নির্ণয় করে পরীক্ষার ডেটা বিশ্লেষণ করেছি।'],
  'Publication': ['논문', 'প্রকাশনা'],
  'Publications': ['논문 및 연구 성과', 'প্রকাশনা'],
  'Research done at the Nano Circuit Design Lab, Inje University.': ['인제대학교 나노회로설계(NCDL) 연구실에서 수행한 연구입니다.', 'ইনজে বিশ্ববিদ্যালয়ের ন্যানো সার্কিট ডিজাইন ল্যাবে করা গবেষণা।'],
  'Portfolio PDF · English ⤓': ['포트폴리오 PDF · 영문 ⤓', 'পোর্টফোলিও PDF · ইংরেজি ⤓'],
  'Portfolio PDF · Korean ⤓': ['포트폴리오 PDF · 한국어 ⤓', 'পোর্টফোলিও PDF · কোরিয়ান ⤓'],
  'Google Scholar profile ↗': ['Google Scholar 프로필 ↗', 'Google Scholar প্রোফাইল ↗'],
  "Master's thesis, Inje University Graduate School ·": ['석사 학위논문, 인제대학교 대학원 ·', 'মাস্টার্স থিসিস, ইনজে বিশ্ববিদ্যালয় স্নাতকোত্তর স্কুল ·'],
  'Korean Institute of Communications and Information Sciences (KICS) Conference, pp. 399–401 ·': ['한국통신학회 학술대회논문집, pp. 399–401 ·', 'কোরিয়ান ইনস্টিটিউট অব কমিউনিকেশনস অ্যান্ড ইনফরমেশন সায়েন্সেস (KICS) সম্মেলন, পৃ. ৩৯৯–৪০১ ·'],
  'KICS Conference, pp. 402–404 ·': ['한국통신학회 학술대회논문집, pp. 402–404 ·', 'KICS সম্মেলন, পৃ. ৪০২–৪০৪ ·'],
  'Period': ['기간', 'সময়কাল'],
  'School': ['학교', 'প্রতিষ্ঠান'],
  'Degree': ['학위', 'ডিগ্রি'],
  'Inje University, Korea': ['인제대학교 (한국)', 'ইনজে বিশ্ববিদ্যালয়, কোরিয়া'],
  'Khulna University, Bangladesh': ['쿨나대학교 (방글라데시)', 'খুলনা বিশ্ববিদ্যালয়, বাংলাদেশ'],
  'M.Sc., Nano-science & Engineering': ['나노과학공학 석사', 'এম.এসসি., ন্যানো-বিজ্ঞান ও প্রকৌশল'],
  'B.Sc., Physics': ['물리학 학사', 'বি.এসসি., পদার্থবিজ্ঞান'],
  'Electronics': ['전자', 'ইলেকট্রনিক্স'],
  'Circuit design': ['회로 설계', 'সার্কিট ডিজাইন'],
  'PCB design': ['PCB 설계', 'PCB ডিজাইন'],
  'Measurement and testing': ['측정 및 시험', 'পরিমাপ ও পরীক্ষা'],
  'Programming and CAD': ['프로그래밍 및 CAD', 'প্রোগ্রামিং ও CAD'],
  'Languages': ['언어 능력', 'ভাষা দক্ষতা'],
  'Bengali · native': ['벵골어 · 모국어', 'বাংলা · মাতৃভাষা'],
  'English · TOEIC 750, IELTS 6.0': ['영어 · TOEIC 750, IELTS 6.0', 'ইংরেজি · TOEIC 750, IELTS 6.0'],
  'Korean · KIIP level 4': ['한국어 · 사회통합프로그램(KIIP) 4단계', 'কোরিয়ান · KIIP লেভেল ৪'],

  // ---------- footer ----------
  'Md Nazmul Haque · 2026': ['Md Nazmul Haque · 2026', 'মোঃ নাজমুল হক · ২০২৬'],
};
