/* MW 팜 품평회: 젖소 주인이 작품을 한 장씩 들고 보여 줌
   글은 아래 ENTRIES에서 고치면 됨. say 한 줄 심사평, sum 설명, did 맡은 일, jobs 팀에서 맡은 일(1이면 내가 함) */
const EN = window.EN_SITE, T = (ko, en) => EN ? en : ko; // contest-en.html은 js/en.js를 먼저 부름
/* 옛 사이트 보관함(ARCHIVE) 다섯 점: 글과 그림은 js/data.js의 archive에서 가져옴 */
['shepherd', 'chicken', 'taengniji', 'xmas', 'chuncheon'].forEach((id, i) => {
  const a = CATEGORIES.archive.items[i];
  PROJECTS[id] = { cat: 'archive', title: a.title, headline: a.meta, hero: a.images[0], body: [['p', a.note], ...a.images.slice(1).map(v => ['img', v])] };
});
PROJECTS.chardesign.heroes.unshift('cd-cover.png');
/* 미니룸은 이지현이 쓴 기획과 일기 그대로. 수업 실습은 따로 한 점 */
PROJECTS.blender.body = [
  ['sub', '2009년 9월 30일 목요일 (날씨: 바람)'],
  ['p', '언니 방에서 컴퓨터로 옷 갈아입히기 게임을 하다가 거실에서 컴퓨터 의자로 놀았다. 그리고 언니 침대에 누웠다가 책상 두 번째 서랍에 숨겨둔 닌텐도 찾아서 바닥에서 했다. 책장에 있던 빅뱅 오빠들 잡지랑 스티커북도 꺼냈다. 재밌었다.'],
  ['sub', '꼭 있어야 했던 것'], ['p', '컴퓨터 책상, 컴퓨터, 그리고 빅뱅 포스터.'],
  ['sub', '만든 방향'], ['p', '2000년대를 그대로 가져왔다. 사실적이면서도 모델링한 느낌이 나게 했고, 가구 배치는 내 방을 참고했다.'],
  ['img', 'm3d-in-computer.png'], ['cap', '컴퓨터에 켜 둔 옷 갈아입히기 게임'],
  ['img', 'm3d-in-bed.png'], ['cap', '누워서 놀던 언니 침대'],
  ['img', 'm3d-in-drawer.png'], ['cap', '닌텐도를 숨겨 뒀던 서랍'],
  ['img', 'm3d-in-nintendo.png'], ['cap', '바닥에서 하던 닌텐도와 게임칩'],
  ['img', 'm3d-in-floor.png'], ['cap', '꺼내 놓은 빅뱅 잡지'],
  ['img', 'm3d-in-mp3.png'], ['cap', '책상 위 mp3, 서랍 속 마우스'],
  ['img', 'm3d-in-shelf.png'], ['cap', '만화책과 문어, 곰 인형'],
  ['img', 'm3d-in-board.png'], ['cap', '코르크보드와 2009년 달력'],
  ['h', '조명'], ['slides', ['m3d-nap.png', 'm3d-evening.png', 'm3d-morning.png']], ['cap', '낮잠, 저녁, 아침. 시간마다 빛을 다르게 했다'],
  ['sub', 'Tools'], ['p', 'Blender']];
PROJECTS.practice3d = { cat: 'design', title: '3D 수업 실습', headline: PROJECTS.blender.headline, hero: 'm3d-bear.png', body: [
  ['img', 'm3d-vase.png'], ['cap', '그리스 도자기, 그림을 입체에 입히기'], ['img', 'm3d-sink.png'], ['cap', '주방'], ['img', 'm3d-night.png'], ['cap', '욕실, 밤 조명'], ['img', 'm3d-table.png'], ['cap', '책상과 가구'], ['sub', 'Tools'], ['p', 'Blender']] };
