/* ==========================================================================
   마음테스트 — 유형별 커스텀 SVG 일러스트
   외부 이미지 없이 인라인 SVG로만 그립니다. (결과 카드 PNG에도 그대로 사용)
   ========================================================================== */
(function (global) {
  "use strict";

  const NS = 'xmlns="http://www.w3.org/2000/svg"';

  function svg(inner, bg) {
    return (
      '<svg viewBox="0 0 200 200" ' +
      NS +
      ' role="img" aria-hidden="true" focusable="false">' +
      '<circle cx="100" cy="100" r="96" fill="' + bg + '"/>' +
      '<circle cx="45" cy="45" r="5" fill="#ffffff" opacity=".8"/>' +
      '<circle cx="160" cy="56" r="3.5" fill="#ffffff" opacity=".7"/>' +
      '<circle cx="157" cy="150" r="6" fill="#ffffff" opacity=".45"/>' +
      '<circle cx="38" cy="146" r="3.5" fill="#ffffff" opacity=".55"/>' +
      inner +
      "</svg>"
    );
  }

  /* 기본 몸통(어깨) — 머리 뒤에 깔립니다. */
  function body(skin) {
    return (
      '<path d="M50 176c0-15 22-24 50-24s50 9 50 24v6H50z" fill="' + skin + '"/>' +
      '<ellipse cx="100" cy="184" rx="46" ry="6" fill="#000" opacity=".07"/>'
    );
  }

  function head(skin, rx, ry, cy) {
    rx = rx || 53;
    ry = ry || 55;
    cy = cy || 104;
    return '<ellipse cx="100" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="' + skin + '"/>';
  }

  function cheeks(color) {
    color = color || "#FF9FB2";
    return (
      '<ellipse cx="69" cy="120" rx="9.5" ry="5.6" fill="' + color + '" opacity=".5"/>' +
      '<ellipse cx="131" cy="120" rx="9.5" ry="5.6" fill="' + color + '" opacity=".5"/>'
    );
  }

  function eyesDot(dark, cy) {
    cy = cy || 103;
    return (
      '<ellipse cx="81" cy="' + cy + '" rx="6.4" ry="7.4" fill="' + dark + '"/>' +
      '<ellipse cx="83.2" cy="' + (cy - 2.6) + '" rx="2" ry="2.2" fill="#fff"/>' +
      '<ellipse cx="119" cy="' + cy + '" rx="6.4" ry="7.4" fill="' + dark + '"/>' +
      '<ellipse cx="121.2" cy="' + (cy - 2.6) + '" rx="2" ry="2.2" fill="#fff"/>'
    );
  }

  function eyesHappy(dark, cy) {
    cy = cy || 104;
    return (
      '<path d="M73 ' + cy + 'q8-9 16 0" stroke="' + dark + '" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      '<path d="M111 ' + cy + 'q8-9 16 0" stroke="' + dark + '" stroke-width="4" fill="none" stroke-linecap="round"/>'
    );
  }

  function eyesSharp(dark, cy) {
    cy = cy || 103;
    return (
      '<ellipse cx="81" cy="' + cy + '" rx="5.8" ry="6.6" fill="' + dark + '"/>' +
      '<ellipse cx="119" cy="' + cy + '" rx="5.8" ry="6.6" fill="' + dark + '"/>' +
      '<ellipse cx="82.8" cy="' + (cy - 2.2) + '" rx="1.8" ry="2" fill="#fff"/>' +
      '<ellipse cx="120.8" cy="' + (cy - 2.2) + '" rx="1.8" ry="2" fill="#fff"/>' +
      '<path d="M69 ' + (cy - 15) + 'l19 6" stroke="' + dark + '" stroke-width="4.2" fill="none" stroke-linecap="round"/>' +
      '<path d="M131 ' + (cy - 15) + 'l-19 6" stroke="' + dark + '" stroke-width="4.2" fill="none" stroke-linecap="round"/>'
    );
  }

  function mouthSmile(dark, cy) {
    cy = cy || 121;
    return (
      '<path d="M93 ' + cy + 'q7 7 14 0" stroke="' + dark + '" stroke-width="3.2" fill="none" stroke-linecap="round"/>'
    );
  }

  function mouthOpen(dark) {
    return '<ellipse cx="100" cy="124" rx="7" ry="7.5" fill="#5C3A44"/>' +
      '<ellipse cx="100" cy="128" rx="4.2" ry="3.4" fill="#FF8FA8"/>';
  }

  function earsRound(skin, dark) {
    return (
      '<circle cx="62" cy="54" r="19" fill="' + skin + '"/>' +
      '<circle cx="138" cy="54" r="19" fill="' + skin + '"/>' +
      '<circle cx="62" cy="54" r="9.5" fill="' + dark + '" opacity=".22"/>' +
      '<circle cx="138" cy="54" r="9.5" fill="' + dark + '" opacity=".22"/>'
    );
  }

  function earsPointy(skin, dark, innerColor) {
    innerColor = innerColor || dark;
    return (
      '<path d="M63 62 52 20l34 20z" fill="' + skin + '"/>' +
      '<path d="M137 62 148 20l-34 20z" fill="' + skin + '"/>' +
      '<path d="M66 56 60 32l19 12z" fill="' + innerColor + '" opacity=".28"/>' +
      '<path d="M134 56 140 32l-19 12z" fill="' + innerColor + '" opacity=".28"/>'
    );
  }

  function earsCat(skin, pink) {
    return (
      '<path d="M62 64 50 22l36 22z" fill="' + skin + '"/>' +
      '<path d="M138 64 150 22l-36 22z" fill="' + skin + '"/>' +
      '<path d="M66 58 60 36l20 13z" fill="' + pink + '"/>' +
      '<path d="M134 58 140 36l-20 13z" fill="' + pink + '"/>'
    );
  }

  /* ---------------------------------------------------------------------- */
  const ART = {};

  /* =========================== 소비·재테크 =============================== */

  /* 1. 꼼꼼한 다람쥐 (S-P-C) */
  ART["money:SPC"] = svg(
    body("#E9B279") +
      /* 꼬리 */
      '<g fill="#D89A57"><circle cx="168" cy="116" r="30"/><circle cx="150" cy="146" r="24"/><circle cx="186" cy="144" r="15"/></g>' +
      '<circle cx="170" cy="112" r="13" fill="#EFC08A" opacity=".5"/>' +
      earsRound("#E9B279", "#8A5A2B") +
      head("#E9B279") +
      cheeks("#FF9FB2") +
      eyesDot("#7A4C22") +
      mouthSmile("#7A4C22") +
      /* 도토리 */
      '<g transform="translate(44 156) rotate(-10)">' +
      '<ellipse cx="0" cy="6" rx="15" ry="13" fill="#D89A57"/>' +
      '<path d="M-15 0q15-13 30 0z" fill="#8A5A2B"/>' +
      '<rect x="-1.5" y="-9" width="3" height="6" rx="1.5" fill="#6B4420"/>' +
      "</g>" +
      /* 반짝이 */
      '<path d="M40 78l2.4 6.4 6.4 2.4-6.4 2.4L40 95.6l-2.4-6.4-6.4-2.4 6.4-2.4z" fill="#FFC24B" opacity=".85"/>',
    "#FFF4DF"
  );

  /* 2. 현명한 부엉이 (S-P-R) */
  ART["money:SPR"] = svg(
    body("#C9B8EE") +
      '<path d="M68 52 60 24l26 16z" fill="#B7A3E6"/>' +
      '<path d="M132 52 140 24l-26 16z" fill="#B7A3E6"/>' +
      head("#C9B8EE") +
      '<ellipse cx="100" cy="112" rx="42" ry="38" fill="#EFE9FF" opacity=".75"/>' +
      /* 큰 눈 */
      '<circle cx="79" cy="103" r="18" fill="#FFFDF8"/>' +
      '<circle cx="121" cy="103" r="18" fill="#FFFDF8"/>' +
      '<circle cx="80" cy="104" r="8.4" fill="#4E3E7D"/>' +
      '<circle cx="122" cy="104" r="8.4" fill="#4E3E7D"/>' +
      '<circle cx="82.4" cy="101" r="2.6" fill="#fff"/>' +
      '<circle cx="124.4" cy="101" r="2.6" fill="#fff"/>' +
      /* 부리 */
      '<path d="M100 116l-8 8 8 7 8-7z" fill="#F2A65A"/>' +
      cheeks("#FF9FB2") +
      /* 작은 차트 메모 */
      '<rect x="122" y="148" width="30" height="26" rx="6" fill="#FFFDF8" stroke="#B7A3E6" stroke-width="2.5"/>' +
      '<rect x="128" y="160" width="4" height="8" rx="1.5" fill="#8B7BC4"/>' +
      '<rect x="135" y="156" width="4" height="12" rx="1.5" fill="#8B7BC4"/>' +
      '<rect x="142" y="152" width="4" height="16" rx="1.5" fill="#F2A65A"/>',
    "#F1ECFF"
  );

  /* 3. 저축왕 거북이 (S-I-C) */
  ART["money:SIC"] = svg(
    /* 등껍질 */
    '<path d="M32 154a68 68 0 0 1 136 0z" fill="#5FBF8B"/>' +
      '<path d="M100 92v62M60 108c9 14 13 30 13 46M140 108c-9 14-13 30-13 46M100 92c-16 0-30 6-40 16M100 92c16 0 30 6 40 16" stroke="#3F9E70" stroke-width="4" fill="none" opacity=".6"/>' +
      '<rect x="26" y="148" width="148" height="18" rx="9" fill="#4AA678"/>' +
      /* 머리 */
      head("#8FD3A8", 34, 32, 70) +
      '<ellipse cx="80" cy="86" rx="7" ry="4.4" fill="#7FD1A0" opacity=".6"/>' +
      '<ellipse cx="120" cy="86" rx="7" ry="4.4" fill="#7FD1A0" opacity=".6"/>' +
      eyesDot("#2F7D55", 68) +
      mouthSmile("#2F7D55", 88) +
      /* 잎사귀 */
      '<path d="M32 74c-10-12-8-24 4-28 8-2 14 4 14 12 0 10-10 14-18 16z" fill="#7FCB9B"/>' +
      '<path d="M32 74c0-10 4-18 12-24" stroke="#4AA678" stroke-width="2.5" fill="none" stroke-linecap="round"/>',
    "#E9F9EF"
  );

  /* 4. 꾸준한 개미 (S-I-R) */
  ART["money:SIR"] = svg(
    body("#B4765A") +
      '<path d="M78 50c-6-18-2-28 6-30" stroke="#6B4130" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      '<path d="M122 50c6-18 2-28-6-30" stroke="#6B4130" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      '<circle cx="84" cy="18" r="6" fill="#6B4130"/>' +
      '<circle cx="116" cy="18" r="6" fill="#6B4130"/>' +
      head("#B4765A") +
      cheeks("#FF9FB2") +
      eyesDot("#5A3225") +
      mouthSmile("#5A3225") +
      /* 동전 더미 */
      '<g transform="translate(44 158)">' +
      '<ellipse cx="0" cy="8" rx="18" ry="7" fill="#F3C34E"/>' +
      '<rect x="-18" y="0" width="36" height="8" fill="#F3C34E"/>' +
      '<ellipse cx="0" cy="0" rx="18" ry="7" fill="#FFD873"/>' +
      '<ellipse cx="0" cy="-8" rx="18" ry="7" fill="#FFE39B"/>' +
      '<ellipse cx="0" cy="-8" rx="9" ry="3.4" fill="#F3C34E" opacity=".7"/>' +
      "</g>" +
      '<path d="M148 60l2 5.4 5.4 2-5.4 2-2 5.4-2-5.4-5.4-2 5.4-2z" fill="#FFC24B" opacity=".9"/>',
    "#FFF0EE"
  );

  /* 5. 계획형 미식가 판다 (F-P-C) */
  ART["money:FPC"] = svg(
    body("#FFFFFF") +
      '<circle cx="60" cy="56" r="19" fill="#3A3540"/>' +
      '<circle cx="140" cy="56" r="19" fill="#3A3540"/>' +
      head("#FDFCFA") +
      /* 눈 패치 */
      '<ellipse cx="79" cy="104" rx="16" ry="18" fill="#3A3540" transform="rotate(-12 79 104)"/>' +
      '<ellipse cx="121" cy="104" rx="16" ry="18" fill="#3A3540" transform="rotate(12 121 104)"/>' +
      '<circle cx="80" cy="105" r="6" fill="#FFFDF8"/>' +
      '<circle cx="120" cy="105" r="6" fill="#FFFDF8"/>' +
      '<circle cx="81" cy="106" r="3" fill="#2B2434"/>' +
      '<circle cx="121" cy="106" r="3" fill="#2B2434"/>' +
      '<ellipse cx="100" cy="118" rx="6" ry="4.4" fill="#3A3540"/>' +
      mouthSmile("#3A3540", 128) +
      cheeks("#FFB1C1") +
      /* 그릇 */
      '<path d="M128 154a18 18 0 0 0 34 0z" fill="#F7D8A8"/>' +
      '<ellipse cx="145" cy="154" rx="17" ry="5" fill="#FFF1D6"/>' +
      '<circle cx="138" cy="150" r="3.4" fill="#E98A6B"/>' +
      '<circle cx="149" cy="148" r="3" fill="#8FBF7F"/>' +
      '<path d="M140 148l-8-10" stroke="#D8B48A" stroke-width="2.6" stroke-linecap="round"/>',
    "#F4F7F2"
  );

  /* 6. 럭셔리 공작 (F-P-R) */
  ART["money:FPR"] = svg(
    /* 꼬리 깃 fan */
    '<g>' +
      '<path d="M100 96C62 66 30 78 26 108c16 14 40 10 52-6" fill="#9AD5EF" opacity=".75"/>' +
      '<path d="M100 96c38-30 70-18 74 12-16 14-40 10-52-6" fill="#7FC6E8" opacity=".75"/>' +
      '<circle cx="52" cy="96" r="5" fill="#4FC3B4" opacity=".7"/><circle cx="148" cy="96" r="5" fill="#4FC3B4" opacity=".7"/>' +
      "</g>" +
      body("#7FC6E8") +
      /* 왕관 깃 */
      '<path d="M100 50c-4-20 2-30 0-30" stroke="#57A9CF" stroke-width="3" fill="none"/>' +
      '<path d="M86 54c-10-16-10-24-8-26" stroke="#57A9CF" stroke-width="3" fill="none"/>' +
      '<path d="M114 54c10-16 10-24 8-26" stroke="#57A9CF" stroke-width="3" fill="none"/>' +
      '<circle cx="100" cy="18" r="6" fill="#4FC3B4"/>' +
      '<circle cx="78" cy="27" r="5" fill="#4FC3B4"/>' +
      '<circle cx="122" cy="27" r="5" fill="#4FC3B4"/>' +
      head("#7FC6E8") +
      cheeks("#FF9FB2") +
      eyesDot("#2C5F82") +
      '<path d="M91 113l9 12 9-12z" fill="#F2A65A"/>' +
      mouthSmile("#2C5F82", 130) +
      /* 작은 목걸이 */
      '<path d="M76 146q24 16 48 0" stroke="#F3C34E" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      '<circle cx="100" cy="156" r="6" fill="#F3C34E"/>' +
      '<circle cx="100" cy="156" r="2.6" fill="#FFF1C9"/>',
    "#E7F4FB"
  );

  /* 7. 세일 사냥꾼 펭귄 (F-I-C) */
  ART["money:FIC"] = svg(
    body("#9FB6CE") +
      head("#9FB6CE") +
      '<ellipse cx="100" cy="116" rx="38" ry="40" fill="#FBFCFF"/>' +
      /* 눈 */
      '<circle cx="84" cy="100" r="7.4" fill="#22303F"/>' +
      '<circle cx="116" cy="100" r="7.4" fill="#22303F"/>' +
      '<circle cx="86" cy="97.5" r="2.4" fill="#fff"/>' +
      '<circle cx="118" cy="97.5" r="2.4" fill="#fff"/>' +
      /* 부리 */
      '<path d="M92 116h16l-8 12z" fill="#F5A65B"/>' +
      cheeks("#FFA3B6") +
      /* 가격표 */
      '<g transform="translate(148 150) rotate(10)">' +
      '<rect x="-20" y="-14" width="40" height="28" rx="6" fill="#FFF4C9" stroke="#F2C14E" stroke-width="3"/>' +
      '<circle cx="-12" cy="-6" r="2.6" fill="#F2C14E"/>' +
      '<path d="M-4 2h14M-4 8h9" stroke="#D9A93B" stroke-width="3" stroke-linecap="round"/>' +
      "</g>" +
      /* 지느러미 */
      '<path d="M52 118c-14 2-20 14-16 22 10 2 16-6 16-14z" fill="#8CA6C0"/>',
    "#EEF3FA"
  );

  /* 8. 즉흥 플렉스 사자 (F-I-R) */
  ART["money:FIR"] = svg(
    /* 갈기 */
    '<g fill="#E9A93F">' +
      '<circle cx="100" cy="100" r="70"/>' +
      "</g>" +
      '<g fill="#F0B855">' +
      '<circle cx="45" cy="82" r="16"/><circle cx="45" cy="118" r="16"/>' +
      '<circle cx="155" cy="82" r="16"/><circle cx="155" cy="118" r="16"/>' +
      '<circle cx="70" cy="48" r="16"/><circle cx="130" cy="48" r="16"/>' +
      "</g>" +
      body("#F7C873") +
      head("#F7C873") +
      cheeks("#FF9FB2") +
      /* 선글라스 */
      '<g>' +
      '<rect x="66" y="94" width="30" height="22" rx="9" fill="#2E2A35"/>' +
      '<rect x="104" y="94" width="30" height="22" rx="9" fill="#2E2A35"/>' +
      '<path d="M96 102h8" stroke="#2E2A35" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M72 100l8-4" stroke="#7E768C" stroke-width="2.4" stroke-linecap="round" opacity=".8"/>' +
      '<path d="M110 100l8-4" stroke="#7E768C" stroke-width="2.4" stroke-linecap="round" opacity=".8"/>' +
      "</g>" +
      mouthOpen("#4A3220") +
      /* 카드 */
      '<g transform="translate(146 154) rotate(-8)">' +
      '<rect x="-20" y="-13" width="40" height="26" rx="5" fill="#FF9E7A"/>' +
      '<rect x="-20" y="-6" width="40" height="5" fill="#FFC7B2"/>' +
      '<rect x="-15" y="3" width="14" height="3" rx="1.5" fill="#fff" opacity=".8"/>' +
      "</g>",
    "#FFF6E3"
  );

  /* =========================== 모임·직장 ================================ */

  /* 1. 분위기 캡틴 사자 (L-J-F) */
  ART["member:LJF"] = svg(
    '<g fill="#D98A2B"><circle cx="100" cy="100" r="71"/></g>' +
      '<g fill="#EDA845">' +
      '<circle cx="44" cy="80" r="17"/><circle cx="46" cy="120" r="17"/>' +
      '<circle cx="156" cy="80" r="17"/><circle cx="154" cy="120" r="17"/>' +
      '<circle cx="68" cy="46" r="17"/><circle cx="132" cy="46" r="17"/>' +
      "</g>" +
      body("#F6B95E") +
      head("#F6B95E") +
      cheeks("#FF9FB2") +
      eyesDot("#7A4A0E") +
      mouthOpen("#4A3220") +
      /* 확성기 */
      '<g transform="translate(48 152) rotate(-14)">' +
      '<path d="M-16 4l22-14v28L-16 4z" fill="#FFD05C" stroke="#E2A32E" stroke-width="2.5"/>' +
      '<rect x="-24" y="-2" width="9" height="10" rx="3" fill="#E2A32E"/>' +
      "</g>" +
      '<path d="M150 56l2.2 5.8 5.8 2-5.8 2-2.2 5.8-2.2-5.8-5.8-2 5.8-2z" fill="#FFD05C" opacity=".95"/>',
    "#FFF3DC"
  );

  /* 2. 조용한 전략가 여우 (L-J-O) */
  ART["member:LJO"] = svg(
    body("#F0A47A") +
      earsPointy("#F0A47A", "#C4693E", "#7A3E22") +
      head("#F0A47A") +
      '<path d="M100 132c-26 0-40-18-40-30 14 6 26 6 40 6s26 0 40-6c0 12-14 30-40 30z" fill="#FBD9C4" opacity=".9"/>' +
      cheeks("#FF9FB2") +
      eyesDot("#7A3E22") +
      '<path d="M97 120h6l-3 5z" fill="#7A3E22"/>' +
      mouthSmile("#8A4A26", 128) +
      /* 메모 + 펜 */
      '<rect x="120" y="146" width="32" height="30" rx="6" fill="#FFFDF8" stroke="#D9B79C" stroke-width="2.5"/>' +
      '<path d="M127 156h18M127 163h18M127 170h11" stroke="#C9A78E" stroke-width="2.4" stroke-linecap="round"/>' +
      '<path d="M152 142l14 14-4 5-14-14z" fill="#6B7BE8"/>',
    "#FFF1E9"
  );

  /* 3. 돌격대장 호랑이 (L-P-F) */
  ART["member:LPF"] = svg(
    body("#FFC670") +
      '<path d="M64 60 54 24l32 20z" fill="#FFC670"/>' +
      '<path d="M136 60 146 24l-32 20z" fill="#FFC670"/>' +
      head("#FFC670") +
      /* 줄무늬 */
      '<path d="M87 54c3 8 7 12 13 14M113 54c-3 8-7 12-13 14" stroke="#6B4A1A" stroke-width="5" fill="none" stroke-linecap="round" opacity=".85"/>' +
      '<path d="M62 96c7 2 11 5 14 9M138 96c-7 2-11 5-14 9" stroke="#6B4A1A" stroke-width="4.5" fill="none" stroke-linecap="round" opacity=".55"/>' +
      cheeks("#FFB08A") +
      eyesSharp("#4A320F") +
      '<path d="M96 120h8l-4 6z" fill="#C86A5A"/>' +
      mouthSmile("#4A320F", 130) +
      /* 번개 */
      '<path d="M146 60l-12 24h10l-8 22 20-28h-11l9-18z" fill="#FFC24B" stroke="#E2A32E" stroke-width="2.5"/>',
    "#FFF6E5"
  );

  /* 4. 과묵한 해결사 늑대 (L-P-O) */
  ART["member:LPO"] = svg(
    body("#A9B7CB") +
      earsPointy("#A9B7CB", "#5E708A", "#3F506B") +
      head("#A9B7CB") +
      '<ellipse cx="100" cy="126" rx="26" ry="18" fill="#E6ECF5" opacity=".85"/>' +
      eyesSharp("#2F3D52") +
      '<ellipse cx="100" cy="116" rx="6" ry="4.4" fill="#35455C"/>' +
      mouthSmile("#35455C", 130) +
      /* 뱃지 */
      '<g transform="translate(150 152)">' +
      '<path d="M-14-8l14-6 14 6v10c0 10-8 16-14 18-6-2-14-8-14-18z" fill="#5E708A"/>' +
      '<path d="M-5 1l4 4 9-9" stroke="#E6ECF5" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      "</g>",
    "#EEF2F8"
  );

  /* 5. 꼼꼼한 총무 벌 (S-J-F) */
  ART["member:SJF"] = svg(
    body("#FFD166") +
      '<path d="M84 52c-8-14-4-24 4-26" stroke="#8A6A12" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      '<path d="M116 52c8-14 4-24-4-26" stroke="#8A6A12" stroke-width="4" fill="none" stroke-linecap="round"/>' +
      '<circle cx="90" cy="22" r="6" fill="#8A6A12"/>' +
      '<circle cx="110" cy="22" r="6" fill="#8A6A12"/>' +
      /* 날개 */
      '<ellipse cx="54" cy="82" rx="16" ry="26" fill="#FFFDF2" opacity=".95" stroke="#E8B93F" stroke-width="2.5" transform="rotate(-22 54 82)"/>' +
      '<ellipse cx="146" cy="82" rx="16" ry="26" fill="#FFFDF2" opacity=".95" stroke="#E8B93F" stroke-width="2.5" transform="rotate(22 146 82)"/>' +
      head("#FFD166") +
      /* 몸통 줄무늬 (머리 아래쪽) */
      '<path d="M52 128q48 22 96 0" stroke="#8A6A12" stroke-width="7" fill="none" opacity=".8"/>' +
      '<path d="M60 148q40 16 80 0" stroke="#8A6A12" stroke-width="7" fill="none" opacity=".8"/>' +
      cheeks("#FF9FB2") +
      eyesDot("#6B520F") +
      mouthSmile("#6B520F") +
      /* 체크리스트 */
      '<g transform="translate(150 148)">' +
      '<rect x="-16" y="-18" width="32" height="36" rx="5" fill="#FFFDF8" stroke="#D9C071" stroke-width="2.5"/>' +
      '<path d="M-10-8l3 3 5-5" stroke="#4FA36B" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
      '<path d="M-10 4l3 3 5-5" stroke="#4FA36B" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
      '<path d="M-1-7h9M-1 5h9" stroke="#C9B78A" stroke-width="2.4" stroke-linecap="round"/>' +
      "</g>",
    "#FFF8E0"
  );

  /* 6. 듬직한 참모 부엉이 (S-J-O) */
  ART["member:SJO"] = svg(
    body("#C6B4EC") +
      '<path d="M68 50 60 22l26 16z" fill="#B3A0E3"/>' +
      '<path d="M132 50 140 22l-26 16z" fill="#B3A0E3"/>' +
      head("#C6B4EC") +
      '<ellipse cx="100" cy="112" rx="42" ry="38" fill="#F0EAFF" opacity=".7"/>' +
      '<circle cx="79" cy="102" r="17" fill="#FFFDF8"/>' +
      '<circle cx="121" cy="102" r="17" fill="#FFFDF8"/>' +
      '<circle cx="80" cy="103" r="7.6" fill="#4B3C7A"/>' +
      '<circle cx="122" cy="103" r="7.6" fill="#4B3C7A"/>' +
      '<circle cx="82.2" cy="100.4" r="2.4" fill="#fff"/>' +
      '<circle cx="124.2" cy="100.4" r="2.4" fill="#fff"/>' +
      /* 안경 */
      '<g stroke="#7E68C0" stroke-width="3" fill="none" opacity=".9">' +
      '<circle cx="79" cy="102" r="19"/><circle cx="121" cy="102" r="19"/>' +
      '<path d="M98 102h4"/>' +
      "</g>" +
      '<path d="M100 116l-7 7 7 6 7-6z" fill="#F2A65A"/>' +
      cheeks("#FF9FB2") +
      /* 서류 */
      '<rect x="126" y="148" width="28" height="26" rx="5" fill="#F7F3FF" stroke="#B3A0E3" stroke-width="2.5"/>' +
      '<path d="M132 156h16M132 163h10" stroke="#A390D8" stroke-width="2.4" stroke-linecap="round"/>',
    "#F2EEFF"
  );

  /* 7. 유연한 윤활유 돌고래 (S-P-F) */
  ART["member:SPF"] = svg(
    '<path d="M100 54c-6-14 0-24 6-26-2 10 2 16 10 18" fill="#7FC0DE"/>' +
      body("#8ECBE8") +
      head("#8ECBE8", 55, 52, 106) +
      '<ellipse cx="100" cy="128" rx="34" ry="26" fill="#E8F7FF" opacity=".8"/>' +
      eyesHappy("#28607A") +
      '<path d="M88 120q12 10 24 0" stroke="#28607A" stroke-width="3.4" fill="none" stroke-linecap="round"/>' +
      cheeks("#FF9FB2") +
      /* 물결 */
      '<path d="M32 156q10-10 20 0t20 0" stroke="#6FB9D9" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/>' +
      '<path d="M128 160q10-10 20 0t20 0" stroke="#6FB9D9" stroke-width="4" fill="none" stroke-linecap="round" opacity=".55"/>',
    "#EAF8FE"
  );

  /* 8. 마이웨이 고양이 (S-P-O) */
  ART["member:SPO"] = svg(
    body("#D9C4B4") +
      earsCat("#D9C4B4", "#F0A9B4") +
      head("#D9C4B4") +
      cheeks("#FF9FB2") +
      eyesDot("#5E4636") +
      '<path d="M94 120h12M97 127q3 3 6 0" stroke="#5E4636" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      /* 수염 */
      '<path d="M60 116l-14-4M60 124l-15 3M140 116l14-4M140 124l15 3" stroke="#8B7563" stroke-width="2.4" stroke-linecap="round" opacity=".8"/>' +
      /* 헤드폰 */
      '<path d="M56 100c0-30 20-46 44-46s44 16 44 46" stroke="#4A4458" stroke-width="7" fill="none" stroke-linecap="round"/>' +
      '<rect x="44" y="94" width="18" height="30" rx="9" fill="#4A4458"/>' +
      '<rect x="138" y="94" width="18" height="30" rx="9" fill="#4A4458"/>' +
      '<rect x="48" y="100" width="10" height="18" rx="5" fill="#7E768C"/>' +
      '<rect x="142" y="100" width="10" height="18" rx="5" fill="#7E768C"/>',
    "#FBF1EA"
  );

  /* ========================= 아이 포켓몬 8종 ============================= */
  /* 실루엣 → 명암 → 이목구비 순서로 겹쳐 그립니다.
     그라데이션 id 는 그림마다 새로 발급해 결과 화면·궁합 카드처럼
     한 화면에 여러 장이 있어도 서로 섞이지 않습니다. */

  var artSeq = 0;

  function pk(parts, bgA, bgB) {
    var u = "pk" + (++artSeq) + "_";
    function sub(s) {
      return s.replace(/\{u\}/g, u);
    }
    return (
      '<svg viewBox="0 0 200 200" ' + NS + ' role="img" aria-hidden="true" focusable="false">' +
      "<defs>" +
      '<radialGradient id="' + u + 'bg" cx=".5" cy=".35" r=".82">' +
      '<stop offset="0" stop-color="' + bgA + '"/><stop offset="1" stop-color="' + bgB + '"/>' +
      "</radialGradient>" +
      sub((parts.defs || []).join("")) +
      "</defs>" +
      '<circle cx="100" cy="100" r="97" fill="url(#' + u + 'bg)"/>' +
      '<circle cx="100" cy="100" r="97" fill="none" stroke="#ffffff" stroke-width="2.5" opacity=".55"/>' +
      '<g fill="#ffffff" opacity=".7">' +
      '<path d="M41 43l2.2 5.4 5.4 2.2-5.4 2.2-2.2 5.4-2.2-5.4-5.4-2.2 5.4-2.2z"/>' +
      '<path d="M163 62l1.6 4 4 1.6-4 1.6-1.6 4-1.6-4-4-1.6 4-1.6z" opacity=".85"/>' +
      '<circle cx="160" cy="148" r="4.4" opacity=".55"/>' +
      '<circle cx="37" cy="139" r="3" opacity=".5"/>' +
      "</g>" +
      (parts.shadow ||
        '<ellipse cx="100" cy="183" rx="50" ry="6.5" fill="#000000" opacity=".07"/>') +
      sub(parts.body) +
      "</svg>"
    );
  }

  /* 눈: 흰자 + 홍채 + 하이라이트 (반짝이는 큰 눈) */
  function eyeSclera(cx, cy, r, iris) {
    return (
      '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + r * 0.92 + '" ry="' + r + '" fill="#FFFDF8"/>' +
      '<ellipse cx="' + cx + '" cy="' + (cy + r * 0.12) + '" rx="' + r * 0.7 + '" ry="' + r * 0.84 + '" fill="' + iris + '"/>' +
      '<ellipse cx="' + cx + '" cy="' + (cy + r * 0.14) + '" rx="' + r * 0.34 + '" ry="' + r * 0.46 + '" fill="#241B26"/>' +
      '<circle cx="' + (cx - r * 0.32) + '" cy="' + (cy - r * 0.36) + '" r="' + r * 0.3 + '" fill="#FFFFFF"/>' +
      '<circle cx="' + (cx + r * 0.34) + '" cy="' + (cy + r * 0.46) + '" r="' + r * 0.15 + '" fill="#FFFFFF" opacity=".9"/>'
    );
  }

  /* 눈: 검은 눈 + 하이라이트 */
  function eyeSolid(cx, cy, rx, ry) {
    return (
      '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '" fill="#2C2129"/>' +
      '<circle cx="' + (cx - rx * 0.3) + '" cy="' + (cy - ry * 0.34) + '" r="' + rx * 0.42 + '" fill="#FFFFFF"/>' +
      '<circle cx="' + (cx + rx * 0.32) + '" cy="' + (cy + ry * 0.46) + '" r="' + rx * 0.2 + '" fill="#FFFFFF" opacity=".88"/>'
    );
  }

  /* 작은 이빨 */
  function fang(x, y, s) {
    s = s || 1;
    return (
      '<path d="M' + x + " " + y + "l" + 3 * s + " " + 6.4 * s + " " + 3 * s + " " + -6.4 * s +
      'z" fill="#FFFDF4"/>'
    );
  }

  /* -------------------------------------------------------------------- */
  /* 1. 피카츄 */
  ART["kid:pikachu"] = pk(
    {
      defs: [
        '<linearGradient id="{u}fur" x1=".2" y1="0" x2=".8" y2="1">' +
          '<stop offset="0" stop-color="#FFF27C"/><stop offset=".42" stop-color="#FFD83A"/><stop offset="1" stop-color="#EFB609"/></linearGradient>',
        '<radialGradient id="{u}cheek" cx=".36" cy=".3" r=".78">' +
          '<stop offset="0" stop-color="#FFA08A"/><stop offset="1" stop-color="#EE4035"/></radialGradient>',
        '<linearGradient id="{u}tail" x1=".1" y1="1" x2=".5" y2="0">' +
          '<stop offset="0" stop-color="#FFCE22"/><stop offset="1" stop-color="#FFF08A"/></linearGradient>'
      ],
      shadow: '<ellipse cx="100" cy="182" rx="52" ry="7" fill="#000000" opacity=".07"/>',
      body: [
        /* 번개 꼬리 */
        '<path d="M134 167L156 159L142 137L166 113L155 102L178 77" fill="none" stroke="#D9A018" stroke-width="15" stroke-linejoin="round" stroke-linecap="round"/>',
        '<path d="M134 167L156 159L142 137L166 113L155 102L178 77" fill="none" stroke="url(#{u}tail)" stroke-width="10.5" stroke-linejoin="round" stroke-linecap="round"/>',
        '<path d="M132 166L148 160" stroke="#8E6A2C" stroke-width="10.5" stroke-linecap="round"/>',
        /* 발 */
        '<ellipse cx="74" cy="175" rx="17" ry="10" fill="#F7CB1C" stroke="#C99514" stroke-width="2.8"/>',
        '<ellipse cx="126" cy="175" rx="17" ry="10" fill="#F7CB1C" stroke="#C99514" stroke-width="2.8"/>',
        /* 몸통 */
        '<path d="M100 112C80 112 63 129 62 150C61 169 78 181 100 181C122 181 139 169 138 150C137 129 120 112 100 112Z" fill="url(#{u}fur)" stroke="#C99514" stroke-width="3"/>',
        '<ellipse cx="100" cy="162" rx="23" ry="15" fill="#FFF7C4" opacity=".45"/>',
        /* 팔 */
        '<path d="M68 132C58 133 52 142 57 150C62 157 72 155 76 147Z" fill="#F7CB1C" stroke="#C99514" stroke-width="2.6"/>',
        '<path d="M132 132C142 133 148 142 143 150C138 157 128 155 124 147Z" fill="#F7CB1C" stroke="#C99514" stroke-width="2.6"/>',
        /* 귀 */
        '<path d="M63 62C56 42 47 22 37 7C54 19 72 33 84 50Z" fill="url(#{u}fur)" stroke="#C99514" stroke-width="3" stroke-linejoin="round"/>',
        '<path d="M37 7C44 18 49 29 52 39L62.4 26.6C54 19 45 12 37 7Z" fill="#3B3039"/>',
        '<path d="M137 62C144 42 153 22 163 7C146 19 128 33 116 50Z" fill="url(#{u}fur)" stroke="#C99514" stroke-width="3" stroke-linejoin="round"/>',
        '<path d="M163 7C156 18 151 29 148 39L137.6 26.6C146 19 155 12 163 7Z" fill="#3B3039"/>',
        /* 머리 */
        '<ellipse cx="100" cy="88" rx="47" ry="43" fill="url(#{u}fur)" stroke="#C99514" stroke-width="3"/>',
        '<ellipse cx="84" cy="68" rx="23" ry="11" fill="#FFF9CE" opacity=".5" transform="rotate(-14 84 68)"/>',
        /* 볼 주머니 */
        '<circle cx="67" cy="105" r="11" fill="url(#{u}cheek)"/>',
        '<circle cx="133" cy="105" r="11" fill="url(#{u}cheek)"/>',
        '<ellipse cx="64" cy="101" rx="4" ry="2.6" fill="#FFFFFF" opacity=".6" transform="rotate(-20 64 101)"/>',
        '<ellipse cx="130" cy="101" rx="4" ry="2.6" fill="#FFFFFF" opacity=".6" transform="rotate(-20 130 101)"/>',
        /* 얼굴 */
        eyeSolid(80, 84, 9.6, 10.6),
        eyeSolid(120, 84, 9.6, 10.6),
        '<path d="M96.4 94h7.2l-3.6 4.4z" fill="#3B2A20"/>',
        '<path d="M91 101C94 110 106 110 109 101Z" fill="#8A4046"/>',
        '<path d="M95 106C97 111 103 111 105 106Z" fill="#FF8FA3"/>'
      ].join("")
    },
    "#FFFADF",
    "#FFE7A2"
  );

  /* -------------------------------------------------------------------- */
  /* 2. 파이리 */
  ART["kid:charmander"] = pk(
    {
      defs: [
        '<linearGradient id="{u}fur" x1=".2" y1="0" x2=".8" y2="1">' +
          '<stop offset="0" stop-color="#FFBC84"/><stop offset=".45" stop-color="#FF9755"/><stop offset="1" stop-color="#EE7131"/></linearGradient>',
        '<linearGradient id="{u}belly" x1="0" y1="0" x2=".45" y2="1">' +
          '<stop offset="0" stop-color="#FFF3DA"/><stop offset="1" stop-color="#FFD79E"/></linearGradient>',
        '<radialGradient id="{u}glow" cx=".5" cy=".5" r=".5">' +
          '<stop offset="0" stop-color="#FFA826" stop-opacity=".5"/><stop offset="1" stop-color="#FFA826" stop-opacity="0"/></radialGradient>'
            ],
      body: [
        /* 꼬리 */
        '<path d="M78 171C56 169 36 157 33 139" fill="none" stroke="#EE7131" stroke-width="13" stroke-linecap="round"/>',
        '<path d="M78 171C56 169 36 157 33 139" fill="none" stroke="#FFAB6E" stroke-width="7" stroke-linecap="round"/>',
        /* 꼬리불꽃 */
        '<circle cx="30" cy="112" r="38" fill="url(#{u}glow)"/>',
        '<g transform="translate(30 118) rotate(-5)">',
        '<path d="M0 -34C10 -17 17 -6 17 5A17 17 0 0 1 -17 5C-17 -6 -10 -17 0 -34Z" fill="#FF5A1F"/>',
        '<path d="M-8 2C-12 -7 -8 -19 -1 -28C1 -17 9 -11 9 -1A9 9 0 0 1 -9 -1C-9 1 -7 4 -8 2Z" fill="#FF8A2B"/>',
        '<path d="M-2 -4C-4 -10 2 -18 6 -22C6 -15 11 -10 11 -3A8 8 0 0 1 -5 -3C-5 -1 -2 1 -2 -4Z" fill="#FFB62E"/>',
        '<path d="M1 -6C1 -12 4 -15 6 -17C7 -12 9 -9 9 -4A6 6 0 0 1 -3 -4C-3 -1 1 -1 1 -6Z" fill="#FFD84D"/>',
        '<path d="M2 -8C3 -12 5 -13 6 -14C7 -11 7 -8 7 -5A4 4 0 0 1 -1 -5C-1 -3 2 -4 2 -8Z" fill="#FFF4C2"/>',
        "</g>",
        /* 발 */
        '<ellipse cx="82" cy="173" rx="16" ry="11" fill="#FFA163" stroke="#C85F2A" stroke-width="2.8"/>',
        '<ellipse cx="114" cy="173" rx="16" ry="11" fill="#FFA163" stroke="#C85F2A" stroke-width="2.8"/>',
        '<path d="M75 178v3M81 179v3M87 178v3" stroke="#C85F2A" stroke-width="2" stroke-linecap="round" opacity=".65"/>',
        '<path d="M109 178v3M115 179v3M121 178v3" stroke="#C85F2A" stroke-width="2" stroke-linecap="round" opacity=".65"/>',
        /* 몸통 */
        '<path d="M96 110C75 110 61 126 61 147C61 166 76 179 96 179C116 179 131 166 131 147C131 126 117 110 96 110Z" fill="url(#{u}fur)" stroke="#C85F2A" stroke-width="3"/>',
        '<path d="M96 124C84 124 74 137 74 152C74 167 84 177 96 177C108 177 118 167 118 152C118 137 108 124 96 124Z" fill="url(#{u}belly)"/>',
        /* 팔 */
        '<path d="M64 137C53 140 50 150 56 156C62 161 72 156 75 148Z" fill="#FFA163" stroke="#C85F2A" stroke-width="2.6"/>',
        '<path d="M124 132C131 122 137 110 135 100C134 95 128 94 125 98C120 108 116 118 112 124Z" fill="#FFA163" stroke="#C85F2A" stroke-width="2.6"/>',
        '<circle cx="132" cy="97" r="7.5" fill="#FFA163" stroke="#C85F2A" stroke-width="2.6"/>',
        '<path d="M128 92l-2-5M133 91v-6M138 93l3-5" stroke="#C85F2A" stroke-width="2.2" stroke-linecap="round" opacity=".65"/>',
        /* 머리 */
        '<ellipse cx="96" cy="78" rx="42" ry="38" fill="url(#{u}fur)" stroke="#C85F2A" stroke-width="3"/>',
        '<ellipse cx="80" cy="57" rx="20" ry="9.5" fill="#FFD9B4" opacity=".55" transform="rotate(-14 80 57)"/>',
        /* 주둥이 */
        '<ellipse cx="96" cy="96" rx="28" ry="16" fill="#FFC594" opacity=".9"/>',
        '<circle cx="89" cy="88" r="1.7" fill="#C85F2A" opacity=".5"/>',
        '<circle cx="103" cy="88" r="1.7" fill="#C85F2A" opacity=".5"/>',
        '<path d="M80 97C86 106 106 106 112 97" stroke="#9A4418" stroke-width="3" fill="none" stroke-linecap="round"/>',
        fang(85, 99, 0.95),
        fang(104, 99, 0.95),
        /* 눈 */
        eyeSclera(81, 74, 9, "#3E86A8"),
        eyeSclera(111, 74, 9, "#3E86A8")
      ].join("")
    },
    "#FFF3E4",
    "#FFD9B8"
  );

  /* -------------------------------------------------------------------- */
  /* 3. 꼬부기 */
  ART["kid:squirtle"] = pk(
    {
      defs: [
        '<linearGradient id="{u}skin" x1=".2" y1="0" x2=".8" y2="1">' +
          '<stop offset="0" stop-color="#C2EBFB"/><stop offset=".5" stop-color="#96D8F2"/><stop offset="1" stop-color="#63BBDC"/></linearGradient>',
        '<linearGradient id="{u}shell" x1=".2" y1="0" x2=".8" y2="1">' +
          '<stop offset="0" stop-color="#C68B52"/><stop offset="1" stop-color="#9E6231"/></linearGradient>',
        '<linearGradient id="{u}belly" x1=".2" y1="0" x2=".6" y2="1">' +
          '<stop offset="0" stop-color="#FFF1CC"/><stop offset="1" stop-color="#F7DC9C"/></linearGradient>',
        '<radialGradient id="{u}drop" cx=".35" cy=".3" r=".7">' +
          '<stop offset="0" stop-color="#EAFBFF"/><stop offset="1" stop-color="#6FC4E8"/></radialGradient>'
      ],
      shadow: '<ellipse cx="100" cy="184" rx="58" ry="7" fill="#000000" opacity=".07"/>',
      body: [
        /* 꼬리 */
        '<path d="M150 152C168 158 178 146 171 134C166 125 155 127 155 136C155 142 161 143 164 139" fill="none" stroke="#4E93B4" stroke-width="12" stroke-linecap="round"/>',
        '<path d="M150 152C168 158 178 146 171 134C166 125 155 127 155 136C155 142 161 143 164 139" fill="none" stroke="#8DD3EE" stroke-width="7" stroke-linecap="round"/>',
        /* 등껍질 */
        '<ellipse cx="100" cy="141" rx="56" ry="41" fill="#6B3F22"/>',
        '<ellipse cx="100" cy="141" rx="49" ry="34" fill="#F3DFBE"/>',
        '<ellipse cx="100" cy="141" rx="39" ry="25" fill="url(#{u}shell)" stroke="#7C4B28" stroke-width="1.8"/>',
        '<path d="M100 114v54M62 141h76M72 122C84 132 100 135 128 122M72 160C84 150 100 147 128 160" stroke="#7C4B28" stroke-width="2.6" fill="none" opacity=".4"/>',
        '<ellipse cx="78" cy="124" rx="14" ry="6" fill="#E7B183" opacity=".3" transform="rotate(-24 78 124)"/>',
        /* 발 */
        '<ellipse cx="74" cy="173" rx="17" ry="11" fill="#8DD3EE" stroke="#4E93B4" stroke-width="2.8"/>',
        '<ellipse cx="126" cy="173" rx="17" ry="11" fill="#8DD3EE" stroke="#4E93B4" stroke-width="2.8"/>',
        /* 몸통 */
        '<path d="M100 120C81 120 67 135 67 153C67 170 81 180 100 180C119 180 133 170 133 153C133 135 119 120 100 120Z" fill="url(#{u}skin)" stroke="#4E93B4" stroke-width="3"/>',
        /* 배판(플라스트론) */
        '<path d="M100 128C88 128 79 138 79 151C79 164 88 173 100 173C112 173 121 164 121 151C121 138 112 128 100 128Z" fill="url(#{u}belly)" stroke="#E0C487" stroke-width="2"/>',
        '<path d="M100 130v41M81 144h38M81 158h38" stroke="#E0C487" stroke-width="2" fill="none"/>',
        /* 팔 */
        '<path d="M71 138C62 139 58 148 62 155C67 161 77 158 79 150Z" fill="#8DD3EE" stroke="#4E93B4" stroke-width="2.6"/>',
        '<path d="M129 138C138 139 142 148 138 155C133 161 123 158 121 150Z" fill="#8DD3EE" stroke="#4E93B4" stroke-width="2.6"/>',
        /* 머리 */
        '<ellipse cx="100" cy="79" rx="41" ry="38" fill="url(#{u}skin)" stroke="#4E93B4" stroke-width="3"/>',
        '<ellipse cx="87" cy="56" rx="19" ry="8.5" fill="#E4F8FF" opacity=".6" transform="rotate(-16 87 56)"/>',
        '<ellipse cx="100" cy="99" rx="24" ry="9" fill="#C9EEFF" opacity=".35"/>',
        /* 눈 */
        eyeSclera(82, 74, 9, "#7E4038"),
        eyeSclera(118, 74, 9, "#7E4038"),
        '<circle cx="96" cy="87" r="1.6" fill="#3C7C99" opacity=".55"/>',
        '<circle cx="104" cy="87" r="1.6" fill="#3C7C99" opacity=".55"/>',
        '<path d="M84 92C90 101 110 101 116 92" stroke="#2C5568" stroke-width="3.2" fill="none" stroke-linecap="round"/>',
        /* 물방울 */
        '<path d="M26 116c7 11 10 15 0 21-8-6-5-10 0-21z" fill="url(#{u}drop)"/>',
        '<path d="M28 128c2 3 3 5 0 7" stroke="#FFFFFF" stroke-width="2" fill="none" stroke-linecap="round" opacity=".85"/>',
        '<path d="M174 102c5 8 7 11 0 15-6-4-3-7 0-15z" fill="url(#{u}drop)" opacity=".9"/>'
      ].join("")
    },
    "#EDF9FF",
    "#C6E9F8"
  );

  /* -------------------------------------------------------------------- */
  /* 4. 이상해씨 */
  ART["kid:bulbasaur"] = pk(
    {
      defs: [
        '<linearGradient id="{u}skin" x1=".2" y1="0" x2=".8" y2="1">' +
          '<stop offset="0" stop-color="#B4E7B8"/><stop offset=".5" stop-color="#8DD49A"/><stop offset="1" stop-color="#69B87D"/></linearGradient>',
        '<linearGradient id="{u}bulb" x1=".3" y1="0" x2=".8" y2="1">' +
          '<stop offset="0" stop-color="#9BE2A6"/><stop offset=".45" stop-color="#63BC79"/><stop offset="1" stop-color="#2F7B4C"/></linearGradient>',
        '<linearGradient id="{u}leaf" x1="0" y1="1" x2=".6" y2="0">' +
          '<stop offset="0" stop-color="#4E9F63"/><stop offset="1" stop-color="#7ECB8D"/></linearGradient>'
      ],
      shadow: '<ellipse cx="104" cy="181" rx="60" ry="7" fill="#000000" opacity=".07"/>',
      body: [
        /* 뒷다리 */
        '<ellipse cx="150" cy="166" rx="15" ry="12" fill="#7CC78C" stroke="#4E8F5E" stroke-width="2.8"/>',
        '<ellipse cx="74" cy="162" rx="14" ry="11" fill="#7CC78C" stroke="#4E8F5E" stroke-width="2.8"/>',
        /* 씨앗 봉오리 (등 위) */
        '<path d="M124 48C114 38 116 22 124 16C132 26 132 38 130 48Z" fill="url(#{u}leaf)"/>',
        '<path d="M150 100C164 98 172 88 170 78C158 82 150 90 148 98Z" fill="url(#{u}leaf)"/>',
                '<ellipse cx="128" cy="78" rx="31" ry="32" fill="url(#{u}bulb)" stroke="#2F7B4C" stroke-width="3"/>',
        '<path d="M128 47C119 58 117 69 117 80C117 92 121 101 127 106M128 47C137 58 139 69 139 80C139 92 135 101 129 106" stroke="#2F7B4C" stroke-width="2.2" fill="none" opacity=".28"/>',
        '<ellipse cx="120" cy="62" rx="10" ry="12" fill="#CDF2D3" opacity=".5" transform="rotate(-22 120 62)"/>',
        /* 몸통 */
        '<path d="M60 142C60 116 80 102 112 102C148 102 164 116 164 140C164 158 144 168 112 168C84 168 60 156 60 142Z" fill="url(#{u}skin)" stroke="#4E8F5E" stroke-width="3"/>',
        /* 반점 */
        '<ellipse cx="142" cy="128" rx="9" ry="7" fill="#4E9F63" opacity=".4" transform="rotate(-18 142 128)"/>',
        '<ellipse cx="154" cy="142" rx="6.5" ry="8" fill="#4E9F63" opacity=".36" transform="rotate(12 154 142)"/>',
        '<ellipse cx="124" cy="154" rx="8" ry="6" fill="#4E9F63" opacity=".34"/>',
        '<ellipse cx="102" cy="150" rx="6" ry="5" fill="#4E9F63" opacity=".26"/>',
        '<ellipse cx="88" cy="128" rx="15" ry="9" fill="#D7F5DA" opacity=".45" transform="rotate(-18 88 128)"/>',
        /* 귀깃 */
        '<path d="M40 84C34 76 32 66 35 57C46 61 54 70 56 79Z" fill="url(#{u}skin)" stroke="#4E8F5E" stroke-width="2.8" stroke-linejoin="round"/>',
        '<path d="M82 80C85 70 90 61 97 54C101 65 99 76 94 86Z" fill="url(#{u}skin)" stroke="#4E8F5E" stroke-width="2.8" stroke-linejoin="round"/>',
        /* 머리 */
        '<path d="M29 96C29 76 42 68 64 68C86 68 99 76 99 96C99 114 86 126 64 126C42 126 29 114 29 96Z" fill="url(#{u}skin)" stroke="#4E8F5E" stroke-width="3"/>',
        '<ellipse cx="56" cy="80" rx="18" ry="8.5" fill="#D7F5DA" opacity=".5" transform="rotate(-18 56 80)"/>',
        /* 다리 */
        '<path d="M62 158C62 150 67 145 73 145C79 145 84 150 84 158V170C84 176 79 179 73 179C67 179 62 176 62 170Z" fill="url(#{u}skin)" stroke="#4E8F5E" stroke-width="2.8"/>',
        '<path d="M66 175v3M73 176v3M80 175v3" stroke="#4E8F5E" stroke-width="2.2" stroke-linecap="round" opacity=".6"/>',
        '<path d="M92 160C92 152 97 147 103 147C109 147 114 152 114 160V172C114 178 109 181 103 181C97 181 92 178 92 172Z" fill="url(#{u}skin)" stroke="#4E8F5E" stroke-width="2.8"/>',
        '<path d="M96 177v3M103 178v3M110 177v3" stroke="#4E8F5E" stroke-width="2.2" stroke-linecap="round" opacity=".6"/>',
        /* 얼굴 */
        eyeSclera(52, 94, 8.4, "#D2504A"),
        eyeSclera(78, 94, 8.4, "#D2504A"),
        '<path d="M44 106C49 115 81 115 86 106" stroke="#2F6B44" stroke-width="3" fill="none" stroke-linecap="round"/>',
        '<path d="M50 107l3.2 6 3.2-6z" fill="#FFFDF4"/>',
        '<path d="M72 107l3.2 6 3.2-6z" fill="#FFFDF4"/>'
      ].join("")
    },
    "#EEFBEF",
    "#CDEBD3"
  );

  /* -------------------------------------------------------------------- */
  /* 5. 이브이 */
  ART["kid:eevee"] = pk(
    {
      defs: [
        '<linearGradient id="{u}fur" x1=".2" y1="0" x2=".8" y2="1">' +
          '<stop offset="0" stop-color="#E2B486"/><stop offset=".5" stop-color="#C99B6C"/><stop offset="1" stop-color="#A6784B"/></linearGradient>',
        '<linearGradient id="{u}cream" x1=".2" y1="0" x2=".7" y2="1">' +
          '<stop offset="0" stop-color="#FFF9EC"/><stop offset="1" stop-color="#F2DCB8"/></linearGradient>',
        '<linearGradient id="{u}ear" x1=".2" y1="1" x2=".8" y2="0">' +
          '<stop offset="0" stop-color="#BC8D5F"/><stop offset="1" stop-color="#DCAE7E"/></linearGradient>'
      ],
      body: [
        /* 꼬리 */
        '<path d="M124 164C152 176 180 158 178 132C176 118 168 112 158 112" fill="none" stroke="#8A5F38" stroke-width="24" stroke-linecap="round"/>',
        '<path d="M124 164C152 176 180 158 178 132C176 118 168 112 158 112" fill="none" stroke="#BC8D5F" stroke-width="18" stroke-linecap="round"/>',
        '<ellipse cx="156" cy="110" rx="14" ry="11.5" fill="url(#{u}cream)" stroke="#CFA97A" stroke-width="2.6" transform="rotate(-28 156 110)"/>',
        /* 몸통 */
        '<path d="M100 118C82 118 70 134 70 152C70 170 84 181 100 181C116 181 130 170 130 152C130 134 118 118 100 118Z" fill="url(#{u}fur)" stroke="#8A5F38" stroke-width="3"/>',
        /* 앞발 (크림) */
        '<ellipse cx="85" cy="176" rx="12" ry="8" fill="url(#{u}cream)" stroke="#CFA97A" stroke-width="2.4"/>',
        '<ellipse cx="115" cy="176" rx="12" ry="8" fill="url(#{u}cream)" stroke="#CFA97A" stroke-width="2.4"/>',
        /* 귀 */
        '<path d="M62 62C54 40 48 24 44 8C60 18 78 32 88 52Z" fill="url(#{u}ear)" stroke="#8A5F38" stroke-width="3" stroke-linejoin="round"/>',
        '<path d="M53 24C60 33 66 41 70 46L76 40C70 32 62 26 53 24Z" fill="#8A5F38" opacity=".7"/>',
        '<path d="M138 62C146 40 152 24 156 8C140 18 122 32 112 52Z" fill="url(#{u}ear)" stroke="#8A5F38" stroke-width="3" stroke-linejoin="round"/>',
        '<path d="M147 24C140 33 134 41 130 46L124 40C130 32 138 26 147 24Z" fill="#8A5F38" opacity=".7"/>',
        /* 목덜미 풍성한 털 (머리 뒤) */
        '<path d="M62 124C60 112 74 106 86 110C90 100 110 100 114 110C126 106 140 112 138 124C140 130 136 136 132 138C130 146 120 150 114 145C110 152 90 152 86 145C80 150 70 146 68 138C64 136 60 130 62 124Z" fill="url(#{u}cream)" stroke="#D8B78C" stroke-width="2.6" stroke-linejoin="round"/>',
        '<path d="M78 124C74 132 76 140 80 143M100 118v30M120 124C124 132 122 140 118 143" stroke="#E2C7A0" stroke-width="2.2" fill="none" opacity=".85"/>',
        /* 머리 */
        '<ellipse cx="100" cy="84" rx="43" ry="39" fill="url(#{u}fur)" stroke="#8A5F38" stroke-width="3"/>',
        '<ellipse cx="84" cy="64" rx="20" ry="9" fill="#F0D2AE" opacity=".45" transform="rotate(-14 84 64)"/>',
        /* 얼굴 */
        eyeSolid(82, 82, 9.4, 10.4),
        eyeSolid(118, 82, 9.4, 10.4),
        '<ellipse cx="100" cy="101" rx="18" ry="11.5" fill="url(#{u}cream)" opacity=".9"/>',
        '<path d="M96 93h8l-4 4.6z" fill="#4A3220"/>',
        '<path d="M92.5 103q7.5 7 15 0" stroke="#4A3220" stroke-width="2.6" fill="none" stroke-linecap="round"/>',
        '<ellipse cx="66" cy="96" rx="7" ry="4.6" fill="#F58FA0" opacity=".32"/>',
        '<ellipse cx="134" cy="96" rx="7" ry="4.6" fill="#F58FA0" opacity=".32"/>'
      ].join("")
    },
    "#FEF6EA",
    "#F1DCC0"
  );

  /* -------------------------------------------------------------------- */
  /* 6. 잠만보 */
  ART["kid:snorlax"] = pk(
    {
      defs: [
        '<linearGradient id="{u}skin" x1=".2" y1="0" x2=".8" y2="1">' +
          '<stop offset="0" stop-color="#84AEB9"/><stop offset=".5" stop-color="#5E8A96"/><stop offset="1" stop-color="#416874"/></linearGradient>',
        '<linearGradient id="{u}cream" x1=".2" y1="0" x2=".7" y2="1">' +
          '<stop offset="0" stop-color="#FCF3E0"/><stop offset="1" stop-color="#EBD9B8"/></linearGradient>'
      ],
      shadow: '<ellipse cx="100" cy="184" rx="64" ry="7" fill="#000000" opacity=".07"/>',
      body: [
        /* 몸통 실루엣 */
        '<path d="M100 44C77 44 59 60 59 84C59 92 61 99 65 104C51 112 43 126 43 144C43 168 67 184 100 184C133 184 157 168 157 144C157 126 149 112 135 104C139 99 141 92 141 84C141 60 123 44 100 44Z" fill="url(#{u}skin)" stroke="#3A5C67" stroke-width="3"/>',
        /* 귀 */
        '<path d="M72 52C64 46 60 38 60 32C70 36 80 44 84 50Z" fill="url(#{u}skin)" stroke="#3A5C67" stroke-width="2.8" stroke-linejoin="round"/>',
        '<path d="M128 52C136 46 140 38 140 32C130 36 120 44 116 50Z" fill="url(#{u}skin)" stroke="#3A5C67" stroke-width="2.8" stroke-linejoin="round"/>',
        /* 크림 얼굴 */
        '<path d="M100 64C80 64 66 77 66 94C66 112 81 124 100 124C119 124 134 112 134 94C134 77 120 64 100 64Z" fill="url(#{u}cream)"/>',
        /* 크림 배 */
        '<ellipse cx="100" cy="152" rx="41" ry="30" fill="url(#{u}cream)"/>',
        '<ellipse cx="86" cy="143" rx="17" ry="11" fill="#FFFFFF" opacity=".35" transform="rotate(-16 86 143)"/>',
        /* 졸린 눈 */
        '<path d="M75 92q11 9 22 0" stroke="#3E5A63" stroke-width="4" fill="none" stroke-linecap="round"/>',
        '<path d="M103 92q11 9 22 0" stroke="#3E5A63" stroke-width="4" fill="none" stroke-linecap="round"/>',
        /* 입 */
        '<path d="M89 111q11 8 22 0" stroke="#3E5A63" stroke-width="3.2" fill="none" stroke-linecap="round"/>',
        '<path d="M86 108l2.8 5.6 2.8-5.6z" fill="#FFFDF4"/>',
        '<path d="M111 108l-2.8 5.6-2.8-5.6z" fill="#FFFDF4"/>',
        '<ellipse cx="70" cy="106" rx="8" ry="5" fill="#F0A091" opacity=".4"/>',
        '<ellipse cx="130" cy="106" rx="8" ry="5" fill="#F0A091" opacity=".4"/>',
        /* 팔 */
        '<path d="M57 126C47 132 45 146 53 154C60 161 70 155 70 145C70 136 64 128 59 126Z" fill="#5E8A96" stroke="#3A5C67" stroke-width="2.8"/>',
        '<path d="M143 126C153 132 155 146 147 154C140 161 130 155 130 145C130 136 136 128 141 126Z" fill="#5E8A96" stroke="#3A5C67" stroke-width="2.8"/>',
        '<path d="M50 148l6 3M52 155l6 3" stroke="#3A5C67" stroke-width="2.4" stroke-linecap="round" opacity=".55"/>',
        '<path d="M150 148l-6 3M148 155l-6 3" stroke="#3A5C67" stroke-width="2.4" stroke-linecap="round" opacity=".55"/>',
        /* 발 */
        '<ellipse cx="74" cy="173" rx="23" ry="12" fill="#5E8A96" stroke="#3A5C67" stroke-width="2.8"/>',
        '<ellipse cx="126" cy="173" rx="23" ry="12" fill="#5E8A96" stroke="#3A5C67" stroke-width="2.8"/>',
        '<path d="M67 178v4M74 179v4M81 178v4" stroke="#3A5C67" stroke-width="2.4" stroke-linecap="round" opacity=".6"/>',
        '<path d="M119 178v4M126 179v4M133 178v4" stroke="#3A5C67" stroke-width="2.4" stroke-linecap="round" opacity=".6"/>',
        /* Zzz */
        '<path d="M148 44h13l-13 13h13" stroke="#6E98A3" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/>',
        '<path d="M166 24h9l-9 9h9" stroke="#8FB5BE" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".8"/>'
      ].join("")
    },
    "#EFF6F8",
    "#D3E6EB"
  );

  /* -------------------------------------------------------------------- */
  /* 7. 푸린 */
  ART["kid:jigglypuff"] = pk(
    {
      defs: [
        '<radialGradient id="{u}skin" cx=".38" cy=".3" r=".78">' +
          '<stop offset="0" stop-color="#FFD9E8"/><stop offset=".55" stop-color="#FFB6D5"/><stop offset="1" stop-color="#EF8DB5"/></radialGradient>',
        '<radialGradient id="{u}eye" cx=".4" cy=".32" r=".75">' +
          '<stop offset="0" stop-color="#63B5B7"/><stop offset="1" stop-color="#2E7275"/></radialGradient>'
      ],
      shadow: '<ellipse cx="100" cy="181" rx="52" ry="7" fill="#000000" opacity=".07"/>',
      body: [
        /* 귀 */
        '<path d="M64 78C56 66 50 54 48 44C60 46 76 56 84 68Z" fill="url(#{u}skin)" stroke="#DE6F9C" stroke-width="2.8" stroke-linejoin="round"/>',
        '<path d="M56 54C62 58 68 63 72 67L79 60C73 54 64 53 56 54Z" fill="#E96A9B" opacity=".5"/>',
        '<path d="M136 78C144 66 150 54 152 44C140 46 124 56 116 68Z" fill="url(#{u}skin)" stroke="#DE6F9C" stroke-width="2.8" stroke-linejoin="round"/>',
        '<path d="M144 54C138 58 132 63 128 67L121 60C127 54 136 53 144 54Z" fill="#E96A9B" opacity=".5"/>',
        /* 발 */
        '<ellipse cx="82" cy="166" rx="15" ry="9.5" fill="#FFA8CC" stroke="#DE6F9C" stroke-width="2.8"/>',
        '<ellipse cx="118" cy="166" rx="15" ry="9.5" fill="#FFA8CC" stroke="#DE6F9C" stroke-width="2.8"/>',
        /* 몸 */
        '<circle cx="100" cy="110" r="54" fill="url(#{u}skin)" stroke="#DE6F9C" stroke-width="3"/>',
        '<ellipse cx="80" cy="82" rx="22" ry="13" fill="#FFFFFF" opacity=".35" transform="rotate(-20 80 82)"/>',
        /* 앞머리 말린 털 */
        '<path d="M91 62C86 46 105 38 114 48C122 56 116 69 106 67C98 65 97 56 104 55" fill="none" stroke="#DE6F9C" stroke-width="11.5" stroke-linecap="round" stroke-linejoin="round"/>',
        '<path d="M91 62C86 46 105 38 114 48C122 56 116 69 106 67C98 65 97 56 104 55" fill="none" stroke="#F79CC0" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>',
        /* 눈 */
        '<ellipse cx="79" cy="104" rx="11" ry="13.5" fill="url(#{u}eye)"/>',
        '<ellipse cx="121" cy="104" rx="11" ry="13.5" fill="url(#{u}eye)"/>',
        '<circle cx="75.5" cy="98.5" r="4.2" fill="#FFFFFF"/>',
        '<circle cx="117.5" cy="98.5" r="4.2" fill="#FFFFFF"/>',
        '<circle cx="83" cy="110" r="2.2" fill="#FFFFFF" opacity=".8"/>',
        '<circle cx="125" cy="110" r="2.2" fill="#FFFFFF" opacity=".8"/>',
        /* 볼·입 */
        '<circle cx="62" cy="122" r="9" fill="#F1628F" opacity=".3"/>',
        '<circle cx="138" cy="122" r="9" fill="#F1628F" opacity=".3"/>',
        '<path d="M93 126q7 7 14 0" stroke="#B44A73" stroke-width="3" fill="none" stroke-linecap="round"/>',
        /* 팔 */
        '<path d="M50 120C42 126 42 138 50 142C57 145 62 138 61 130C60 124 56 120 50 120Z" fill="#FFA8CC" stroke="#DE6F9C" stroke-width="2.8"/>',
        '<path d="M150 120C158 126 158 138 150 142C143 145 138 138 139 130C140 124 144 120 150 120Z" fill="#FFA8CC" stroke="#DE6F9C" stroke-width="2.8"/>',
        /* 음표 */
        '<g fill="none" stroke="#C473A0" stroke-width="3.2" stroke-linecap="round">' +
          '<path d="M158 52v20M158 52l13-4v18"/>' +
          "</g>" +
        '<circle cx="154" cy="73" r="4.6" fill="#C473A0"/>',
        '<circle cx="167" cy="67" r="4.6" fill="#C473A0"/>'
      ].join("")
    },
    "#FFF3F8",
    "#FFD6E7"
  );

  /* -------------------------------------------------------------------- */
  /* 8. 나옹 */
  ART["kid:meowth"] = pk(
    {
      defs: [
        '<linearGradient id="{u}fur" x1=".2" y1="0" x2=".8" y2="1">' +
          '<stop offset="0" stop-color="#FCF0D2"/><stop offset=".5" stop-color="#F2DFAF"/><stop offset="1" stop-color="#DDC286"/></linearGradient>',
        '<linearGradient id="{u}coin" x1=".2" y1="0" x2=".8" y2="1">' +
          '<stop offset="0" stop-color="#FFEDB0"/><stop offset=".5" stop-color="#F3C34E"/><stop offset="1" stop-color="#D49E23"/></linearGradient>'
      ],
      body: [
        /* 꼬리 */
        '<path d="M128 158C152 166 172 152 167 133C163 118 148 116 145 127" fill="none" stroke="#A98A52" stroke-width="15" stroke-linecap="round"/>',
        '<path d="M128 158C152 166 172 152 167 133C163 118 148 116 145 127" fill="none" stroke="#F2DFAF" stroke-width="10" stroke-linecap="round"/>',
        '<path d="M152 122C158 126 161 132 160 139" fill="none" stroke="#8A6A3E" stroke-width="10" stroke-linecap="round"/>',
        /* 몸통 */
        '<path d="M100 118C82 118 71 133 71 151C71 169 84 181 100 181C116 181 129 169 129 151C129 133 118 118 100 118Z" fill="url(#{u}fur)" stroke="#A98A52" stroke-width="3"/>',
        /* 팔 */
        '<path d="M74 140C66 142 62 151 66 157C71 163 80 160 82 152Z" fill="#F6E7C4" stroke="#A98A52" stroke-width="2.4"/>',
        '<path d="M126 140C134 142 138 151 134 157C129 163 120 160 118 152Z" fill="#F6E7C4" stroke="#A98A52" stroke-width="2.4"/>',
        /* 앞발 */
        '<ellipse cx="86" cy="176" rx="12" ry="8" fill="#F8ECCA" stroke="#A98A52" stroke-width="2.4"/>',
        '<ellipse cx="114" cy="176" rx="12" ry="8" fill="#F8ECCA" stroke="#A98A52" stroke-width="2.4"/>',
        /* 귀 */
        '<path d="M64 62L36 12L86 40Z" fill="url(#{u}fur)" stroke="#A98A52" stroke-width="3" stroke-linejoin="round"/>',
        '<path d="M36 12L47 32L56 23Z" fill="#3B3039"/>',
        '<path d="M136 62L164 12L114 40Z" fill="url(#{u}fur)" stroke="#A98A52" stroke-width="3" stroke-linejoin="round"/>',
        '<path d="M164 12L153 32L144 23Z" fill="#3B3039"/>',
        /* 머리 */
        '<ellipse cx="100" cy="86" rx="44" ry="40" fill="url(#{u}fur)" stroke="#A98A52" stroke-width="3"/>',
        '<ellipse cx="84" cy="68" rx="20" ry="9" fill="#FFF8E2" opacity=".55" transform="rotate(-14 84 68)"/>',
        /* 이마 금화 */
        '<ellipse cx="100" cy="62" rx="14.5" ry="10.5" fill="url(#{u}coin)" stroke="#C39A31" stroke-width="2"/>',
        '<ellipse cx="100" cy="62" rx="6.6" ry="4.6" fill="#FFF6CF" opacity=".9"/>',
        '<path d="M118 40l1.6 4 4 1.6-4 1.6-1.6 4-1.6-4-4-1.6 4-1.6z" fill="#FFE9A2"/>',
        /* 눈 */
        eyeSclera(82, 86, 8.6, "#6A4A24"),
        eyeSclera(118, 86, 8.6, "#6A4A24"),
        /* 코·입 */
        '<path d="M96.6 96h6.8l-3.4 4.2z" fill="#4A3A1E"/>',
        '<path d="M92 104q4 5 8 1.6q4 3.4 8-1.6" stroke="#4A3A1E" stroke-width="2.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
        '<path d="M89 105l2.4 5 2.4-5z" fill="#FFFDF4"/>',
        '<path d="M106 105l2.4 5 2.4-5z" fill="#FFFDF4"/>',
        /* 수염 */
        '<path d="M62 96l-17-4M62 104l-18 0M63 112l-16 5" stroke="#B99A62" stroke-width="2.4" stroke-linecap="round" opacity=".85"/>',
        '<path d="M138 96l17-4M138 104l18 0M137 112l16 5" stroke="#B99A62" stroke-width="2.4" stroke-linecap="round" opacity=".85"/>'
      ].join("")
    },
    "#FFFCF0",
    "#F7E9C6"
  );

  /* ------------------------------------------------------------------ */
  /* 이미지(사진풍 일러스트) 기반 테스트 — assets/<폴더>/<유형>.<확장자> */
  const ART_IMG = {
    bgm: { dir: "assets/bgm/", ext: "webp" },
  };

  function imgArt(testId, typeId) {
    const cfg = ART_IMG[testId];
    if (!cfg) return "";
    return (
      '<img src="' +
      cfg.dir +
      typeId +
      "." +
      cfg.ext +
      '" alt="" width="800" height="800" loading="lazy" decoding="async">'
    );
  }

  function imgSrc(testId, typeId) {
    const cfg = ART_IMG[testId];
    return cfg ? cfg.dir + typeId + "." + cfg.ext : "";
  }

  const ART_KEYS = Object.keys(ART);

  function getArt(testId, typeId) {
    if (ART_IMG[testId]) return imgArt(testId, typeId);
    const key = testId + ":" + typeId;
    if (ART[key]) return ART[key];
    // 알 수 없는 조합이면 기본 캐릭터
    return svg(
      body("#E7E2F5") +
        earsRound("#E7E2F5", "#8B7BC4") +
        head("#E7E2F5") +
        eyesDot("#5F5590") +
        mouthSmile("#5F5590"),
      "#F4F1FF"
    );
  }

  global.Art = {
    get: getArt,
    keys: ART_KEYS,
    img: imgArt,
    src: imgSrc,
    isImage: function (testId) {
      return !!ART_IMG[testId];
    },
  };
})(window);
