/* ESP32 Smart Home firmware v3.1, ported line by line to JavaScript for the browser simulator.
   Source: https://github.com/haquemdnazmul/esp32-smart-home/blob/main/firmware/ESP32_Smart_Home/ESP32_Smart_Home.ino
   The command handler, state JSON, automation rules (with hysteresis), timers and schedules follow the
   Arduino sketch. What the sketch reads from real hardware (GPIO levels, ADC, DHT, DS18B20, HC-SR04, Wi-Fi,
   NVS flash) comes from the simulated "world" object instead; NVS is kept in localStorage. */
(function () {
  'use strict';

  // ---------------- Settings (same as the sketch) ----------------
  var DEVICE_NAME = 'ESP32-Home', MDNS_NAME = 'esp32home';
  var SETUP_AP_SSID = 'ESP32-Home-Setup', SETUP_AP_PASS = 'smarthome123';
  var FW_VERSION = '3.1';
  var MAX_OUT = 8, MAX_SEN = 8, MAX_SCH = 16;
  var SAFE_PINS = [2, 4, 5, 13, 14, 15, 16, 17, 18, 19, 21, 22, 23, 25, 26, 27, 32, 33];
  var IN_ONLY = [34, 35, 36, 39];
  var ADC_PINS = [32, 33, 34, 35, 36, 39];
  var TOUCH_PINS = [4, 13, 14, 15, 27, 32, 33];
  var ADD_ORDER = [26, 25, 27, 14, 13, 4, 16, 17, 18, 19, 21, 22, 23, 5, 15, 33, 32, 2];
  var ST_NONE = 0, ST_DIGITAL = 1, ST_ANALOG = 2, ST_DHT11 = 3, ST_DHT22 = 4, ST_DS18B20 = 5, ST_ULTRA = 6, ST_TOUCH = 7, ST_COUNT = 8;
  var TYPE_NAMES = ['', 'digital', 'analog', 'dht11', 'dht22', 'ds18b20', 'ultrasonic', 'touch'];
  var NVS_KEY = 'esp32sim-nvs-v1';

  // simulated board identity (what buildBoardInfo() reports on the real DevKit)
  var MAC = '24:DC:C3:5A:1E:7C', BTMAC = '24:DC:C3:5A:1E:7E';
  var devName = DEVICE_NAME + '-1E7C';
  var boardInfo = {
    chip: 'ESP32-D0WD-V3', target: 'esp32', rev: 'v3.1', cores: 2, mhz: 240, flash: 4194304, flashSet: 4194304, flashMHz: 80,
    psram: 0, psramChip: false, wifi: true, bt: true, ble: true, module: 'ESP32-WROOM-32E / 32UE, 4 MB flash',
    mac: MAC, btmac: BTMAC, sketch: 1563904, sketchMax: 3145728, core: '4.0.0', idf: 'simulated',
    build: 'browser simulator', reset: 'Power on'
  };

  // ---------------- simulated hardware ----------------
  var t0 = performance.now();
  function millis() { return Math.floor(performance.now() - t0); }
  var gpio = {};             // pin -> {mode:'OUTPUT'|'INPUT'|'INPUT_PULLUP'|'OD', level:0|1}
  function pinMode(p, m) { if (p < 0) return; gpio[p] = gpio[p] || { level: 0 }; gpio[p].mode = m; }
  function digitalWrite(p, v) { gpio[p] = gpio[p] || { mode: 'OUTPUT' }; gpio[p].level = v ? 1 : 0; }

  // The physical world around the board, keyed by GPIO (the wiring). The simulator page edits it.
  var world = {};
  function phys(p, type) {
    if (!world[p]) world[p] = { active: false, raw: 2600, temp: 24, hum: 55, dist: 60, plugged: true };
    return world[p];
  }

  // Wi-Fi as stored in NVS + what the radio is doing
  var wifiSaved = { ssid: 'HomeWiFi', pass: '********' };
  var apMode = false, wifiSsid = '', factoryWifi = true;   // factoryWifi: after an erase, act as if Wi-Fi was set up again (demo) or not
  var SCAN_NETS = [{ ssid: 'HomeWiFi', rssi: -52, lock: true }, { ssid: 'Office-2G', rssi: -63, lock: true },
    { ssid: 'iptime', rssi: -71, lock: true }, { ssid: 'U+Net3C2A', rssi: -78, lock: true }, { ssid: 'Free_WiFi', rssi: -84, lock: false }];

  // clock: unset until TIME from the phone or NTP after Wi-Fi joins
  var epochBase = 0, epochAt = 0;
  function nowEpoch() { return epochBase ? epochBase + (performance.now() - epochAt) / 1000 : 0; }
  function setEpoch(s) { epochBase = s; epochAt = performance.now(); }

  // ---------------- state ----------------
  var outs = [], sens = [], srt = [], sch = [];
  var tzMin = 540;
  var pendingSsid = '', pendingPass = '', restartAt = 0, running = false;
  var hooks = { serial: function () {}, trace: function () {}, change: function () {}, reboot: function () {} };

  // ---------------- helpers ----------------
  function isSafePin(p) { return SAFE_PINS.indexOf(p) >= 0; }
  function isInputPin(p) { return isSafePin(p) || IN_ONLY.indexOf(p) >= 0; }
  function isNumber(s) {
    if (!s.length) return false;
    for (var i = 0; i < s.length; i++) { var c = s[i]; if (!(c >= '0' && c <= '9') && !(i === 0 && c === '-') && c !== '.') return false; }
    return true;
  }
  function toInt(s) { var n = parseInt(s, 10); return isNaN(n) ? 0 : n; }
  function toFloat(s) { var n = parseFloat(s); return isNaN(n) ? 0 : n; }
  function num(v, dec) { return v == null || isNaN(v) ? null : +(+v).toFixed(dec == null ? 1 : dec); }
  function numS(v, dec) { return v == null || isNaN(v) ? 'null' : (+v).toFixed(dec == null ? 1 : dec); }
  var enc = new TextEncoder(), dec = new TextDecoder();
  function cleanName(s) {
    var o = '';
    for (var i = 0; i < s.length; i++) { var c = s.charCodeAt(i); if (c >= 0x20 && c !== 0x7f) o += s[i]; }
    o = o.trim();
    var b = enc.encode(o);
    if (b.length > 32) { var n = 32; while (n > 0 && (b[n] & 0xC0) === 0x80) n--; o = dec.decode(b.slice(0, n)); }
    return o;
  }
  function validKey(k) { return /^[a-z0-9]{1,12}$/.test(k); }
  function splitArgs(s, maxParts) {
    var out = [], i = 0, L = s.length;
    while (out.length < maxParts) {
      while (i < L && s[i] === ' ') i++;
      if (i >= L) break;
      if (out.length === maxParts - 1) { out.push(s.substring(i)); break; }
      var j = s.indexOf(' ', i); if (j < 0) j = L;
      out.push(s.substring(i, j)); i = j;
    }
    return out;
  }
  function pinOwner(p, exO, exS) {
    for (var i = 0; i < outs.length; i++) if (i !== exO && outs[i].pin === p) return outs[i].name;
    for (var k = 0; k < sens.length; k++) {
      if (k === exS) continue;
      if (sens[k].pin === p || (sens[k].type === ST_ULTRA && sens[k].pin2 === p)) return sens[k].name;
    }
    return '';
  }

  // ---------------- outputs ----------------
  function applyOut(i) { pinMode(outs[i].pin, 'OUTPUT'); digitalWrite(outs[i].pin, (outs[i].on !== outs[i].inv) ? 1 : 0); }
  function releasePin(p) { if (p >= 0) pinMode(p, 'INPUT'); }
  function setOut(i, on, why) {
    if (i < 0 || i >= outs.length) return;
    if (outs[i].on === on) return;
    outs[i].on = on;
    applyOut(i);
    save();
    hooks.trace('GPIO ' + outs[i].pin + ' → ' + (gpio[outs[i].pin].level ? 'HIGH' : 'LOW') + '  ' + outs[i].name + ' ' + (on ? 'ON' : 'OFF') + (why ? '  (' + why + ')' : ''), 'io');
  }
  function outputDeleted(i) {
    sens.forEach(function (s) { if (s.rout === i) { s.rout = -1; s.ren = 0; } else if (s.rout > i) s.rout--; });
    sch = sch.filter(function (s) { return s.out !== i; });
    sch.forEach(function (s) { if (s.out > i) s.out--; });
  }
  function outputsSwapped(a, b) {
    sens.forEach(function (s) { if (s.rout === a) s.rout = b; else if (s.rout === b) s.rout = a; });
    sch.forEach(function (s) { if (s.out === a) s.out = b; else if (s.out === b) s.out = a; });
  }

  // ---------------- sensors ----------------
  function typeFromName(s) { s = s.toLowerCase(); for (var t = 1; t < ST_COUNT; t++) if (s === TYPE_NAMES[t]) return t; return ST_NONE; }
  function pinValidFor(type, p, second) {
    switch (type) {
      case ST_DIGITAL: return isInputPin(p);
      case ST_ANALOG: return ADC_PINS.indexOf(p) >= 0;
      case ST_DHT11: case ST_DHT22: case ST_DS18B20: return isSafePin(p);
      case ST_ULTRA: return second ? isInputPin(p) : isSafePin(p);
      case ST_TOUCH: return TOUCH_PINS.indexOf(p) >= 0;
    }
    return false;
  }
  function hystFor(type) {
    switch (type) { case ST_ANALOG: case ST_ULTRA: return 2.0; case ST_DHT11: case ST_DHT22: case ST_DS18B20: return 0.3; }
    return 0;
  }
  function newRT() { return { v: NaN, v2: NaN, ok: false, cond: false, falseSince: 0, last: 0, change: 0, lastLevel: -1, dsStage: 0, fail: 0 }; }
  function releaseSensorPins(k) { releasePin(sens[k].pin); if (sens[k].type === ST_ULTRA) releasePin(sens[k].pin2); }
  function setupSensor(k) {
    var s = sens[k];
    srt[k] = newRT();
    switch (s.type) {
      case ST_DIGITAL: pinMode(s.pin, (s.pull && isSafePin(s.pin)) ? 'INPUT_PULLUP' : 'INPUT'); break;
      case ST_ANALOG: pinMode(s.pin, 'ANALOG'); break;
      case ST_DHT11: case ST_DHT22: case ST_DS18B20: pinMode(s.pin, 'OD'); gpio[s.pin].level = 1; break;
      case ST_ULTRA: pinMode(s.pin, 'OUTPUT'); digitalWrite(s.pin, 0); pinMode(s.pin2, 'INPUT'); break;
    }
    phys(s.pin, s.type);
  }
  // what the pin would read for a digital sensor: the module is "active" -> level depends on its logic
  function digitalLevel(s) { var w = phys(s.pin); return w.active ? (s.inv ? 0 : 1) : (s.inv ? 1 : 0); }

  function readSensor(k) {
    var s = sens[k], r = srt[k], now = millis(), w = phys(s.pin);
    switch (s.type) {
      case ST_DIGITAL: {
        var lv = digitalLevel(s);
        gpio[s.pin].level = lv;
        if (lv !== r.lastLevel) { r.lastLevel = lv; r.change = now; }
        if (!r.ok || now - r.change >= 30) {              // 30 ms debounce
          var active = s.inv ? (lv === 0) : (lv === 1);
          r.v = active ? 1 : 0; r.ok = true;
        }
        break;
      }
      case ST_ANALOG: {
        if (now - r.last < 300) return;
        r.last = now;
        var raw = Math.max(0, Math.min(4095, Math.round(w.raw + (Math.random() - 0.5) * 12)));  // 8-sample average, a little noise
        var pct = raw * 100 / 4095;
        if (s.inv) pct = 100 - pct;
        r.v = Math.round(pct * 10) / 10; r.v2 = raw; r.ok = true;
        gpio[s.pin].level = raw > 2048 ? 1 : 0;
        break;
      }
      case ST_DHT11: case ST_DHT22: {
        if (now - r.last < (s.type === ST_DHT11 ? 2000 : 2500)) return;
        r.last = now;
        if (w.plugged) {
          var t = s.type === ST_DHT11 ? Math.round(w.temp) : Math.round(w.temp * 10) / 10;
          var h = s.type === ST_DHT11 ? Math.round(w.hum) : Math.round(w.hum * 10) / 10;
          r.v = t; r.v2 = h; r.ok = true; r.fail = 0;
        } else if (++r.fail >= 3) r.ok = false;
        break;
      }
      case ST_DS18B20: {
        if (r.dsStage === 0) {
          if (now - r.last < 2000) return;
          r.last = now;
          if (w.plugged) r.dsStage = 1;                      // reset pulse answered -> start conversion
          else if (++r.fail >= 3) r.ok = false;
        } else if (now - r.last >= 800) {
          r.dsStage = 0; r.last = now;
          if (w.plugged) { r.v = Math.round(w.temp * 16) / 16; r.ok = true; r.fail = 0; }
          else if (++r.fail >= 3) r.ok = false;
        }
        break;
      }
      case ST_ULTRA: {
        if (now - r.last < 500) return;
        r.last = now;
        var us = w.plugged && w.dist <= 500 ? w.dist * 58 : 0;   // echo pulse, 30 ms timeout
        if (us) { r.v = Math.round(us / 5.8) / 10; r.ok = true; r.fail = 0; }
        else if (++r.fail >= 3) r.ok = false;
        break;
      }
    }
  }

  function evalRule(k) {
    var s = sens[k], r = srt[k];
    if (!s.ren || s.rout < 0 || s.rout >= outs.length || !r.ok) return;
    var val = s.rm ? r.v2 : r.v;
    if (isNaN(val)) return;
    var hy = hystFor(s.type);
    var c = (s.rop === 0) ? (r.cond ? val > s.rth - hy : val > s.rth) : (r.cond ? val < s.rth + hy : val < s.rth);
    var now = millis();
    if (c) {
      r.falseSince = 0;
      if (!r.cond) { r.cond = true; setOut(s.rout, !!s.ract, 'automation: ' + s.name); hooks.change(); }
    } else if (r.cond) {
      if (!s.rrev) { r.cond = false; return; }
      if (!r.falseSince) r.falseSince = now;
      if (now - r.falseSince >= s.rhold * 1000) {
        r.cond = false; r.falseSince = 0;
        setOut(s.rout, !s.ract, 'automation undo: ' + s.name); hooks.change();
      }
    }
  }

  // ---------------- clock ----------------
  function timeValid() { return nowEpoch() > 1700000000; }
  function localTm() {
    if (!timeValid()) return null;
    var d = new Date((Math.floor(nowEpoch()) + tzMin * 60) * 1000);
    var y = d.getUTCFullYear(), start = Date.UTC(y, 0, 1);
    return { y: y, mo: d.getUTCMonth() + 1, d: d.getUTCDate(), h: d.getUTCHours(), m: d.getUTCMinutes(), s: d.getUTCSeconds(), wday: d.getUTCDay(),
      yday: Math.floor((d.getTime() - start) / 86400000) };
  }
  function p2(n) { return (n < 10 ? '0' : '') + n; }
  function fmtTm(t) { return t.y + '-' + p2(t.mo) + '-' + p2(t.d) + ' ' + p2(t.h) + ':' + p2(t.m); }

  // ---------------- NVS (localStorage) ----------------
  function save() {
    try {
      localStorage.setItem(NVS_KEY, JSON.stringify({
        outs: outs.map(function (o) { return { name: o.name, pin: o.pin, inv: o.inv, on: o.on, icon: o.icon }; }),
        sens: sens, sch: sch, tz: tzMin, wifi: wifiSaved
      }));
    } catch (e) {}
  }
  function load() {
    var j = null;
    try { j = JSON.parse(localStorage.getItem(NVS_KEY) || 'null'); } catch (e) {}
    return j;
  }
  function defaultOutputs() {
    outs = [
      { name: 'Light', pin: 26, inv: true, on: false, icon: 'light' }, { name: 'Fan', pin: 25, inv: true, on: false, icon: 'fan' },
      { name: 'TV', pin: 33, inv: true, on: false, icon: 'tv' }, { name: 'Pump', pin: 32, inv: true, on: false, icon: 'pump' },
      { name: 'Board LED', pin: 2, inv: false, on: false, icon: 'led' }];
    outs.forEach(function (o) { o.tEnd = 0; o.tAct = false; });
  }

  // ---------------- state as JSON ----------------
  function stateObj(ok, msg) {
    var now = millis(), t = localTm();
    return {
      ok: ok, msg: msg, dev: devName, fw: FW_VERSION,
      wifi: { mode: apMode ? 'ap' : 'sta', connected: !apMode, ssid: apMode ? SETUP_AP_SSID : wifiSsid, ip: ipString(), host: MDNS_NAME + '.local', rssi: apMode ? 0 : -52 },
      board: boardInfo, up: Math.floor(millis() / 1000), heap: 182000 + Math.floor(Math.random() * 3000),
      time: t ? { set: true, local: fmtTm(t), wday: t.wday, tz: tzMin } : { set: false, tz: tzMin },
      max: MAX_OUT, maxSen: MAX_SEN, maxSch: MAX_SCH, pins: SAFE_PINS, inonly: IN_ONLY, adc: ADC_PINS,
      outs: outs.map(function (o) {
        var left = o.tEnd ? o.tEnd - now : 0;
        return { name: o.name, pin: o.pin, inv: o.inv, on: o.on, icon: o.icon, tl: left > 0 ? Math.floor(left / 1000) + 1 : 0, ta: o.tAct };
      }),
      sensors: sens.map(function (s, k) {
        var r = srt[k];
        return { name: s.name, type: TYPE_NAMES[s.type], kind: s.kind, pin: s.pin, pin2: s.pin2, inv: !!s.inv, pull: !!s.pull, ok: r.ok,
          v: r.ok ? num(r.v) : null, v2: r.ok ? num(r.v2, s.type === ST_ANALOG || s.type === ST_TOUCH ? 0 : 1) : null,
          rule: { en: !!s.ren, m: s.rm, op: s.rop, th: num(s.rth, 1), out: s.rout, act: s.ract, rev: !!s.rrev, hold: s.rhold, active: r.cond } };
      }),
      sched: sch.map(function (s) { return { en: !!s.en, out: s.out, h: s.h, m: s.m, days: s.days, act: s.act }; })
    };
  }
  function stateJson(ok, msg) { return JSON.stringify(stateObj(ok, msg)); }
  function ipString() { return apMode ? '192.168.4.1' : '192.168.0.42'; }

  function statusText() {
    var s = '';
    outs.forEach(function (o, i) { s += (i + 1) + ' ' + o.name + ' (GPIO ' + o.pin + '): ' + (o.on ? 'ON' : 'OFF') + '\n'; });
    sens.forEach(function (c, k) {
      var r = srt[k];
      s += 'S' + (k + 1) + ' ' + c.name + ' (' + TYPE_NAMES[c.type] + ', GPIO ' + c.pin + '): ' +
        (r.ok ? numS(r.v) + (isNaN(r.v2) ? '' : ' / ' + numS(r.v2)) : 'no reading') + '\n';
    });
    var t = localTm();
    s += t ? 'Time: ' + fmtTm(t) + '\n' : 'Time: not set\n';
    if (apMode) s += 'WiFi: setup hotspot ' + SETUP_AP_SSID + '  http://' + ipString() + '\n';
    else s += 'WiFi: ' + wifiSsid + '  http://' + ipString() + '  (http://' + MDNS_NAME + '.local)\n';
    return s;
  }
  function helpText() {
    return 'Commands:\n' +
      '  <name or 1..n> ON|OFF|TOGGLE    e.g. LIGHT ON, 2 OFF\n' +
      '  ALL ON | ALL OFF | STATUS | HELP\n' +
      '  App: GET, SET, TIMER, NAME, ICON, PIN, INV, ADD, DEL, MOVE,\n' +
      '  SENSET, SENRULE, SENDEL, SCHSET, SCHDEL, TIME, SCAN,\n' +
      '  WIFISSID, WIFIPASS, WIFISAVE, WIFIRESET, REBOOT\n';
  }
  function scanJson() { return JSON.stringify({ ok: true, msg: '', nets: SCAN_NETS }); }

  // ---------------- command handler (BLE, HTTP, USB) ----------------
  function handleCommand(line) {
    line = line.trim();
    if (!line.length) return '';
    var sp = line.indexOf(' ');
    var cmd = sp < 0 ? line : line.substring(0, sp);
    var rest = sp < 0 ? '' : line.substring(sp + 1);
    var CMD = cmd.toUpperCase();
    var restTrim = rest.trim();
    var a1, a2 = '';
    var sp2 = restTrim.indexOf(' ');
    if (sp2 < 0) a1 = restTrim; else { a1 = restTrim.substring(0, sp2); a2 = restTrim.substring(sp2 + 1).trim(); }
    var A2 = a2.toUpperCase();
    var idx = isNumber(a1) ? toInt(a1) : -1;
    var idxOk = idx >= 0 && idx < outs.length;
    var nOut = outs.length, a, n, k, who;

    if (CMD === 'GET') return stateJson(true, '');
    if (CMD === 'HELP' || CMD === '?') return helpText();
    if (CMD === 'STATUS') return statusText();

    // ----- outputs -----
    if (CMD === 'SET') {
      if (!idxOk) return stateJson(false, 'Unknown output');
      outs[idx].tEnd = 0;
      if (A2 === 'ON') setOut(idx, true); else if (A2 === 'OFF') setOut(idx, false);
      else if (A2 === 'TOGGLE') setOut(idx, !outs[idx].on);
      else return stateJson(false, 'Use ON, OFF or TOGGLE');
      return stateJson(true, '');
    }
    if (CMD === 'ALL') {
      var aa = a1.toUpperCase();
      if (aa !== 'ON' && aa !== 'OFF') return stateJson(false, 'Use ALL ON or ALL OFF');
      for (var i = 0; i < nOut; i++) { outs[i].tEnd = 0; setOut(i, aa === 'ON'); }
      return stateJson(true, '');
    }
    if (CMD === 'TIMER') {
      a = splitArgs(restTrim, 3); n = a.length;
      if (!idxOk || n < 2 || !isNumber(a[1])) return stateJson(false, 'Use TIMER <output> <seconds> ON|OFF');
      var secs = toInt(a[1]);
      if (secs <= 0) { outs[idx].tEnd = 0; return stateJson(true, 'Timer cancelled'); }
      if (secs > 7 * 24 * 3600) return stateJson(false, 'Timer can be at most 7 days');
      var act = (n > 2 ? a[2] : 'OFF').toUpperCase();
      outs[idx].tAct = act === 'ON';
      outs[idx].tEnd = millis() + secs * 1000 || 1;
      return stateJson(true, 'Timer set');
    }
    if (CMD === 'NAME') {
      if (!idxOk) return stateJson(false, 'Unknown output');
      var nm = cleanName(a2);
      if (!nm.length) return stateJson(false, 'Name is empty');
      outs[idx].name = nm; save();
      return stateJson(true, 'Renamed');
    }
    if (CMD === 'ICON') {
      if (!idxOk) return stateJson(false, 'Unknown output');
      var key = a2.toLowerCase();
      if (!validKey(key)) return stateJson(false, 'Bad icon');
      outs[idx].icon = key; save();
      return stateJson(true, '');
    }
    if (CMD === 'PIN') {
      if (!idxOk) return stateJson(false, 'Unknown output');
      if (!isNumber(a2) || !isSafePin(toInt(a2))) return stateJson(false, "That GPIO can't be used as an output");
      var p = toInt(a2);
      who = pinOwner(p, idx, -1);
      if (who.length) return stateJson(false, 'GPIO ' + p + ' is already used by ' + who);
      if (p !== outs[idx].pin) { releasePin(outs[idx].pin); outs[idx].pin = p; applyOut(idx); save(); }
      return stateJson(true, 'Pin changed');
    }
    if (CMD === 'INV') {
      if (!idxOk) return stateJson(false, 'Unknown output');
      outs[idx].inv = (a2 === '1' || A2 === 'TRUE' || A2 === 'ON');
      applyOut(idx); save();
      return stateJson(true, '');
    }
    if (CMD === 'ADD') {
      if (nOut >= MAX_OUT) return stateJson(false, 'Maximum ' + MAX_OUT + ' outputs');
      var fp = -1;
      for (k = 0; k < ADD_ORDER.length; k++) if (pinOwner(ADD_ORDER[k], -1, -1) === '') { fp = ADD_ORDER[k]; break; }
      if (fp < 0) return stateJson(false, 'No free GPIO left');
      outs.push({ name: 'Output ' + (nOut + 1), pin: fp, inv: true, on: false, icon: 'plug', tEnd: 0, tAct: false });
      applyOut(nOut); save();
      return stateJson(true, 'Added');
    }
    if (CMD === 'DEL') {
      if (!idxOk) return stateJson(false, 'Unknown output');
      releasePin(outs[idx].pin);
      outs.splice(idx, 1);
      outputDeleted(idx); save();
      return stateJson(true, 'Deleted');
    }
    if (CMD === 'MOVE') {
      if (!idxOk || !isNumber(a2)) return stateJson(false, 'Unknown output');
      var j = idx + (toInt(a2) < 0 ? -1 : 1);
      if (j < 0 || j >= nOut) return stateJson(true, '');
      var tmp = outs[idx]; outs[idx] = outs[j]; outs[j] = tmp;
      outputsSwapped(idx, j); save();
      return stateJson(true, '');
    }

    // ----- sensors -----
    if (CMD === 'SENSET') {
      a = splitArgs(restTrim, 8); n = a.length;
      if (n < 7) return stateJson(false, 'Use SENSET <k|new> <type> <kind> <pin> <pin2> <inv> <pull> [name]');
      var isNew = a[0].toLowerCase() === 'new';
      k = isNew ? sens.length : toInt(a[0]);
      if (!isNew && (!isNumber(a[0]) || k < 0 || k >= sens.length)) return stateJson(false, 'Unknown sensor');
      if (isNew && sens.length >= MAX_SEN) return stateJson(false, 'Maximum ' + MAX_SEN + ' sensors');
      var type = typeFromName(a[1]);
      if (!type) return stateJson(false, 'Unknown sensor type');
      if (type === ST_TOUCH) return stateJson(false, "Built-in touch isn't supported by this firmware. Use a TTP223 touch module (digital).");
      var kind = a[2].toLowerCase();
      if (!validKey(kind)) return stateJson(false, 'Bad sensor kind');
      if (!isNumber(a[3]) || !pinValidFor(type, toInt(a[3]), false)) return stateJson(false, 'GPIO ' + a[3] + " can't be used for this sensor");
      var pin = toInt(a[3]), pin2 = -1;
      if (type === ST_ULTRA) {
        if (!isNumber(a[4]) || !pinValidFor(type, toInt(a[4]), true) || toInt(a[4]) === pin) return stateJson(false, 'Choose a different echo pin');
        pin2 = toInt(a[4]);
      }
      who = pinOwner(pin, -1, isNew ? -1 : k);
      if (who.length) return stateJson(false, 'GPIO ' + pin + ' is already used by ' + who);
      if (pin2 >= 0) { who = pinOwner(pin2, -1, isNew ? -1 : k); if (who.length) return stateJson(false, 'GPIO ' + pin2 + ' is already used by ' + who); }
      var c;
      if (isNew) c = { name: 'Sensor ' + (k + 1), kind: '', type: 0, pin: -1, pin2: -1, inv: 0, pull: 0, ren: 0, rm: 0, rop: 0, rth: 0.5, rout: -1, ract: 0, rrev: 1, rhold: 0 };
      else { c = JSON.parse(JSON.stringify(sens[k])); releaseSensorPins(k); }
      c.type = type; c.kind = kind; c.pin = pin; c.pin2 = pin2;
      c.inv = a[5] === '1' ? 1 : 0; c.pull = a[6] === '1' ? 1 : 0;
      var snm = n >= 8 ? cleanName(a[7]) : '';
      if (snm.length) c.name = snm;
      sens[k] = c;
      setupSensor(k); save();
      return stateJson(true, isNew ? 'Sensor added' : 'Sensor saved');
    }
    if (CMD === 'SENRULE') {
      a = splitArgs(restTrim, 9);
      if (a.length < 9) return stateJson(false, 'Use SENRULE <k> <en> <metric> <op> <limit> <output> <action> <undo> <hold>');
      k = toInt(a[0]);
      if (!isNumber(a[0]) || k < 0 || k >= sens.length) return stateJson(false, 'Unknown sensor');
      var out = toInt(a[5]), en = a[1] === '1';
      if (en && (out < 0 || out >= nOut)) return stateJson(false, 'Choose an output for the automation');
      var s = sens[k];
      s.ren = en ? 1 : 0; s.rm = a[2] === '1' ? 1 : 0; s.rop = a[3] === '1' ? 1 : 0; s.rth = Math.fround(toFloat(a[4]));
      s.rout = out; s.ract = a[6] === '1' ? 1 : 0; s.rrev = a[7] === '1' ? 1 : 0; s.rhold = Math.max(0, Math.min(65535, toInt(a[8])));
      srt[k].cond = false; srt[k].falseSince = 0;
      save();
      return stateJson(true, 'Automation saved');
    }
    if (CMD === 'SENDEL') {
      k = toInt(a1);
      if (!isNumber(a1) || k < 0 || k >= sens.length) return stateJson(false, 'Unknown sensor');
      releaseSensorPins(k);
      sens.splice(k, 1); srt.splice(k, 1); save();
      return stateJson(true, 'Sensor deleted');
    }

    // ----- schedules -----
    if (CMD === 'SCHSET') {
      a = splitArgs(restTrim, 7);
      if (a.length < 7) return stateJson(false, 'Use SCHSET <k|new> <en> <output> <hour> <min> <days> <action>');
      var nw = a[0].toLowerCase() === 'new';
      k = nw ? sch.length : toInt(a[0]);
      if (!nw && (!isNumber(a[0]) || k < 0 || k >= sch.length)) return stateJson(false, 'Unknown schedule');
      if (nw && sch.length >= MAX_SCH) return stateJson(false, 'Maximum ' + MAX_SCH + ' schedules');
      var so = toInt(a[2]), h = toInt(a[3]), m = toInt(a[4]), days = toInt(a[5]);
      if (so < 0 || so >= nOut) return stateJson(false, 'Choose an output');
      if (h < 0 || h > 23 || m < 0 || m > 59) return stateJson(false, 'Bad time');
      if (days <= 0 || days > 127) return stateJson(false, 'Choose at least one day');
      sch[k] = { en: a[1] === '1' ? 1 : 0, out: so, h: h, m: m, days: days, act: a[6] === '1' ? 1 : 0 };
      save();
      return stateJson(true, timeValid() ? 'Schedule saved' : 'Schedule saved — clock not set yet');
    }
    if (CMD === 'SCHDEL') {
      k = toInt(a1);
      if (!isNumber(a1) || k < 0 || k >= sch.length) return stateJson(false, 'Unknown schedule');
      sch.splice(k, 1); save();
      return stateJson(true, 'Schedule deleted');
    }

    // ----- clock -----
    if (CMD === 'TIME') {
      a = splitArgs(restTrim, 2);
      if (a.length < 1 || !isNumber(a[0])) return stateJson(false, 'Use TIME <unix seconds> <utc offset minutes>');
      var ep = toInt(a[0]);
      if (ep > 1700000000) setEpoch(ep);
      if (a.length > 1 && isNumber(a[1])) { var tz = toInt(a[1]); if (tz >= -840 && tz <= 840 && tz !== tzMin) { tzMin = tz; save(); } }
      return stateJson(true, '');
    }

    // ----- Wi-Fi / system -----
    if (CMD === 'SCAN') return scanJson();
    if (CMD === 'WIFISSID') { pendingSsid = rest.substring(0, 32); return stateJson(true, ''); }
    if (CMD === 'WIFIPASS') { pendingPass = rest.substring(0, 64); return stateJson(true, ''); }
    if (CMD === 'WIFISAVE') {
      if (!pendingSsid.length) return stateJson(false, 'Wi-Fi name is empty');
      wifiSaved = { ssid: pendingSsid, pass: pendingPass ? '********' : '' }; save();
      restartAt = millis() + 1500;
      return stateJson(true, 'Saved. ESP32 restarts and joins ' + pendingSsid);
    }
    if (CMD === 'WIFIRESET' || (CMD === 'WIFI' && a1.toUpperCase() === 'RESET')) {
      wifiSaved = { ssid: '', pass: '' }; save();
      restartAt = millis() + 1500;
      return stateJson(true, 'Wi-Fi forgotten. ESP32 restarts as setup hotspot');
    }
    if (CMD === 'REBOOT') { restartAt = millis() + 1000; return stateJson(true, 'Restarting'); }

    // Terminal style: "<name or number> ON|OFF|TOGGLE"
    var last = line.lastIndexOf(' ');
    if (last > 0) {
      var target = line.substring(0, last).trim(), ta = line.substring(last + 1).toUpperCase();
      if (ta === 'ON' || ta === 'OFF' || ta === 'TOGGLE') {
        var ch = -1;
        if (isNumber(target) && toInt(target) >= 1 && toInt(target) <= nOut) ch = toInt(target) - 1;
        for (i = 0; i < nOut && ch < 0; i++) if (outs[i].name.toLowerCase() === target.toLowerCase()) ch = i;
        if (ch < 0) return 'Unknown output: ' + target + '\n';
        outs[ch].tEnd = 0;
        setOut(ch, ta === 'ON' ? true : ta === 'OFF' ? false : !outs[ch].on);
        return statusText();
      }
    }
    return 'Unknown command. Type HELP\n';
  }

  // ---------------- timers and schedules ----------------
  var lastKey = -1;
  function runTimersAndSchedules() {
    var now = millis();
    for (var i = 0; i < outs.length; i++) {
      if (outs[i].tEnd && now - outs[i].tEnd >= 0) { outs[i].tEnd = 0; setOut(i, outs[i].tAct, 'timer'); hooks.change(); }
    }
    var t = localTm();
    if (t) {
      var key = t.yday * 1440 + t.h * 60 + t.m;
      if (key !== lastKey) {
        lastKey = key;
        sch.forEach(function (s) {
          if (s.en && s.h === t.h && s.m === t.m && ((s.days >> t.wday) & 1)) { setOut(s.out, !!s.act, 'schedule ' + p2(s.h) + ':' + p2(s.m)); hooks.change(); }
        });
      }
    }
  }

  // ---------------- setup() / loop() ----------------
  function println(s) { hooks.serial(s + '\n', 'out'); }
  function setup() {
    t0 = performance.now(); gpio = {}; restartAt = 0; lastKey = -1;
    println('');
    println('ESP32 Smart Home firmware ' + FW_VERSION);
    println('Board: ' + boardInfo.chip + ' ' + devName + ', ' + JSON.stringify(boardInfo));
    var nv = load();
    if (nv && nv.outs) {
      outs = nv.outs.filter(function (o) { return isSafePin(o.pin); }).slice(0, MAX_OUT).map(function (o) { o.tEnd = 0; o.tAct = false; return o; });
      sens = (nv.sens || []).slice(0, MAX_SEN); sch = (nv.sch || []).slice(0, MAX_SCH);
      tzMin = nv.tz == null ? 540 : nv.tz; wifiSaved = nv.wifi || { ssid: '', pass: '' };
    } else { defaultOutputs(); sens = []; sch = []; tzMin = 540; wifiSaved = factoryWifi ? { ssid: 'HomeWiFi', pass: '********' } : { ssid: '', pass: '' }; save(); }
    srt = sens.map(newRT);
    outs.forEach(function (o, i) { applyOut(i); });
    sens.forEach(function (s, k) { setupSensor(k); });
    println("Bluetooth LE ready: '" + devName + "'");
    if (!wifiSaved.ssid) {
      println('No home Wi-Fi saved.');
      apMode = true; wifiSsid = '';
      println("Setup hotspot '" + SETUP_AP_SSID + "' (pass " + SETUP_AP_PASS + ')  http://192.168.4.1');
    } else {
      apMode = false; wifiSsid = wifiSaved.ssid;
      println('Connecting to ' + wifiSsid + '...');
      println('Connected. IP: ' + ipString());
      // configTime(): NTP answers a moment later (the phone's TIME command also sets the clock)
      setTimeout(function () { if (!timeValid() && running && !apMode) setEpoch(Date.now() / 1000); }, 1500);
    }
    hooks.serial(statusText(), 'out');
    hooks.serial(helpText(), 'out');
    running = true;
    hooks.change();
  }
  function loop() {
    if (!running) return;
    for (var k = 0; k < sens.length; k++) { readSensor(k); evalRule(k); }
    runTimersAndSchedules();
    if (restartAt && millis() > restartAt) reboot('Restart (software)');
  }
  function reboot(reason) {
    running = false; restartAt = 0;
    boardInfo.reset = reason || 'Reset button';
    hooks.trace('ESP32 restarting…', 'sys');
    Object.keys(gpio).forEach(function (p) { gpio[p].level = 0; gpio[p].mode = 'INPUT'; });
    hooks.change();
    hooks.reboot('down');
    setTimeout(function () { setup(); hooks.reboot('up'); }, 900);
  }

  // ---------------- public API for the simulator page ----------------
  window.ESP32Firmware = {
    start: function (h) { Object.assign(hooks, h || {}); setup(); setInterval(loop, 20); },
    command: function (line, via) {
      if (!running) return null;              // board is rebooting: no answer
      return handleCommand(line);
    },
    reboot: reboot,
    erase: function (keepWifi) { factoryWifi = !!keepWifi; try { localStorage.removeItem(NVS_KEY); } catch (e) {} reboot('Power on'); },
    running: function () { return running; },
    snapshot: function () { return { outs: outs, sens: sens, srt: srt, sch: sch, gpio: gpio, apMode: apMode, ssid: wifiSsid, dev: devName, time: localTm(), tz: tzMin, up: millis() }; },
    world: function (pin) { return phys(pin); },
    worldAll: function () { return world; },
    loadWorld: function (w) { if (w && typeof w === 'object') Object.keys(w).forEach(function (p) { world[p] = Object.assign(phys(+p), w[p], { ph: 0 }); }); },
    jumpToNextSchedule: function () {
      var t = localTm(); if (!t || !sch.length) return false;
      var nowMin = t.wday * 1440 + t.h * 60 + t.m, best = null;
      sch.forEach(function (s) {
        if (!s.en) return;
        for (var d = 0; d < 7; d++) if ((s.days >> d) & 1) {
          var m = d * 1440 + s.h * 60 + s.m, diff = (m - nowMin + 10080) % 10080;
          if (diff === 0) diff = 10080;
          if (best === null || diff < best) best = diff;
        }
      });
      if (best === null) return false;
      setEpoch(nowEpoch() + best * 60 - t.s - 5);   // 5 s before that minute starts
      return true;
    },
    TYPE_NAMES: TYPE_NAMES, SAFE_PINS: SAFE_PINS, IN_ONLY: IN_ONLY, ADC_PINS: ADC_PINS
  };
})();