/* 맡은 일과 기여한 점은 같은 말이라 하나로 합침. 영어 직함은 뺌 (옛 사이트 글은 그대로) */
const ROLE = {
  silhouette: [['기획', '다비드상과 도서관을 하나로 묶어, 책더미 위에 선 다비드를 떠올렸다.'], ['그림', '포토샵 브러시로 목판화처럼 거친 선과 강한 명암을 직접 그렸다.'], ['글자', '판화 느낌의 영문 글자를 조각낸 뒤 한글로 다시 짜 맞췄다.']],
  sinho: [['3D 우주', '시네마 4D로 행성들이 떠다니는 우주를 만들었다.'], ['모스부호', '한글 ‘연결’을 모스부호로 바꿔 포스터 아래에 점과 선으로 넣었다.']],
  gongmyeong: [['그래픽', '가운데에서 퍼져 나가는 물결을 그렸다. 3D 프로그램 없이 일러스트레이터만으로 입체감을 냈다.'], ['반짝임', '물결 끝마다 반짝이는 빛을 만들어 넣었다.'], ['글자', '굵고 검은 글자를 물결의 흐름에 맞춰 놓았다.']],
  seocheon: [['로고와 꽃 심볼', '은방울꽃과 아마릴리스 같은 게임 속 꽃을 단순한 심볼로 만들었다. 게임 화면과 굿즈에도 쓸 수 있다.'], ['타이틀 글자', '심볼의 곡선과 글자의 날카로운 획을 이어, 꽃밭의 생명력과 비극을 함께 담았다.'], ['책 목업', '로고와 글자가 실제 책에 들어간 모습을 만들었다.']],
  tagger: [['카드 디자인', '캐릭터 카드와 아이템 카드 5종을 만들었다. 거칠고 어두운 바탕에 화려한 틀을 둘러 저택의 분위기를 맞췄다.'], ['아이템 그림', '도끼와 검정 젤리 같은 물건은 반짝이게 표현해 어둠 속에서도 먼저 보이게 했다.'], ['글자', '으스스한 분위기에 맞는 글자를 만들어 배치했다.']],
  'x-gon': [['기획', 'DMX의 노래에 맞춰 분위기와 색을 정했다.'], ['글자', '날카로운 획의 그래피티 글자를 직접 만들고, 추임새 ‘GRRR’를 둥글게 둘렀다.'], ['포스터', '가운데 해골과 네온 색을 맞붙이고, 거친 무늬를 겹쳐 거리의 벽처럼 만들었다.']],
  'leon-pro': [['기획', '영화의 이야기를 인물의 실루엣 안에 시간 순서대로 담았다. 선글라스와 총구에는 인물 관계와 복선을 숨겼다.'], ['합성', '포토샵으로 여러 장면을 실루엣 안에 자연스럽게 겹쳤다.'], ['색과 질감', '강한 빨강과 노이즈로 1990년대 필름 영화의 느낌을 냈다.']],
  leon: [['기획', '영화의 감정을 따라 처음부터 끝까지 장면의 순서를 짰다.'], ['타이틀과 편집', '글자 안에 영상이 비치는 타이틀을 만들고, 음악의 박자에 맞춰 나오게 했다.'], ['소리', '목소리와 배경음악을 섞고, 다음 장면의 소리가 먼저 들리게 했다.']],
  olympos: [['캐릭터 디자인', '주인공 프뤽사를 디자인했다. 흰 머리와 붉은 눈, 서리 낀 로브로 겨울과 동심을 함께 담았다.'], ['전신 그림', '성격이 드러나는 표정과 자세로 대표 그림을 그렸다.'], ['소품 그림', '얼린 낙상홍 열매, 눈토끼, 낙상홍 브로치를 그렸다.']],
};
const ROLE_KO = { 'Brand Planning': '브랜드 기획', 'Logo & Symbol': '로고와 심볼', 'Brand Book & Guide': '브랜드북과 가이드', 'Poster & Web': '포스터와 웹', 'Character Analysis': '캐릭터 분석', 'Type Design': '서체 디자인', 'Poster Design': '포스터', 'Web Publishing': '웹사이트', Planning: '기획', 'Game Development': '게임 개발', 'Pixel Art': '픽셀 그림', 'Poster & Website': '포스터와 웹사이트', Presentation: '발표 자료', 'Narrative & Level Design': '이야기와 맵', 'Gameplay Programming': '프로그래밍', 'Asset Integration': '에셋 구성', 'Story & Illustration': '글과 그림', Narration: '낭독 음성', 'Character Design': '캐릭터 디자인', 'World Illustration': '세계관 그림', Webtoon: '웹툰', 'Postcard Illustration': '엽서 그림', 'Poster Figure': '포스터 속 인물', 'Mascot Illustration': '마스코트 그림', 'Planning & Presentation': '기획과 발표', 'Logo Design': '로고', 'Character & Comic': '캐릭터와 만화', 'Character Illustration': '캐릭터 그림', Storyboard: '스토리보드', Poster: '포스터', 'Book Illustration': '동화책 삽화', 'Book & Brand Design': '책과 브랜드 디자인' };
Object.entries(PROJECTS).forEach(([id, p]) => {
  const out = []; let on = '';
  (p.body || []).forEach(([t, ...v]) => {
    if (t === 'sub' || t === 'h') {
      on = /^\[ Role \]$/.test(v[0]) ? 'role' : ROLE[id] && /^\[ Contribution \]$/.test(v[0]) ? 'skip' : '';
      if (on === 'role' && ROLE[id]) { out.push([t, ...v], ...ROLE[id].map(([a, b]) => ['p', `• [ ${a} ] : ${b}`])); on = 'skip'; return; }
      if (on === 'skip') return;
    } else if (t === 'p' && on === 'skip') return;
    else if (t === 'p' && on === 'role') { if (!v[0].startsWith('•')) return; v[0] = v[0].replace(/^• \[ (.+?) \]/, (m, k) => `• [ ${ROLE_KO[k] || k} ]`); }
    out.push([t, ...v]);
  });
  if (p.body) p.body = out.filter(([t, v], i) => !(v === '[ Role ]' && (out[i + 1] || [])[0] !== 'p'));
});
/* 한국어판 작품 설명의 영어 소제목을 우리말로 (옛 사이트 글은 그대로) */
const KO_PT = {"Minimal": "적게", "Color": "색", "Fluid Metallic Texture": "흐르는 금속", "Human-Centric Symbolism": "가운데에 둔 사람", "Contrast of Light & Darkness": "빛과 어둠", "Classic & Modern": "고전과 현대", "Symbolism": "상징", "Color Strategy": "색", "Hidden Doodles": "숨은 낙서", "Confidential File": "기밀 서류", "Process as Narrative": "수사 기록 같은 과정", "Contrast of Two Types": "두 글씨의 대비", "The Victory of Intelligence": "지성의 승리", "Light of Truth": "진리의 빛", "Modern Classicism": "오늘의 고전", "Thermal Spectrum": "열상 색", "Cold to Warm": "차가움에서 따뜻함으로", "Digital Mandala": "디지털 만다라", "Resonance & Expansion": "울림과 퍼짐", "Visual Synergies through Overlapping": "겹칠수록 깊어지는 색", "Identity": "소속", "Soft Future": "부드러운 미래", "Personality": "성격", "Worldview": "세계관", "Character": "캐릭터", "Design": "디자인", "Modern Orientalism": "현대적인 서예", "Organic Typography": "식물을 닮은 글자", "Gothic Grunge Style": "거칠고 화려한 고딕", "Symbolic Object": "단서가 되는 물건", "Cold Outside, Warm Inside": "차가운 겉, 뜨거운 속", "Artistic Refinement": "정갈한 취향", "Metallic & Surreal": "비현실적인 금속", "Compositional Contrast": "멈춤과 움직임", "Raw & Aggressive Energy": "거친 에너지", "Cultural Connection": "힙합과 거리 문화", "Synesthetic Experience": "눈으로 듣는 음악", "Narrative Layering": "겹쳐 쌓은 이야기", "Symbolic Detail": "숨은 복선", "Vintage Aesthetic": "오래된 필름 느낌", "Auditory Pre-emption (J-Cut)": "소리가 먼저 (J컷)", "Typographic Identity": "이름이 곧 화면", "Dual Narrative (IL EST)": "레옹의 두 얼굴 (IL EST)", "Minimalism & Humanism": "단순함과 따뜻함", "Milestone of the Future": "미래의 발자국", "Pioneering Leadership": "앞장서는 마음", "발자국(Footprint)의 무게감": "발자국의 무게감", "No Score, No Timer": "점수도 시간제한도 없이", "Faceless War": "얼굴 없는 전쟁", "Breath, Not Music": "음악 대신 숨소리", "No Restart": "다시 하기 없음", "Player Control": "움직임", "Trigger System": "지뢰와 탈출구", "Third-Person Camera": "따라가는 카메라", "Animation & Sound": "동작과 소리", "Home : Delightful Reading": "첫 화면", "Merry Christmas · 연우의 크리스마스": "연우의 크리스마스", "Hand-drawn Warmth": "손그림의 따뜻함", "Page Colors": "쪽마다 다른 색", "Pencil & Charcoal": "연필과 목탄", "Scene + Text": "장면과 문장", "Looking Back": "돌아보는 뒷모습", "Why Rabbit": "왜 토끼인가", "Front & Back": "앞면과 뒷면", "Famous & Hidden Works": "유명한 작품과 숨은 작품", "Frosty & Pure Aesthetic": "서리처럼 맑게", "Symbolic Palette": "붉은 포인트", "Logo": "로고"};
const KO_SUB = [[/^\[ Meaning \].*/, '[ Meaning ]'], [/^\[ Motif \].*/, '왜 빅풋인가?'], [/^01 \/ König Schreibschrift.*/, '첫째, 정통 필기체'], [/^02 \/ König Druckschrift.*/, '둘째, 강박적 인쇄체'], [/^01 \/ Remodeling : /, '다시 그리기, '], [/^02 \/ Commission : /, '외주 과제, '], [/^03 \/ Original : /, '창작, '], [/^Stage (\d) \/ /, '$1단계, '], [/^\[ Character Design & 2D Illustrator \]/, '[ Character Design ]'], [/ \(Technical Highlights\)/, ''], [/^뮤지온\(Muse-On\)$/, '뮤지온']];
Object.values(PROJECTS).forEach(p => (p.body || []).forEach(b => {
  if (b[0] === 'p') b[1] = b[1].replace(/^(• \[ )(.+?)( \])/gm, (m, a, k, z) => a + (KO_PT[k] || k) + z);
  else if (b[0] === 'sub' || b[0] === 'h') KO_SUB.forEach(([a, k]) => { b[1] = b[1].replace(a, k); });
}));
/* 서체 사이트 화면 */
{ const b = PROJECTS.psyche.body, i = b.findIndex(x => x[0] === 'sub' && /Distribution/.test(x[1])); b.splice(i, 0, ['slides', ['psyche-site-1.png', 'psyche-site-2.png', 'psyche-site-3.png'].map(n => EN ? n.replace('.png', '-en.png') : n)], ['cap', '서체를 소개하고 나눠 주는 웹사이트']); }
/* 만든 사이트의 화면: 쓴 도구 바로 앞에 넣음 */
[['diinye', ['site-diinye-1.png', 'site-diinye-2.png', 'site-diinye-3.png'], '직접 만든 브랜드 웹사이트. 점을 누르면 이야기가 열린다'],
 ['seocheon', ['site-seocheon-1.png', 'site-seocheon-2.png'], '로고와 타이틀이 쓰인 팀의 게임 사이트'],
 ['sunground', ['site-sunground-1.png', 'site-sunground-2.png'], '팀원이 만든 브랜드 사이트. 직접 그린 네컷만화가 들어갔다']].forEach(([id, a, cap]) => {
  const b = PROJECTS[id].body, i = b.findIndex(x => x[0] === 'sub' && /Tools/.test(x[1])); b.splice(i < 0 ? b.length : i, 0, ['slides', a], ['cap', cap]);
});
const ENTRIES = [
  { id: 'diinye', name: '디인예', say: '먼저 와 있던 곳, 먼저 가 있을 곳', sum: '디지털인문예술전공의 브랜드. 학생과 교수님을 인터뷰해 찾은 말은 "먼저"였다. 그 말을 굵은 글자와 한 발 앞선 파란 점 하나로 줄였다.', did: '브랜드 기획, 로고, 책, 웹' },
  { id: 'dah', name: '흐르는 경계', say: '디지털과 인문의 교차점, 그 유동적인 사유', sum: '흘러내리는 금속 인물로 디자인, 인문학, 예술의 경계가 녹아 섞이는 순간을 그린 전시 포스터. 어둠 속에서 붉은 금속이 정면을 응시한다.', did: '기획, 이미지, 글자' },
  { id: 'geumsaek', name: '금색 서정', say: '지혜의 밤을 밝히는 황금빛 기록', sum: '한림대학교 일송기념도서관의 장서표. 아그리파와 이오니아 기둥을 가는 선으로 그리고, 밤하늘의 달과 구름을 곁에 두었다. 남색과 금색만으로 완성했다.', did: '그림, 글자, 구성' },
  { id: 'psyche', name: 'PSYCHE-TYPE', say: '숨겨진 내면을 활자로 기록하다', sum: '게임 <콜 오브 듀티>의 쾨니히를 분석해 그의 손글씨를 상상한 서체 두 벌, 필기체와 인쇄체를 만들었다. 포스터는 기밀 서류처럼 꾸몄고, 서체를 나눠 주는 한국어와 영어 사이트도 열었다.', did: '서체, 포스터, 웹사이트' },
  { id: 'mementorium', name: '메멘토리움', say: '떠난 이의 물건에 제자리를 찾아 준다', sum: '좋아하던 캐릭터가 떠난 방에 들어가 유품을 정리하는 픽셀 웹 게임. 물건을 어떻게 놓느냐에 따라 여섯 가지 결말로 나뉜다.', jobs: [['기획과 진행 구조', 1], ['웹 게임 개발', 1], ['픽셀 그림', 1], ['포스터', 1], ['이미지 일부', 0]] },
  { id: 'silhouette', name: '지성의 실루엣', say: '다비드상을 거친 판화로 새기다', sum: '도서관에 서 있는 다비드상을 검은 실루엣으로 줄이고, 그 위에 판화의 거친 결을 얹은 장서표. 흑과 백, 그리고 붉은 낙관 하나.', did: '기획, 그림, 글자' },
  { id: 'chok', name: '촉', say: '차가운 데이터가 온기를 입는 순간', sum: '투명하던 컴퓨터가 손끝에 닿자 색으로 물든다. 사람과 기계가 처음 만나는 감각을 불교의 말 "촉"으로 풀어낸 전시 포스터.', did: '기획, 이미지, 글자' },
  { id: 'sinho', name: '신호', say: '우주까지 닿는 말, 연결', sum: '지역의 목소리가 우주로 퍼져 나가는 풍경을 3D로 만든 전시 포스터. 아래쪽 점과 선은 한글 "연결"을 옮긴 모스부호다.', did: '3D, 부호 디자인, 구성' },
  { id: 'gongmyeong', name: '공명', say: '파동과 파동이 만나 함께 울린다', sum: '가운데에서 시작된 울림이 동심원으로 퍼져 나가는 전시 포스터. 겹치는 선도, 반짝이는 글자도 일러스트레이터만으로 그렸다.', did: '그래픽, 글자, 구성' },
  { id: 'chardesign', name: '캐릭터 디자인', say: '다시 그리고, 부탁받고, 처음부터 만들다', sum: '세 단계로 나아간 캐릭터 작업. 있던 캐릭터를 내 그림체로 다시 그리고, 기관을 위한 로봇 노아를 제안하고, 마지막으로 세계관까지 직접 만든 유즈메를 세웠다.', did: '캐릭터 디자인, 일러스트' },
  { id: 'seocheon', name: '서천일화', say: '이승도 저승도 아닌 꽃밭의 진실', sum: '한국 신화를 다시 읽은 어드벤처 게임의 로고와 타이틀. 게임 속 꽃을 단순한 기호로 바꾸고, 글자 끝은 꽃가지처럼 날카롭게 뻗게 했다.', jobs: [['로고와 꽃 심볼', 1], ['타이틀 글자', 1], ['책 목업', 1]] },
  { id: 'tagger', name: 'You are a tagger', say: '잔혹한 동화, 오싹한 영혼 술래잡기', sum: '레드벨벳의 <피카부> 뮤직비디오를 추리 보드게임으로 옮긴 작업. 거친 검은 바탕에 화려한 액자를 둘러 저택의 분위기를 카드에 담았다.', jobs: [['캐릭터 카드', 1], ['아이템 카드 5종', 1], ['글자 디자인', 1]] },
  { id: 'i-like', name: 'I LIKE', say: '차가운 금속 속에 숨은 뜨거운 영혼', sum: '까칠하지만 예술을 사랑하는 징징이를 크롬 조각으로 만든 포스터. 차가운 겉과 뜨거운 속을 금속의 빛으로 보여 준다.', did: '3D, 글자, 구성' },
  { id: 'x-gon', name: "X Gon' Give It To Ya", say: '가사를 벽에 갈긴 포스터', sum: 'DMX의 노래에서 출발한 타이포그래피 포스터. 거친 가사의 힘을 그래피티 글자와 노이즈로 옮겼다.', did: '글자 제작, 포스터' },
  { id: 'leon-pro', name: '레옹', say: '한 사람의 옆얼굴에 담은 고독과 만남과 이별', sum: '영화 <레옹>의 이야기를 한 인물의 실루엣 안에 시간 순서대로 쌓은 포스터. 선글라스와 총구가 두 사람의 관계를 말없이 알려 준다.', did: '기획, 포스터' },
  { id: 'leon', name: '레옹 타이틀 영상', say: '이름이 곧 삶이 된다', sum: '영화 <레옹>을 위해 새로 만든 타이틀 시퀀스. 글자 안으로 장면이 흐르고, 음악의 박자에 맞춰 이름이 나타난다.', did: '기획, 모션, 편집' },
  { id: 'dfoo', name: '디푸', say: '큰 발자국으로 미래를 여는 개척자', sum: '빅풋에서 태어난 전공 캐릭터 제안. 몸은 최대한 단순하게, 발은 최대한 크게 그렸다. 한 걸음이 길이 되도록.', did: '캐릭터, 굿즈 디자인' },
  { id: 'blender', name: '2009년 언니의 방', say: '언니 방에서 게임하며 놀던 날', sum: '컴퓨터로 옷 갈아입히기 게임을 하고, 숨겨 둔 닌텐도를 찾아내던 하루. 어릴 때 놀던 언니 방을 3D로 되살렸다.', did: '모델링, 질감, 조명' },
  { id: 'pnr', name: 'POINT OF NO RETURN', say: '전쟁이 끝난 뒤에도 돌아오지 못한 사람', sum: '총을 쏘는 재미 대신 전쟁 뒤의 공허를 걷는 3D 게임. 집으로 가는 길을 익숙하면서도 낯선 꿈처럼 만들었다.', did: '이야기, 맵, 프로그래밍' },
  { id: 'webbook', name: '연우의 대모험', say: '언제 어디서든 펼치는 작은 동화책', sum: '직접 쓰고 그린 동화를 웹에서 읽을 수 있게 만들었다. 책장을 넘기고, 낭독을 듣고, 크리스마스에는 특별한 쪽이 열린다.', did: '글, 그림, 웹사이트' },
  { id: 'cheonsang', name: '천상재판', say: '지옥이 가득 차 하늘에서 재판을 연다', sum: '불교의 지옥 이야기를 새로 쓴 웹툰. 학교폭력 가해자였던 아이가 다섯 대왕 앞에 선다.', jobs: [['주인공과 변호사', 1], ['다섯 대왕', 1], ['세계관 그림', 1], ['웹툰 한 컷', 1]] },
  { id: 'chungo', name: '청오, 춘천을 담다', say: '문필가 차상찬의 글 속 장면', sum: '차상찬이 남긴 글을 엽서로 옮긴 작업. 연필과 목탄으로 그린 듯한 흑백 그림에 그 장면의 문장을 함께 실었다.', jobs: [['엽서 그림 일곱 장', 1], ['포스터 속 뒷모습', 1], ['포스터 구성', 0], ['카드뉴스와 사이트', 0]] },
  { id: 'dripbag', name: '김유정 문학커피', say: '소설 속 옥토끼가 커피를 내린다', sum: '김유정의 소설 다섯 편을 담은 드립백 커피. 소설의 가장 중요한 장면마다 사람 대신 토끼가 서 있다.', jobs: [['토끼 마스코트', 1], ['앞면 5종의 토끼 그림', 1], ['발표 자료', 1], ['배경과 뒷면', 0]] },
  { id: 'olympos', name: '올림포스의 눈과 동심의 여신', say: '아이들의 웃음소리를 사랑하는 여신', sum: '눈의 여신 프뤽사를 만든 작업. 흰 머리와 붉은 눈, 서리 낀 옷으로 겨울과 동심을 한 사람 안에 담았다.', jobs: [['캐릭터 디자인', 1], ['전신 그림', 1], ['소품 그림', 1]] },
  { id: 'sunground', name: '땅볕', say: '햇볕이 닿은 땅의 온기', sum: '일상의 빈 곳에 스며드는 인테리어 브랜드. 로고와 색을 정하고, 브랜드 캐릭터 땅콩이의 첫 만남을 네컷만화로 그렸다.', jobs: [['로고와 색', 1], ['캐릭터 땅콩이', 1], ['네컷만화', 1], ['웹사이트와 포스터', 0]] },
  { id: 'reader', name: '어쩌다 발견한 독자', say: '버려진 엑스트라에게 독자가 나타났다', sum: '드라마 <어쩌다 발견한 하루>의 뒤를 상상한 스핀오프 기획. 이야기가 끝난 세계에 남겨진 인물들의 다음을 그렸다.', jobs: [['발표 자료', 1], ['주연 세 명 그림', 1], ['9화부터 16화 스토리보드', 1], ['포스터', 1]] },
  { id: 'winter', name: '겨울등의 비밀', say: '내 불빛을 나누어 주는 아이', sum: '끝없이 눈이 내리는 마을의 동화책과, 수익을 아이들에게 기부하는 동화 브랜드를 함께 기획했다. 삽화는 Gemini로 만들고 그림체를 맞춰 다듬었다.', jobs: [['표지와 삽화', 1], ['책 편집과 로고', 1], ['발표 자료', 1], ['동화 글, 영상, 굿즈', 0]] },
  { id: 'supporters', name: '박물관 서포터즈', say: '예술과 사람을 잇는 주황색 선', sum: '한림대학교 박물관에서 일하며 만든 전시 포스터와 홍보물. 주황색 선 하나가 작품과 작품 사이를 지나간다.', did: '포스터, 홍보물' },
  { id: 'researcher', name: '박물관 캐릭터 뮤지온', say: '유물 두 점에서 태어난 캐릭터', sum: '한림대학교 박물관 보조연구원으로 만든 캐릭터. 오리모양토기와 향로 박산로가 파란 새 가족이 되었다.', did: '캐릭터, 교육 활동지' },
  { id: 'gyeop', name: '겹', say: '이야기가 별의 자리에 놓이다', sum: '한국의 옛 이야기와 유물을 별자리처럼 잇고, 그 가운데에 세계를 품은 천문도를 둔 전시 포스터. 지역과 세계가 한 하늘 아래 겹친다.', did: '기획, 이미지 연출, 구성' },
  { id: 'donghae', name: '동해사경', say: '동해의 네 가지 풍경', sum: '해, 청룡, 물결, 붉은 매화. 동해시의 상징 네 가지를 민화처럼 네 단으로 쌓은 장서표.', did: '기획, 이미지 연출, 글자' },
  { id: 'practice3d', name: '3D 수업 실습', say: '곰부터 도자기, 욕실까지', sum: '수업 시간에 하나씩 만들어 본 3D 모음. 캐릭터와 소품을 만들고, 그림을 입히고, 조명을 놓는 법을 익혔다.', did: '모델링, 질감, 조명' },
  { id: 'shepherd', name: '양치기 소년', say: '어른이 되어 다시 읽는 거짓말', sum: '옛 우화를 어른을 위한 이야기로 다시 풀어낸 동화책. 가상의 출판사 마녀책방의 로고와 표지, 내지까지 한 권으로 꾸몄다.', did: '표지, 내지, 로고, 목업' },
  { id: 'chicken', name: 'Chicken on the Road', say: '닭은 왜 길을 건넜을까', sum: '도로를 건너는 닭과 달려오는 트럭, 그다음 장면을 이어 그린 단편 만화.', did: '이야기, 그림' },
  { id: 'taengniji', name: '한림 택리지', say: '그림으로 걷는 한림대학교', sum: '한림대학교 곳곳의 장소와 이야기를 한 장에 담은 캠퍼스 그림.', jobs: [['그림 채색', 1], ['자료 조사', 1], ['선화', 0]] },
  { id: 'xmas', name: '소소한 크리스마스', say: '동상이 말을 걸어온 크리스마스', sum: '학교 동상이 움직인다는 괴담에서 시작한 크리스마스 이야기의 포스터.', jobs: [['포스터 그림', 1], ['제목 글자', 1]] },
  { id: 'chuncheon', name: '마음을 모아, 춘천', say: '회색 도시에 기억으로 색을 칠하다', sum: '색을 잃어 가는 춘천에 시민들의 행복한 기억을 돌려주는 공공미술 기획. 발표 자료 전체를 디자인했다.', jobs: [['발표 자료 디자인', 1], ['캐릭터와 발표', 0]] },
].filter(f => PROJECTS[f.id]);
/* 목업: 원본 바로 다음 그림으로 나옴. 만드는 법은 _draft/mock/mock.py (실제 파일은 images/*.webp) */
const MOCK = {
  diinye: [['mock-diinye-poster.png', '전시장 벽에 걸린 포스터 목업'], ['mock-diinye-book.png', '브랜드북 목업']],
  dah: [['mock-dah.png', '전시장에 걸린 포스터 목업']],
  geumsaek: [['mock-geumsaek.png', '도서관 액자 목업'], ['mock-geumsaek-book.png', '책에 붙인 장서표 목업']],
  psyche: [['mock-psyche.png', '수사 책상에 놓인 포스터 목업']],
  'i-like': [['mock-i-like.png', '밤거리에 붙은 포스터 목업']],
  tagger: [['mock-tagger.png', '실물 카드 목업']],
  seocheon: [['mock-seocheon.png', '금박 책과 심볼 카드 목업']],
  olympos: [['mock-olympos.png', '눈 내린 신전에 걸린 포스터 목업']]
};

