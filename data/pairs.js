// 페어 목록이에요. 여기 적힌 순서대로 바이닐 상자에 꽂혀요. (줄 순서를 바꾸면 바이닐 순서도 바뀌어요)
// - title : 페어 이름
// - tagline : 둘의 관계를 담은 한 줄. 있으면 페어 이름 대신 크게 보여요 (\n을 넣으면 큰 제목에서 거기서 줄이 바뀌어요)
// - spine   : (책장) 책등에 적을 글자. 없으면 페어 이름
// - chars : 아래에 작게 보일 캐릭터 이름 (적은 순서대로 보여요)
// - codes : 검색용 코드네임, 다른 이름 (화면엔 검색 결과에만 작게 보여요)
// - color : 테마 색 (배경 빛, 바이닐 라벨 색)
// - cover : 썸네일 이미지 경로 (없으면 color로 커버가 자동으로 만들어져요)
// - coverPos : 썸네일을 정사각형으로 자를 때 보여 줄 위치 (예: '10% 50%' 왼쪽 위주). 안 적으면 가운데
// - plCover : 음악 앱(플레이리스트 · 레코드판 · 재생 바 · 지금 재생 중 위젯)에서만 쓰는 플레이리스트 표지. 없으면 cover를 써요
// - plCoverPos : plCover를 정사각형으로 자를 때 보여 줄 위치. 안 적으면 가운데
// - site  : 페어 사이트 경로 (있으면 커버를 눌러 들어갈 수 있어요)
// - group : 분류 ('fearless' / 'vestal' / 'else'). 안 적으면 'fearless'예요 ('else'는 맨 아래 책장 목록에 따로 적어요)
window.PAIRS = [
  { id: 'sawol-jaehun', title: '사월재훈', tagline: '소란스러운 봄의 교향곡', chars: ['이사월', '서재훈'], codes: ['SOL', '솔', 'MUSTANG', '머스탱'], color: '#62b6e0', cover: 'assets/pairs/sawol-jaehun/cover.webp', coverPos: '78% 50%', site: 'pairs/sawol-jaehun/index.html' },

  { id: 'yungang-gyuna', title: '윤강규나', tagline: '레몬을 깨물었더니', chars: ['서윤강', '김규나'], codes: ['PANTHER', '팬서', 'KITTY', '키티'], color: '#9cc46a', cover: 'assets/pairs/yungang-gyuna/cover.webp', site: 'pairs/yungang-gyuna/index.html' },
  { id: 'kangwoo-junhee', title: '강우준희', tagline: '사랑의 동경과 미완의 환상', chars: ['백강우', '우준희'], codes: ['VIOLET', '비올레', 'BLANC', '블랑'], color: '#d42a22', cover: 'assets/pairs/kangwoo-junhee/cover.webp', site: 'pairs/kangwoo-junhee/index.html' },
  { id: 'yunje-ijae', title: '윤제이재', tagline: '浪漫의 失調', chars: ['강윤제', '신이재'], codes: ['RIVER', '리버', 'CHASER', '체이서'], color: '#2f4fc4', cover: 'assets/pairs/yunje-ijae/cover.webp', site: 'pairs/yunje-ijae/index.html' },
  { id: 'hwi-hyunwoo', title: '휘현우', tagline: 'Forever Till The End of Time', chars: ['윤 휘', '진현우'], codes: ['GLORY', '글로리', 'PRIDE', '프라이드'], color: '#d9a93a', cover: 'assets/pairs/hwi-hyunwoo/cover.webp', site: 'pairs/hwi-hyunwoo/index.html' },
  { id: 'raphael-serena', title: '라파엘세레나', tagline: '戀愛로의 引導', chars: ['라파엘', '세레나'], codes: ['RAPHAEL', 'SERENA', '하나은'], color: '#7fb6e8', cover: 'assets/pairs/raphael-serena/cover.webp', site: 'pairs/raphael-serena/index.html' },
  { id: 'yophiel-burning', title: '요피엘버닝', tagline: '가장 아름다운 결점', chars: ['요피엘', '버닝'], codes: ['YOPHIEL', 'BURNING', '권재혁'], color: '#e2552a', cover: 'assets/pairs/yophiel-burning/cover.webp', site: 'pairs/yophiel-burning/index.html' },
  { id: 'geonwoo-jaeha', title: '건우재하', tagline: '완전무결한 오답', chars: ['강건우', '백재하'], codes: ['STEEL', '스틸', 'GISELLE', '지젤'], color: '#d8262b', cover: 'assets/pairs/geonwoo-jaeha/cover.webp', coverPos: '5% 50%', site: 'pairs/geonwoo-jaeha/index.html' },
  { id: 'domin-baekhyun', title: '도민백현', tagline: '萬象의 視線', chars: ['윤도민', '하백현'], codes: ['TOMA', '토마', 'CHERVIL', '체르빌'], color: '#3fbf72', cover: 'assets/pairs/domin-baekhyun/cover.webp', coverPos: '75% 50%', site: 'pairs/domin-baekhyun/index.html' },
  { id: 'yeoreum-sena', title: '여름세나', tagline: '나비와 바다', chars: ['한여름', '윤세나'], codes: ['SUMMER', '썸머', 'SIREN', '세이렌'], color: '#e59ab4', cover: 'assets/pairs/yeoreum-sena/cover.webp', coverPos: '5% 50%', site: 'pairs/yeoreum-sena/index.html' },
  { id: 'junan-jaeeun', title: '주난재은', tagline: 'Good boy, Come on.', chars: ['천주난', '신재은'], codes: ['SMILE', '스마일', 'DIOR', '디올'], color: '#7b5cff', cover: 'assets/pairs/junan-jaeeun/cover.webp', coverPos: '40% 50%', site: 'pairs/junan-jaeeun/index.html' },
  { id: 'yako-maddog', title: '야코매드독', tagline: '들여우와 들개', chars: ['야코', '매드독'], codes: ['MAD DOG', '幽牙 流刀', '野狐'], color: '#c2323c', cover: 'assets/pairs/yako-maddog/cover.webp', coverPos: '70% 50%', site: 'pairs/yako-maddog/index.html' },
  { id: 'sehyun-yunwoo', title: '세현윤우', tagline: '꿈에 카메라를 가져올 걸', chars: ['한세현', '지윤우'], codes: ['X', '엑스', 'SIEG', '지크'], color: '#22a6d6', cover: 'assets/pairs/sehyun-yunwoo/cover.webp', coverPos: '80% 50%', site: 'pairs/sehyun-yunwoo/index.html' },
  // 요나단 베커: S급 센티넬, Miller, "₍ᐢ⸝⸝› ̫ ‹⸝⸝ᐢ₎♡" / 이도환: S급 센티넬, Trigger, "…처음 보는 얼굴이네요. …빌런?"
  { id: 'becker-dohwan', title: '베커도환', tagline: '(-꒪⩊꒪-)♡', chars: ['요나단 베커', '이도환'], codes: ['MILLER', '밀러', 'TRIGGER', '트리거'], color: '#e0899f' },
  // 서도진: A급 센티넬, Nova, "저는 그저 당신을 지킬 뿐입니다. 무너지지 않게." / 김현율: S급 센티넬, Pulse, "또 그렇게 숨 죽이면... 장난치고 싶어지잖아요."
  { id: 'dojin-hyunyul', title: '도진현율', tagline: '창백한 푸른 점', chars: ['서도진', '김현율'], codes: ['NOVA', '노바', 'PULSE', '펄스'], color: '#8fb3d9', cover: 'assets/pairs/dojin-hyunyul/cover.webp', coverPos: '35% 40%', site: 'pairs/dojin-hyunyul/index.html' },
  // 민도하: A급 센티넬, Flow, (대사 아직 없음) / 주한성: S급 센티넬, Imperial, "내 폭격부대보다 우아한 곳은 없지. 안 그래?"
  { id: 'doha-hanseong', title: '도하한성', tagline: '수평선의 날개', chars: ['민도하', '주한성'], codes: ['FLOW', '플로우', 'IMPERIAL', '임페리얼'], color: '#4a78a8', cover: 'assets/pairs/doha-hanseong/cover.webp', coverPos: '70% 50%' },
  // 유태오: A급 가이드, Luca, "실컷 놀다 와, 버니. 네 뒤는 내가 맡을 테니까." / 연반희: S급 센티넬, Burst, "흐흥, 그건 제 잔상입니다만."
  { id: 'taeo-banhee', title: '태오반희', tagline: '영영 돌아오지 않을\n어제의 꿈에게', chars: ['유태오', '연반희'], codes: ['LUCA', '루카', 'BURST', '버스트'], color: '#8a6fb0', cover: 'assets/pairs/taeo-banhee/cover.webp', coverPos: '75% 40%', site: 'pairs/taeo-banhee/index.html' },

  // ↓ 아직 그림·페이지가 없는 페어예요 (커버는 색으로 자동, 누르면 '준비 중')
  { id: 'yuwon-jaehyun', title: '유원재현', tagline: '영원한 천국', chars: ['나유원', '신재현'], color: '#b9a3ea', cover: 'assets/pairs/yuwon-jaehyun/cover.webp', coverPos: '65% 50%' },
  { id: 'mari-cross', title: '마리크로스', tagline: 'Mary on a Cross', chars: ['하나', '크로스'], color: '#6e2d5e' },
  { id: 'jaeo-yeonwoo', title: '재오연우', chars: ['성재오', '하연우'], color: '#3fa89c' },
  { id: 'juho-jaehyung', title: '주호재형', chars: ['공주호', '유지형'], color: '#e6894a' },
  { id: 'uju-hajin', title: '우주하진', tagline: '고양이 우주 정복 노트!', chars: ['온우주', '연하진'], color: '#24306b' },
  // 천우연(내 캐릭터) x 강수호(캐치) — 코드네임 페탈 · 캐치
  { id: 'uyeon-suho', title: '우연수호', tagline: '연주된 적 없는 에튀드', chars: ['천우연', '강수호'], codes: ['PETAL', '페탈', 'CATCH', '캐치'], color: '#e7a1a6', cover: 'assets/pairs/uyeon-suho/cover.webp', coverPos: '30% 50%' },
  // 피안화(내 캐릭터, 작중 이름 안화) x 한유준(크러쉬)
  { id: 'anhwa-yujun', title: '안화유준', tagline: '바다의 노래를 들으러 가자', chars: ['피안화', '한유준'], codes: ['CRUSH', '크러쉬', '안화'], color: '#a3b8c8' },
  // 백찬양(내 캐릭터): S급 센티넬, Divine / 하시온: S급 센티넬, Bang
  { id: 'chanyang-sion', title: '찬양시온', tagline: '처음과 같이\n이제와 항상 영원히', chars: ['백찬양', '하시온'], codes: ['DIVINE', '디바인', 'BANG', '뱅'], color: '#c9a45c', cover: 'assets/pairs/chanyang-sion/cover.webp', coverPos: '55% 50%' },
  // 이지원(내 캐릭터, 디온 — 디오니소스에서) x 차주연(헤라) · 페어 소개 아직 없음
  { id: 'jiwon-juyeon', title: '지원주연', chars: ['이지원', '차주연'], codes: ['DION', '디온', 'HERA', '헤라'], color: '#8a6bbf' },
  // 서지한(내 캐릭터, 로직) x 레버넌트(본명 말소)
  { id: 'logic-revenant', title: '로직레버', tagline: 'SYSTEM ERR♡R!', chars: ['서지한', '레버넌트'], codes: ['LOGIC', '로직', 'REVENANT', '레버넌트', '레버'], color: '#ff4f9a' },
  // 하유성(내 캐릭터, 아르테 — 아르테미스에서) x 한재준(제스테)
  { id: 'yuseong-jaejun', title: '유성재준', tagline: '내 생애를 걸고 너를', chars: ['하유성', '한재준'], codes: ['ARTE', '아르테', 'JESTE', '제스테'], color: '#e0b24a' },
  // 정(내 캐릭터, 마키나 — 데우스 엑스 마키나에서) x 노 솔(클로르, 영어 표기 미정)
  { id: 'jeong-sol', title: '정솔', tagline: '문장 속 雪原', chars: ['정', '노 솔'], codes: ['MACHINA', '마키나', '클로르'], color: '#9fc4d8', cover: 'assets/pairs/jeong-sol/cover.webp', coverPos: '75% 50%' },
  // 위백(내 캐릭터, 제퍼 Zephyr) x 연서준(던)
  { id: 'zephyr-dawn', title: '제퍼던', tagline: '梨花에 月白하고', chars: ['위백', '연서준'], codes: ['ZEPHYR', '제퍼', 'DAWN', '던'], color: '#c8cfe0' },
  // 이온도(내 캐릭터, 템퍼) x 진휘겸(메이트)
  { id: 'ondo-hwigyeom', title: '온도휘겸', tagline: '녹는점의 온도', chars: ['이온도', '진휘겸'], codes: ['TEMPER', '템퍼', 'MATE', '메이트'], color: '#e08a4f' },
  // 류태헌(내 캐릭터, 플레임) x 하윤백(바이퍼)
  { id: 'taeheon-yunbaek', title: '태헌윤백', tagline: '열외의 구름', chars: ['류태헌', '하윤백'], codes: ['FLAME', '플레임', 'VIPER', '바이퍼'], color: '#c0563f' },
  // 진서호(내 캐릭터, 포츈) x 성진우(플릭)
  { id: 'seoho-jinwoo', title: '서호진우', tagline: '행운의 네잎클로버!', chars: ['진서호', '성진우'], codes: ['FORTUNE', '포츈', 'FLICK', '플릭'], color: '#5fae6b' },
  // 팝(내 캐릭터) x 넥스 — 둘 다 본명 없음
  { id: 'pop-nex', title: '팝넥스', tagline: 'Pop One?', chars: ['팝', '넥스'], codes: ['POP', '팝', '넥스'], color: '#f2c94c' },
  // 이제야(내 캐릭터, 온) x 이설화(부기) · 페어 소개 미정
  { id: 'jeya-seolhwa', title: '제야설화', chars: ['이제야', '이설화'], codes: ['온', '부기'], color: '#b9d3ea' },
  // 우리엘(내 캐릭터, 이름 = 코드네임) x 백의현(콕스)
  { id: 'uriel-cox', title: '우리엘콕스', tagline: '작전명: 9191', chars: ['우리엘', '백의현'], codes: ['URIEL', '우리엘', '콕스'], color: '#6b7a4a' },
  // 공란(내 캐릭터, 空) x 강태환(K — 단말기 공문을 보내는 그 K) · 페어 소개 미정
  { id: 'gongran-taehwan', title: '공환', chars: ['공란', '강태환'], codes: ['空', 'K'], color: '#4b5563' },
  // 윤유랑(내 캐릭터, 마레) x 한바울(레기온) · 페어 소개 미정
  { id: 'yurang-baul', title: '유랑바울', chars: ['윤유랑', '한바울'], codes: ['마레', 'LEGION', '레기온'], color: '#3f7f8c' },
];

