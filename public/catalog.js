// AT Command Tester by ClearEvo.com - catalog.js
// Copyright (C) 2026 Kasidit Yusuf
//
// This program is free software; you can redistribute it and/or modify it
// under the terms of the GNU General Public License as published by the Free
// Software Foundation; either version 2 of the License, or (at your option)
// any later version.
//
// This program is distributed in the hope that it will be useful, but WITHOUT
// ANY WARRANTY; without even the implied warranty of MERCHANTABILITY or
// FITNESS FOR A PARTICULAR PURPOSE. See the GNU General Public License for
// more details: https://www.gnu.org/licenses/old-licenses/gpl-2.0.html
// Source: https://github.com/ykasidit/web_at

// Common AT commands shown in the sidebar. Kept deliberately small and practical.
export const CATALOG = [
  { cmd: 'AT', desc: 'Attention - does the modem respond at all' },
  { cmd: 'ATI', desc: 'Identification / product info' },
  { cmd: 'ATE0', desc: 'Echo off' },
  { cmd: 'ATE1', desc: 'Echo on' },
  { cmd: 'AT+CGMI', desc: 'Manufacturer' },
  { cmd: 'AT+CGMM', desc: 'Model' },
  { cmd: 'AT+CGMR', desc: 'Firmware revision' },
  { cmd: 'AT+CGSN', desc: 'IMEI' },
  { cmd: 'AT+CIMI', desc: 'IMSI (SIM identity)' },
  { cmd: 'AT+CCID', desc: 'SIM ICCID (some modems: AT+ICCID)' },
  { cmd: 'AT+CPIN?', desc: 'SIM PIN status' },
  { cmd: 'AT+CSQ', desc: 'Signal quality (rssi,ber)' },
  { cmd: 'AT+CREG?', desc: 'Network registration (CS)' },
  { cmd: 'AT+CGREG?', desc: 'GPRS registration' },
  { cmd: 'AT+CEREG?', desc: 'LTE registration' },
  { cmd: 'AT+COPS?', desc: 'Current operator' },
  { cmd: 'AT+COPS=?', desc: 'Scan available operators (slow!)' },
  { cmd: 'AT+CBC', desc: 'Battery status' },
  { cmd: 'AT+CGDCONT?', desc: 'PDP contexts (APN list)' },
  { cmd: 'AT+CMGF=1', desc: 'SMS text mode' },
  { cmd: 'ATD0812345678;', desc: 'Voice dial (; = voice)' },
  { cmd: 'ATH', desc: 'Hang up' },
];