const LINK = { 'Visit Exhibition': '전시 보기', 'Visit Contest': '공모전 보기', 'View Game Guide': '게임 설명서', 'Visit Game Site': '게임 사이트', 'View Trivia': '뒷이야기', 'Visit Typeface Site (KR)': '서체 사이트', 'Visit Typeface Site (EN)': '서체 사이트 영문', 'Read the Book': '동화책 읽기', 'View Postcard Set': '엽서 모두 보기', 'Visit Brand Site': '브랜드 사이트', 'Brand Website': '브랜드 사이트', 'Play Game': '게임 하기', 'Game Website': '게임 소개', 'View Details': '작업 과정' };
const shots = id => {
  const p = PROJECTS[id], a = [...(p.heroes || (p.hero ? [p.hero] : []))];
  if (MOCK[id]) a.splice(1, 0, ...MOCK[id].map(m => m[0]));
  p.body.forEach(([t, v]) => { if (t === 'img') a.push(v); if (t === 'slides' || t === 'imgs') a.push(...v); });
  if (!p.hero && !p.heroes && !p.video && ITEM[id] && ITEM[id].thumb) a.unshift(ITEM[id].thumb);
  return [...new Set(a)];
};
const MAIN = { seocheon: 'a7652d_9430dbc254204d90a2b1134870096aa2~mv2.png', olympos: 'a7652d_dc4504ffe1574174897ac6df33cd01f1~mv2.png', dripbag: 'drip-1.png', researcher: 'museon-duck.png', tagger: 'a7652d_e177e3d76ace4976a0700395c0eb5792~mv2.png' };
const mainOf = id => MAIN[id] || shots(id)[0] || ITEM[id].thumb;
const HEAD = { Role: '맡은 일', Meaning: '뜻', 'Design Concept': '디자인 의도', Contribution: '기여한 점', Project: '작업', Target: '읽을 사람', Story: '이야기', Characters: '인물', 'Site Structure': '사이트 구성', 'Package Design': '패키지 디자인', Postcards: '엽서', Logline: '한 줄 줄거리', Narrative: '서사', 'Character Design': '캐릭터 디자인', 'Graphic Design': '그래픽 디자인', Typeface: '서체', Storytelling: '이야기', 'Design Intent': '디자인 의도', 'How to Play': '노는 법', 'Key Features': '특징', World: '세계관', Webtoon: '웹툰', Synopsis: '줄거리', 'Story Structure': '이야기 구조', Storyboard: '스토리보드', Poster: '포스터', Brand: '브랜드', Concept: '콘셉트', 'Brand Book': '브랜드 책', Process: '과정', Lighting: '조명', Game: '게임', 'Logo &amp; Symbol': '로고와 심볼', 'Five Trials': '다섯 번의 재판', 'Character Goods': '굿즈', Distribution: '배포', 'Story Pages': '동화 장면', 'AI Production Process': 'AI 제작 과정', 'Production &amp; Marketing': '제작과 홍보', Exercises: '연습 작업', 'Death Message': '죽음의 문구', 'Visual Narrative': '화면 속 이야기', 'Card Deck Design': '카드 디자인' };
const clean = s => esc(s.replace(/^[※\s]*[\[<]\s*/, '').replace(/\s*[\]>]\s*$/, '').replace(/\s*\]\s*:?\s*/, ' '));
const para = s => s.split('\n').map(l => { const m = l.match(/^[•\s]*\[\s*(.+?)\s*\]\s*[|:]?\s*(.*)$/); return m ? `<p class="pt"><b>${esc(m[1])}</b>${esc(m[2])}</p>` : `<p>${esc(l.replace(/^•\s*/, ''))}</p>`; }).join('');
if (EN) { // 글만 영어로 바꾸고 그림은 원래 순서대로 씀
  ENTRIES.forEach(f => {
    const e = EN.works[f.id], p = PROJECTS[f.id], q = (p.body || []).filter(b => /^(img|imgs|slides)$/.test(b[0]));
    f.team = !!f.jobs; Object.assign(f, { name: e.name, say: e.say, sum: e.sum, did: e.did, jobs: null });
    p.body = e.body.flatMap(([t, v, n]) => t === '~' ? q.splice(0, n || 1).flatMap(b => [b, ['cap', v]]) : [[t, v]]);
  });
  Object.values(MOCK).flat().forEach(m => { m[1] = EN.mock[m[0]]; });
}