// ↓ Something else: 바이닐 대신 책장에 꽂히는 책들이에요 (group: 'else')
//   site가 없는 책은 '아직 쓰는 중인 책'으로 흐리게 보여요
window.PAIRS.push(
  { id: 'lucian-dietrich', group: 'else', title: '루시안디트리히', tagline: '천국도 지옥도 구하지 않는 연인들처럼', spine: 'Rosenberg', chars: ['루시안 로젠베르크', '디트리히 로젠베르크'], color: '#7a1f2b', site: 'pairs/lucian-dietrich/index.html' },

  // ↓ 더미 책이에요. 실제 페어로 바꿔주세요!
  { id: 'else-dummy-2', group: 'else', title: '제목 미정', chars: ['원작 캐릭터', '내 캐릭터'], color: '#2f4a3a' },
  { id: 'else-dummy-3', group: 'else', title: '제목 미정', chars: ['원작 캐릭터', '내 캐릭터'], color: '#3b3550' },
  { id: 'else-dummy-4', group: 'else', title: '제목 미정', chars: ['원작 캐릭터', '내 캐릭터'], color: '#5a4326' },
  { id: 'else-dummy-5', group: 'else', title: '제목 미정', chars: ['원작 캐릭터', '내 캐릭터'], color: '#26384f' },
  { id: 'else-dummy-6', group: 'else', title: '제목 미정', chars: ['원작 캐릭터', '내 캐릭터'], color: '#4a2a3e' },
);
