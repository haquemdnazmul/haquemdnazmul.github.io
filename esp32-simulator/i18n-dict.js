/* Korean / Bangla strings for the ESP32 Smart Home simulator. Used by ../sim-i18n.js.
   Keys are the exact English text (spaces collapsed). Values: [Korean, Bangla].
   The phone app (its own page), output and sensor names, pin names, ON/OFF and the serial monitor stay as they are. */
(function () {
  window.SIM_I18N = {
    barStyle: 'position:absolute;top:10px;right:16px',
    dict: {
      'ESP32 Smart Home Simulator': ['ESP32 스마트 홈 시뮬레이터', 'ESP32 স্মার্ট হোম সিমুলেটর'],
      'The phone on the left is the real Smart Home app. Instead of a real ESP32 it talks to a copy of the firmware running in this page: the same commands, automation rules, timers and schedules. Tap the outputs in the app, move the sensor sliders, or type commands into the serial monitor.': [
        '왼쪽 휴대폰 화면은 실제 스마트 홈 앱입니다. 실제 ESP32 대신 이 페이지에서 돌아가는 펌웨어 사본과 통신하며, 명령, 자동화 규칙, 타이머, 스케줄이 모두 같습니다. 앱에서 출력을 눌러 보거나, 센서 슬라이더를 움직이거나, 시리얼 모니터에 명령을 입력해 보세요.',
        'বাঁ দিকের ফোনে আসল স্মার্ট হোম অ্যাপটি চলছে। আসল ESP32-এর বদলে এটি এই পেজে চলা ফার্মওয়্যারের একটি কপির সাথে কথা বলে: একই কমান্ড, অটোমেশন নিয়ম, টাইমার ও শিডিউল। অ্যাপে আউটপুটগুলোতে চাপুন, সেন্সরের স্লাইডার সরান, অথবা সিরিয়াল মনিটরে কমান্ড লিখুন।'],
      'EN (reset)': ['EN (리셋)', 'EN (রিসেট)'],
      'Press the EN button on the board': ['보드의 EN 버튼 누르기', 'বোর্ডের EN বোতাম চাপুন'],
      'Load the demo setup': ['데모 설정 불러오기', 'ডেমো সেটআপ লোড করুন'],
      'Erase flash (factory defaults)': ['플래시 지우기 (공장 초기값)', 'ফ্ল্যাশ মুছুন (ফ্যাক্টরি ডিফল্ট)'],
      'Jump to 5 s before the next schedule': ['다음 스케줄 5초 전으로 이동', 'পরের শিডিউলের ৫ সেকেন্ড আগে যান'],
      'Phone app': ['휴대폰 앱', 'ফোন অ্যাপ'],
      'Smart Home phone app connected to the simulated ESP32': ['시뮬레이션 ESP32에 연결된 스마트 홈 휴대폰 앱', 'সিমুলেটেড ESP32-এর সাথে যুক্ত স্মার্ট হোম ফোন অ্যাপ'],
      'Same app as on the phone, connected as if over Wi-Fi. Try Edit, the ⏱ timers, Sensors, Schedules and the Pins tab.': [
        '휴대폰에서 쓰는 것과 같은 앱이며, Wi-Fi로 연결된 것처럼 동작합니다. Edit, ⏱ 타이머, Sensors, Schedules, Pins 탭을 사용해 보세요.',
        'ফোনের অ্যাপটিই, যেন Wi-Fi দিয়ে যুক্ত। Edit, ⏱ টাইমার, Sensors, Schedules ও Pins ট্যাব চালিয়ে দেখুন।'],
      'Board, wiring and the room': ['보드, 배선, 그리고 방', 'বোর্ড, তার ও ঘর'],
      'Output pin HIGH': ['출력 핀 HIGH', 'আউটপুট পিন HIGH'],
      'Output pin LOW': ['출력 핀 LOW', 'আউটপুট পিন LOW'],
      'Sensor active': ['센서 감지', 'সেন্সর সক্রিয়'],
      'Sensor idle': ['센서 대기', 'সেন্সর নিষ্ক্রিয়'],
      'Relay boards switch ON when their input is LOW, so a relay output is ON at LOW.': [
        '릴레이 보드는 입력이 LOW일 때 켜지므로, 릴레이 출력은 LOW에서 ON입니다.',
        'রিলে বোর্ড ইনপুট LOW হলে চালু হয়, তাই রিলে আউটপুট LOW-তে ON থাকে।'],
      'Serial monitor · USB · 115200 baud': ['시리얼 모니터 · USB · 115200 baud', 'সিরিয়াল মনিটর · USB · 115200 baud'],
      'Command to send over USB serial': ['USB 시리얼로 보낼 명령', 'USB সিরিয়ালে পাঠানোর কমান্ড'],
      'Send': ['보내기', 'পাঠান'],
      'Clear': ['지우기', 'মুছুন'],
      'Show app commands': ['앱 명령 표시', 'অ্যাপের কমান্ড দেখান'],
      'Show GET polls (every 2.5 s)': ['GET 폴링 표시 (2.5초마다)', 'GET পোল দেখান (প্রতি ২.৫ সেকেন্ডে)'],
      'Show pin changes': ['핀 변화 표시', 'পিনের পরিবর্তন দেখান'],
      'Lines in white are what the firmware prints on USB. Coloured lines in [brackets] are added by the simulator so you can follow the app traffic and the pins.': [
        '흰색 줄은 펌웨어가 USB로 출력하는 내용입니다. [괄호] 안의 색깔 줄은 앱 통신과 핀 상태를 따라갈 수 있도록 시뮬레이터가 추가한 것입니다.',
        'সাদা লাইনগুলো ফার্মওয়্যার USB-তে যা প্রিন্ট করে। [বন্ধনী]-র রঙিন লাইনগুলো সিমুলেটর যোগ করে, যাতে অ্যাপের যোগাযোগ ও পিনগুলো অনুসরণ করা যায়।'],

      // device cards
      'relay, ON when LOW': ['릴레이, LOW일 때 ON', 'রিলে, LOW হলে ON'],
      'direct, ON when HIGH': ['직접 구동, HIGH일 때 ON', 'সরাসরি, HIGH হলে ON'],
      'no reading': ['측정값 없음', 'কোনো রিডিং নেই'],
      'Voltage on the pin': ['핀 전압', 'পিনের ভোল্টেজ'],
      'Temperature': ['온도', 'তাপমাত্রা'],
      'Humidity': ['습도', 'আর্দ্রতা'],
      'Distance to the object': ['물체까지의 거리', 'বস্তুর দূরত্ব'],
      'Unplugged (wire cut)': ['연결 끊김 (단선)', 'সংযোগ বিচ্ছিন্ন (তার কাটা)'],
      'Pulse 3 s': ['3초 펄스', '৩ সেকেন্ড পালস'],
      'Active': ['감지', 'সক্রিয়'],
      'Motion': ['움직임', 'নড়াচড়া'],
      'Door open': ['문 열림', 'দরজা খোলা'],
      'Pressed': ['눌림', 'চাপা'],
      'Obstacle': ['장애물', 'বাধা'],
      'Flame': ['불꽃', 'আগুনের শিখা'],
      'Rain': ['비', 'বৃষ্টি'],
      'Sound': ['소리', 'শব্দ'],
      'Touched': ['터치', 'ছোঁয়া'],
      'Vibration': ['진동', 'কম্পন'],
      'Tilted': ['기울어짐', 'হেলানো'],
      'Float up': ['플로트 올라감', 'ফ্লোট উপরে'],
      'Water leak': ['누수', 'পানি চুঁইয়ে পড়া'],
      'Magnet near': ['자석 가까이', 'চুম্বক কাছে'],

      // dialogs
      'Erase the simulated flash? Outputs go back to the 5 defaults, and all sensors, schedules and the Wi-Fi setting are removed.': [
        '시뮬레이션 플래시를 지울까요? 출력은 기본 5개로 돌아가고, 모든 센서, 스케줄, Wi-Fi 설정이 삭제됩니다.',
        'সিমুলেটেড ফ্ল্যাশ মুছবেন? আউটপুটগুলো ৫টি ডিফল্টে ফিরে যাবে, আর সব সেন্সর, শিডিউল ও Wi-Fi সেটিং মুছে যাবে।'],
      'No active schedule, or the clock is not set yet.': ['활성 스케줄이 없거나 시계가 아직 설정되지 않았습니다.', 'কোনো সক্রিয় শিডিউল নেই, অথবা ঘড়ি এখনো সেট হয়নি।']
    },
    patterns: [
      [/^When (humidity )?(above|below) (\S+) → (.+) (ON|OFF)(, undo after (\d+) s)?$/,
        function (m, hum, dir, th, out, act, undo, secs) { return (hum ? '습도 ' : '') + th + ' ' + (dir === 'above' ? '초과' : '미만') + '이면 → ' + out + ' ' + act + (undo ? ', ' + secs + '초 후 되돌림' : ''); },
        function (m, hum, dir, th, out, act, undo, secs) { return (hum ? 'আর্দ্রতা ' : '') + th + '-এর ' + (dir === 'above' ? 'বেশি' : 'কম') + ' হলে → ' + out + ' ' + act + (undo ? ', ' + secs + ' সেকেন্ড পরে ফেরত' : ''); }],
      [/^⏱ (ON|OFF) in (\S+)$/, '⏱ $2 후 $1', '⏱ $2 পরে $1']
    ]
  };
})();