const N = ENTRIES.length, IDX = Object.fromEntries(ENTRIES.map((f, i) => [f.id, i]));
const pic = n => `images/farm/${n}.webp?3`;
const RIB = { 최우수상: 'red', 우수상: 'blue', 장려상: 'yellow' };
const win = id => BIO.awards.find(a => a.link === id);
const stage = $('#stage'), load = $('#load'), face = $('#face'), card = $('#card'), over = $('#over');
let at = -1, box = null, moving = [], run = 0;

/* ---------- 자리 잡기: 모두 무대 높이 S에 맞춰 커지고 작아짐 ---------- */
const tall = () => innerWidth <= innerHeight;
function frame(ratio) {
  const W = innerWidth, H = innerHeight, t = tall(), S = t ? H * .565 : H, top = t ? H * .055 : 0, cx = t ? W / 2 : W * .34;
  const maxW = t ? W * .8 : W * .5, maxH = S * .615;
  let h = maxH, w = h * ratio; if (w > maxW) { w = maxW; h = w / ratio; }
  return { S, top, cx, w, h, x: cx - w / 2, y: top + S * .252 };
}
function place(ratio) {
  const b = box = frame(ratio || (box && box.ratio) || .707); b.ratio = ratio || b.w / b.h;
  stage.style.setProperty('--s', b.S + 'px');
  stage.style.setProperty('--cx', b.cx + 'px'); stage.style.setProperty('--top', b.top + 'px');
  const c = load.querySelector('.work:last-child'); if (c) { fit(c, b); c.classList.toggle('wide', !tall() && b.x + b.w + b.S * .15 > innerWidth * .66); }
}
const fit = (c, b) => Object.assign(c.style, { left: b.x + 'px', top: b.y + 'px', width: b.w + 'px', height: b.h + 'px' });

/* ---------- 고양이가 작품을 끌고 감 ---------- */
const CATS = [['cheese-walk', -1, .2], ['heung-run', -1, .25], ['kkam-run', 1, .27]]; // 그림, 원래 보는 쪽, 크기
const hop = (from, to, n, tilt = 1.6) => Array.from({ length: n + 1 }, (_, i) => ({ transform: `translate(${from + (to - from) * i / n}px, ${i === n ? 0 : i % 2 ? -7 : 0}px) rotate(${i === n ? 0 : i % 2 ? tilt : -tilt}deg)`, easing: 'step-end' }));
const cat = (i, d) => { const [n, dir, s] = CATS[i % 3], im = new Image(); im.src = pic(n); im.alt = ''; im.className = 'cat'; im.style.width = box.S * s + 'px'; im.style.setProperty('--f', dir * -d); im.style[d > 0 ? 'right' : 'left'] = '88%'; return im; };
const stop = () => { moving.forEach(a => a.finish()); moving = []; };
const go = (el, frames, ms, delay = 0) => { const a = el.animate(frames, { duration: ms, delay, fill: 'both' }); moving.push(a); return a.finished.catch(() => {}); };

function make(f) {
  const c = document.createElement('div'), p = PROJECTS[f.id], a = win(f.id), src = img(p.video ? p.poster : mainOf(f.id));
  c.className = 'work';
  c.innerHTML = `<button type="button" class="art" aria-label="${esc(f.name)} ${p.video ? T('영상 보기', 'play video') : T('크게 보기', 'enlarge')}"><img src="${src}" alt="${esc(f.name)}" draggable="false">${p.video ? `<span class="play">${T('영상 보기', 'Play video')}</span>` : ''}</button>
    <img class="grip l" src="${pic('grip-l')}" alt="" draggable="false"><img class="grip r" src="${pic('grip-r')}" alt="" draggable="false">
    ${a ? `<div class="rib" aria-hidden="true"><img src="${pic('rib-' + RIB[a.prize])}" alt="" draggable="false"><span>${EN ? EN.prize[a.prize][1] : a.prize.replace('최우수상', '최우수')}</span></div>` : ''}`;
  c.querySelector('.art').onclick = () => p.video ? openOver(`<div class="view"><button type="button" class="x">${T('닫기', 'Close')}</button><video src="${p.video}" poster="${src}" controls autoplay playsinline></video></div>`, f.name) : viewer(shots(f.id), f.name, shots(f.id).indexOf(mainOf(f.id)));
  return c;
}
const ready = i => i.complete && i.naturalWidth ? Promise.resolve() : new Promise(r => { i.onload = i.onerror = r; });

async function show(i) {
  if (i === at) return;
  if ($('.lang')) $('.lang').hash = ENTRIES[i].id;
  const me = ++run, f = ENTRIES[i], d = at < 0 ? 1 : (i - at + N) % N <= N / 2 ? 1 : -1, first = at < 0;
  at = i; document.title = `${f.name} | ${T('MW 팜 품평회', 'MW Farm Show')}`; $('#cnt').textContent = `${i + 1} / ${N}`;
  const c = make(f), im = c.querySelector('.art img');
  await ready(im); if (me !== run) return;
  stop(); [...load.children].slice(0, -1).forEach(o => o.remove());
  const old = load.lastElementChild; 
  load.append(c); place(im.naturalWidth / im.naturalHeight || .707);
  fill(f);
  [i + 1, i + 2, i - 1].forEach(j => { const g = ENTRIES[(j + N) % N]; new Image().src = img(PROJECTS[g.id].video ? PROJECTS[g.id].poster : mainOf(g.id)); });
  if (still || first) { stage.classList.remove('free'); if (old) old.remove(); return; }
  stage.classList.add('free'); // 두 손이 비는 동안은 차렷
  if (old) {
    old.inert = true; old.classList.add('gone'); old.append(cat(i, d));
    go(old, hop(0, -d * (innerWidth * .75 + old.offsetWidth), 13), 720).then(() => old.remove());
  }
  const k = cat(i + 1, d); c.classList.add('come'); c.append(k);
  await go(c, hop(d * innerWidth, 0, 14), 820, 240);
  c.classList.remove('come'); if (me !== run) return k.remove(); stage.classList.remove('free');
  await go(k, hop(0, -d * innerWidth, 12, 4).map(q => ({ ...q, transform: q.transform + ` scaleX(${k.style.getPropertyValue('--f')})` })), 700); k.remove();
}

/* ---------- 심사표 ---------- */
function fill(f) {
  const p = PROJECTS[f.id], a = win(f.id), n = shots(f.id).length, y = yearOf(f.id).replace('-1', T('년 1학기', ', spring semester')).replace('-2', T('년 2학기', ', fall semester'));
  const did = f.jobs ? f.jobs.filter(j => j[1]).map(j => j[0]).join(', ') : f.did;
  card.innerHTML = `<h2>${esc(f.name)}</h2>
    <p class="say">${esc(f.say)}</p>
    ${a ? `<p class="won ${RIB[a.prize]}">${esc(EN ? EN.awards[f.id] : a.title)} <b>${EN ? EN.prize[a.prize][0] : a.prize}</b></p>` : ''}
    <p class="did"><span>${[y && (EN || /년/.test(y) ? y : y + '년'), f.jobs || f.team ? T('팀 작업', 'team project') : /^(supporters|researcher)$/.test(f.id) ? '' : T('개인 작업', 'solo project')].filter(Boolean).join(', ')}</span>${f.jobs ? '맡은 일은 ' : f.team ? 'My part: ' : ''}${esc(did)}</p>
    <div class="acts"><button type="button" class="main" data-read="${f.id}">${T('작품 설명 읽기', 'Read about it')}</button>${n > 1 ? `<button type="button" data-shot="${f.id}">${T(`그림 ${n}장`, `${n} images`)}</button>` : ''}${(p.links || []).filter(l => !/^project/.test(l[1])).slice(0, 2).map(([l, h]) => `<a href="${h}" target="_blank" rel="noopener">${esc(EN ? l : LINK[l] || l)}</a>`).join('')}</div>`;
  card.scrollTop = 0;
}

/* ---------- 크게 보기, 설명, 명단 ---------- */
let from = null, pics = [], pi = 0;
const rest = [$('#barn')];
function openOver(html, name) { from = document.activeElement; over.innerHTML = html; over.setAttribute('aria-label', name); over.hidden = false; over.scrollTop = 0; rest.forEach(r => r.inert = true); $('.x', over).focus(); }
function closeOver() { if (over.hidden) return; over.hidden = true; over.innerHTML = ''; rest.forEach(r => r.inert = false); if (from && from.isConnected) from.focus(); }
const flick = d => { if (pics.length < 2) return; pi = (pi + d + pics.length) % pics.length; $('.view img').src = img(pics[pi]); $('.view .cnt').textContent = `${pi + 1} / ${pics.length}`; };
const viewer = (a, name, i = 0) => { pics = a; pi = Math.max(0, i); openOver(`<div class="view"><button type="button" class="x">${T('닫기', 'Close')}</button><img src="${img(a[pi])}" alt="${esc(name)}">${a.length > 1 ? `<div class="flick"><button type="button" data-f="-1">${T('이전', 'Previous')}</button><span class="cnt">${pi + 1} / ${a.length}</span><button type="button" data-f="1">${T('다음', 'Next')}</button></div>` : ''}</div>`, name); };
/* 작품 설명: 넓은 화면은 가로 종이. 왼쪽 그림, 오른쪽 글은 단으로 흐르고 넘치면 옆으로 넘김 */
let page = 0, plates = [], pl = 0;
function report(id) {
  const p = PROJECTS[id], f = ENTRIES[IDX[id]], text = []; let last = [];
  plates = []; const add = (v, h) => { last = v.map(s => ({ s, cap: h || '' })); plates.push(...last); };
  add(p.heroes || (p.hero ? [p.hero] : [])); plates.splice(1, 0, ...(MOCK[id] || []).map(([s, cap]) => ({ s, cap }))); last = []; let head = '';
  p.body.forEach(([t, v], i) => {
    if (t === 'sub' || t === 'h') {
      const h = /Tools/i.test(v) ? T('쓴 도구', 'Tools') : /^\[?\s*(Team |Solo )?Project\s*\]?$/i.test(v.trim()) ? '' : (!EN && HEAD[clean(v).trim()]) || clean(v), nx = p.body[i + 1];
      if (nx && /img|slides/.test(nx[0])) head = h; else if (h) text.push(`<h3>${h}</h3>`);
    } else if (t === 'p') { if (!/^Project\s*:/.test(v)) text.push(para(v)); }
    else if (t === 'cap') { if (last.length) last.forEach(q => { q.cap = esc(v); }); else text.push(`<p class="cp">${esc(v)}</p>`); }
    else { add([].concat(v), head); head = ''; }
  });
  plates = plates.filter((q, i) => plates.findIndex(r => r.s === q.s) === i); if (!plates.length && !p.video) add([mainOf(id)]);
  pl = 0; page = 0;
  openOver(`<article class="report"><button type="button" class="x">${T('닫기', 'Close')}</button>
    <div class="plate">${p.video ? `<video src="${p.video}" poster="${img(p.poster)}" controls playsinline preload="none"></video>` : `<button type="button" class="big" aria-label="${T('그림 크게 보기', 'Enlarge image')}"><img src="${img(plates[0].s)}" alt="${esc(f.name)}"></button><p class="pcap">${plates[0].cap}</p>${plates.length > 1 ? `<div class="turn"><button type="button" data-plate="-1">${T('이전 그림', 'Previous')}</button><span class="pcnt">1 / ${plates.length}</span><button type="button" data-plate="1">${T('다음 그림', 'Next')}</button></div>` : ''}`}</div>
    <div class="words"><h2>${esc(f.name)}</h2><p class="lead">${esc(f.sum)}</p><div class="flow" tabindex="0">${text.join('')}</div><div class="turn pages"><button type="button" data-page="-1">${T('앞쪽', 'Back')}</button><span class="gcnt"></span><button type="button" data-page="1">${T('뒤쪽', 'More')}</button></div></div></article>`, f.name + T(' 설명', ', details'));
  paging(0); if (document.fonts) document.fonts.ready.then(() => paging(0));
}
const pageW = w => w.clientWidth + parseFloat(getComputedStyle(w).columnGap || 0);
function paging(d) {
  const w = $('.flow', over); if (!w) return;
  const wide = getComputedStyle(w).columnCount !== 'auto', n = wide ? Math.max(1, Math.ceil((w.scrollWidth - 4) / pageW(w))) : 1;
  page = Math.max(0, Math.min(n - 1, page + d)); w.scrollLeft = page * pageW(w);
  $('.pages', over).hidden = n < 2; $('.gcnt', over).textContent = `${page + 1} / ${n}`;
  $$('[data-page]', over).forEach(b => { b.disabled = +b.dataset.page < 0 ? !page : page === n - 1; });
}
const plate = d => { if (plates.length < 2) return; pl = (pl + d + plates.length) % plates.length; $('.big img', over).src = img(plates[pl].s); $('.pcap', over).innerHTML = plates[pl].cap; $('.pcnt', over).textContent = `${pl + 1} / ${plates.length}`; };
/* 명단 분야: 작품은 한 분야에만 넣음 */
const KIND = [
  [T('디자인', 'Design'), ['diinye', 'dah', 'geumsaek', 'psyche', 'i-like', 'dfoo', 'chok', 'silhouette', 'sinho', 'gongmyeong', 'x-gon', 'leon-pro', 'leon', 'chardesign', 'blender']],
  [T('기획', 'Planning'), ['mementorium', 'seocheon', 'tagger', 'olympos', 'sunground', 'reader', 'winter', 'dripbag', 'cheonsang', 'chungo', 'pnr', 'webbook']],
  [T('실무', 'Work experience'), ['researcher', 'supporters']],
  [T('그 외', 'More'), ['gyeop', 'donghae', 'practice3d', 'shepherd', 'chicken', 'taengniji', 'xmas', 'chuncheon']],
].map(([n, ids]) => [n, ids.map(id => ENTRIES[IDX[id]]).filter(Boolean)]);
const entry = f => { const a = win(f.id), p = PROJECTS[f.id]; return `<li><a href="#${f.id}" ${location.hash && ENTRIES[at] === f ? 'aria-current="true"' : ''}><span class="th"><img src="${img(p.video ? p.poster : mainOf(f.id))}" alt="" loading="lazy">${a ? `<img class="r" src="${pic('rib-' + RIB[a.prize])}" alt="${EN ? EN.prize[a.prize][0] : a.prize}">` : ''}</span>${esc(f.name)}</a></li>`; };
const listOf = k => k === 'won' ? ENTRIES.filter(f => win(f.id)).map(entry).join('') : k === 'all' ? KIND.map(([n, fs]) => `<li class="hd">${n}</li>` + fs.map(entry).join('')).join('') : KIND[k][1].map(entry).join('');
const roster = () => openOver(`<section class="roster"><img class="bloom a" src="images/farm/peony.webp" alt=""><img class="bloom b" src="images/farm/sunflower.webp" alt=""><div class="bar"><h2>${T('출전 명단', 'All entries')}</h2><button type="button" class="x">${T('닫기', 'Close')}</button></div><div class="picks">${[['won', T('상 받은 작품', 'Award winners'), ENTRIES.filter(f => win(f.id)).length], ...KIND.map(([n, fs], i) => [i, n, fs.length]), ['all', T('모두', 'All'), N]].map(([k, n, c]) => `<button type="button" data-pick="${k}" aria-pressed="${k === 'won'}">${n} ${T(c + '점', c)}</button>`).join('')}</div><ul>${listOf('won')}</ul></section>`, T('출전 명단', 'All entries'));

/* ---------- 조작 ---------- */
const route = () => show(IDX[decodeURIComponent(location.hash.slice(1))] ?? 0);
const move = d => { history.replaceState(null, '', '#' + ENTRIES[(at + d + N) % N].id); route(); };
addEventListener('hashchange', () => { closeOver(); route(); if (!location.hash) roster(); });
document.addEventListener('click', e => {
  const q = s => e.target.closest(s); let b;
  if ((b = q('[data-go]'))) move(+b.dataset.go);
  else if ((b = q('[data-read]'))) report(b.dataset.read);
  else if ((b = q('[data-shot]'))) viewer(shots(b.dataset.shot), ENTRIES[IDX[b.dataset.shot]].name);
  else if ((b = q('[data-f]'))) flick(+b.dataset.f);
  else if ((b = q('[data-page]'))) paging(+b.dataset.page);
  else if ((b = q('[data-plate]'))) plate(+b.dataset.plate);
  else if (q('.big')) viewer(plates.map(x => x.s), ENTRIES[at].name, pl);
  else if (q('#list')) roster();
  else if ((b = q('[data-pick]'))) { $$('[data-pick]').forEach(x => x.setAttribute('aria-pressed', x === b)); $('.roster ul').innerHTML = listOf(b.dataset.pick); }
  else if (q('.x') || (!over.hidden && (e.target === over || e.target.classList.contains('view') || q('.roster a[aria-current]')))) closeOver();
});
addEventListener('keydown', e => {
  if (e.key === 'Escape') return closeOver();
  if (e.target.closest('video')) return;
  const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return;
  if (over.hidden) move(d); else if ($('.view img')) flick(d); else if ($('.report')) paging(d);
});
let lock = 0, sum = 0;
addEventListener('wheel', e => {
  const t = performance.now(); if (e.target.closest('.flow') && !$('.pages', over).hidden) { if (t > lock && Math.abs(e.deltaY) > 8) { paging(Math.sign(e.deltaY)); lock = t + 350; } return; }
  if (!over.hidden || e.ctrlKey || (e.target.closest('#card') && card.scrollHeight > card.clientHeight + 4)) return;
  if (t < lock) { lock = Math.max(lock, t + 90); return; }
  sum += e.deltaY; if (Math.abs(sum) > 50) { move(Math.sign(sum)); sum = 0; lock = t + 900; }
}, { passive: true });
let sx = null, sy;
addEventListener('touchstart', e => { sx = e.touches.length === 1 ? e.touches[0].clientX : null; sy = e.touches[0].clientY; }, { passive: true });
addEventListener('touchend', e => {
  if (sx === null || e.target.closest('video')) return;
  const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
  if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.8) { const d = dx < 0 ? 1 : -1; if (over.hidden) move(d); else if ($('.view img')) flick(d); }
}, { passive: true });
addEventListener('resize', () => { place(); paging(0); });

/* ---------- 주인 고개, 헛간 문 ---------- */
let mx = .5; addEventListener('pointermove', e => { mx = e.clientX / innerWidth; });
face.onclick = () => { if ($('.moo')) return; const s = document.createElement('span'); s.className = 'moo'; s.textContent = T(['음메', '잘 키웠지? 음메', '음메에'], ['Moo', 'Raised it well, huh? Moo', 'Moooo'])[Math.random() * 3 | 0]; stage.append(s); setTimeout(() => s.remove(), 1500); };
if (!still) { let n = 0; setInterval(() => { n++; face.style.setProperty('--a', (Math.max(-1, Math.min(1, (mx - .36) * 1.7)) * 6 + Math.sin(n * .3) * 1.5).toFixed(1) + 'deg'); }, 160); }
place(); route(); if (!location.hash) roster(); // '작품 구경'으로 들어오면 출전 명단부터
const doors = $('#doors');
if (still) doors.remove(); else { const di = new Image(); di.src = pic('doors'); Promise.race([Promise.all([ready(di), ready($('#bg'))]), new Promise(r => setTimeout(r, 2500))]).then(() => setTimeout(() => { doors.classList.add('open'); setTimeout(() => doors.remove(), 1500); }, 350)); }
