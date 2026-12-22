import 'package:flutter/material.dart';
import 'package:web/web.dart' as web;
import '../theme/app_colors.dart';
import '../widgets/page_scaffold.dart';

class CodeProjectsPage extends StatelessWidget {
  const CodeProjectsPage({super.key});

  @override
  Widget build(BuildContext context) {
    return PageScaffold(
      title: 'Code Projects',
      body: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const Text(
            'CODE PROJECTS',
            style: TextStyle(
              fontFamily: 'Segoe UI',
              fontSize: 14,
              fontWeight: FontWeight.w600,
              letterSpacing: 2.52,
              color: AppColors.signalGreen,
            ),
          ),
          const SizedBox(height: 12),
          Text(
            'What I Built',
            style: Theme.of(context).textTheme.displayMedium,
          ),
          const SizedBox(height: 16),
          const Text(
            '직접 만든 프로젝트들을 모아둔 공간입니다.',
            style: TextStyle(
              fontFamily: 'Inter',
              fontSize: 16,
              height: 1.65,
              color: AppColors.parchment,
            ),
          ),
          const SizedBox(height: 48),

          // Project cards
          LayoutBuilder(
            builder: (context, constraints) {
              final isMobile = constraints.maxWidth < 600;
              final spacing = 24.0;
              final cardWidth = isMobile
                  ? constraints.maxWidth
                  : (constraints.maxWidth - spacing) / 2;

              return Wrap(
                spacing: spacing,
                runSpacing: spacing,
                children: _projects.map((p) {
                  return SizedBox(
                    width: cardWidth,
                    child: _CodeProjectCard(
                      project: p,
                      onTap: () => Navigator.pushNamed(context, p.route),
                    ),
                  );
                }).toList(),
              );
            },
          ),
        ],
      ),
    );
  }
}

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------

class _ProjectData {
  final String title;
  final String subtitle;
  final String description;
  final List<String> techTags;
  final List<String> features;
  final IconData icon;
  final String type; // "flutter" | "web" | "windows"
  final String route;
  final String? downloadUrl;
  final String downloadLabel;
  final String? privacyUrl;
  final String? patchNotesUrl;

  const _ProjectData({
    required this.title,
    required this.subtitle,
    required this.description,
    required this.techTags,
    required this.features,
    required this.icon,
    required this.type,
    required this.route,
    this.downloadUrl,
    this.downloadLabel = 'APK',
    this.privacyUrl,
    this.patchNotesUrl,
  });
}

const _shellRelease = 'https://pure-blanche.com/apps/shell/';

const _projects = [
  _ProjectData(
    title: 'Ticon',
    subtitle: '사진 이모티콘 만들기',
    description:
        '여러 사진에 각각 다른 문구를 넣어 이모티콘을 만들어 보세요. '
        '사진은 서버로 전송되지 않고 브라우저 안에서만 편집됩니다.',
    techTags: ['React', 'TypeScript', 'Canvas'],
    features: [
      '정사각형 자동 자르기와 사진 확대·회전',
      '텍스트 레이어, 상단·하단 배치와 자유 이동',
      'PNG·JPG 개별 저장 또는 ZIP으로 한 번에 저장',
    ],
    icon: Icons.add_reaction_outlined,
    type: 'web',
    route: '/app/ticon',
  ),
  _ProjectData(
    title: '등딱지 · SheLL',
    subtitle: 'shell  /  v0.8.0',
    description: '내 PC와 휴대폰 사이에서 메시지와 파일을 주고받는 개인 채팅방. 앱 설정에서 임시 링크를 활성화하면 웹에서도 PIN으로 연결할 수 있습니다.',
    techTags: ['Flutter', 'Firebase', 'Google Drive'],
    features: [
      '사진·동영상 미리보기와 묶음 전송, 파일 이어 올리기',
      '파일명·확장자·날짜 검색과 용량순 정리',
      '새 버전 알림과 자동 업데이트, Android 업로드 진행 알림',
    ],
    icon: Icons.devices_rounded,
    type: 'shell',
    route: '/app/shell',
  ),
  _ProjectData(
    title: 'SWORD +38',
    subtitle: 'sword-upgrade',
    description:
        '깡깡깡, 검을 두드려 +38에 도전하는 픽셀 강화 게임. '
        '일반 검 39종과 개성 있는 희귀 검 7종을 수집하고 대장간을 성장시키세요.',
    techTags: ['Flutter', 'Dart', 'Pixel Art', 'Web Audio'],
    features: [
      '검 강화 / 판매 / 파괴 보호',
      '보관함과 돌파 재료 / 시작 지점 구매',
      '자동 강화와 희귀 검 발견 시 자동 정지',
      '자동 저장 / 백업 코드 / 이미지 도움말',
    ],
    icon: Icons.gavel,
    type: 'flutter',
    route: '/app/sword-upgrade',
  ),
  _ProjectData(
    title: 'Jara Holdem Timer',
    subtitle: 'jara-holdem',
    description:
        '포커 토너먼트 타이머 & 매니저. 블라인드 레벨 자동 진행, 사운드 알림, '
        '커스텀 토너먼트 구조 생성/파싱, 캐시게임 모드까지 지원하는 올인원 앱.',
    techTags: ['Flutter', 'Dart', 'Provider', 'audioplayers'],
    features: [
      '블라인드 레벨 타이머 & 자동 진행',
      '토너먼트 구조 생성기 / 파서',
      '프리셋 저장 & 불러오기',
      '사운드 알림 & 브레이크 관리',
    ],
    icon: Icons.style_outlined,
    type: 'flutter',
    route: '/app/jara-holdem',
    downloadUrl: 'https://drive.google.com/file/d/1UsKiAJHPsZe6JUVeP9EOWsg511bBOVSg/view?usp=sharing',
  ),
  _ProjectData(
    title: "Who's the Nut?",
    subtitle: 'whos-the-nut',
    description:
        '포커 미니게임 모음. 커뮤니티 5장만 보고 너트 핸드 맞히기 + '
        '다인원 올인 시 메인/사이드 팟 분배 계산.',
    techTags: ['Flutter', 'Dart', 'Poker Math'],
    features: [
      '7카드 핸드 평가 엔진',
      'C(47,2) 너트 핸드 자동 탐색',
      '사이드 팟 자동 계산 & 분배',
      '청크/타이 시 odd chip 처리',
    ],
    icon: Icons.psychology_outlined,
    type: 'flutter',
    route: '/app/whos-the-nut',
    downloadUrl: 'https://drive.google.com/file/d/1SliqndoB7B_Uoyxa52ZeaueQx3krhbeW/view?usp=sharing',
    privacyUrl: 'apps/whos-the-nut/privacy.html',
    patchNotesUrl: 'apps/whos-the-nut/release_notes/patch_notes.html',
  ),
  _ProjectData(
    title: 'ICM Split',
    subtitle: 'icm-split',
    description:
        '포커 토너먼트 막바지 딜(상금 분배)과 의사결정을 ICM 기준으로 계산. '
        'ICM · Chip-chop · Save-for-winner 세 방식을 비교하고, '
        '버블에서 콜/폴드를 ICM EV로 판단.',
    techTags: ['Flutter', 'Dart', 'Riverpod', 'Hive', 'fl_chart'],
    features: [
      'ICM 지분(₩) 계산 & 막대그래프 시각화',
      'ICM / Chip-chop / Save 분배 비교',
      '버블 팩터 · 콜 필요 에쿼티 · 푸시/폴드 EV',
      '시나리오 저장 / 불러오기 (로컬)',
    ],
    icon: Icons.pie_chart_outline,
    type: 'flutter',
    route: '/app/icm-split',
    downloadUrl: 'https://drive.google.com/file/d/149H-LL1Jxr-hk1EBSzu17rKF2QkpXpfk/view?usp=sharing',
  ),
  _ProjectData(
    title: '자마카세 인원뽑기',
    subtitle: 'roulette_app',
    description:
        '자마카세 이벤트 참가자를 랜덤으로 뽑는 룰렛 앱. '
        '인원 추가/삭제, 뽑기 수 조절, 스피너 애니메이션으로 결과 발표.',
    techTags: ['Flutter', 'Dart', 'Pretendard'],
    features: [
      '참가자 리스트 관리 (최대 30명)',
      '뽑기 인원 수 조절',
      '룰렛 스피너 애니메이션',
      '페이드 페이지 전환',
    ],
    icon: Icons.casino_outlined,
    type: 'flutter',
    route: '/app/roulette',
  ),
  _ProjectData(
    title: 'Jamakase Notify',
    subtitle: 'Jamakase',
    description:
        '"자라 + 오마카세" 프라이빗 디너 이벤트 알림 페이지. '
        '배경 음악, 골드 톤 다크 테마, 구글 폼 연동 참가 신청까지 원페이지로 구성.',
    techTags: ['HTML', 'Tailwind CSS', 'JavaScript', 'Audio API'],
    features: [
      '다크 테마 + 골드(#D4AF37) 악센트',
      '배경 음악 재생/토글',
      'Google Forms 참가 신청 연동',
      '네이버 지도 위치 안내',
    ],
    icon: Icons.restaurant_outlined,
    type: 'web',
    route: '/app/jamakase',
  ),
  _ProjectData(
    title: '제 25회 자라 생일 선물 리스트',
    subtitle: '251228',
    description:
        '25번째 생일 선물 목록 & 감사 페이지. '
        '다크/라이트 모드 토글, 2열 선물 리스트, 기부자 표시와 감사 메시지.',
    techTags: ['HTML', 'Tailwind CSS', 'Noto Sans KR'],
    features: [
      '다크 / 라이트 모드 토글',
      '2열 반응형 선물 리스트',
      '기부자 익명 처리',
      '핑크(#ee2b8c) 포인트 컬러',
    ],
    icon: Icons.card_giftcard_outlined,
    type: 'web',
    route: '/app/birthday',
  ),
  _ProjectData(
    title: "It's Safe Link",
    subtitle: 'safe-link',
    description:
        '본인 도메인을 통한 trustable redirector. lz-string으로 압축된 '
        'URL을 hash에 담아 정적 페이지에서 디코드 → redirect.',
    techTags: ['Flutter', 'Dart', 'lz-string', 'Static HTML'],
    features: [
      '백엔드/DB/커밋 0 (완전 정적)',
      'lz-string 압축 + hash 인코딩',
      '도착지 미리보기 후 자동 이동 (피싱 방지)',
      'http/https 스킴만 허용',
    ],
    icon: Icons.link,
    type: 'flutter',
    route: '/app/safe-link',
  ),
  _ProjectData(
    title: 'THE CANNON',
    subtitle: 'cannon',
    description:
        '주사위 테마 랜덤 추첨기. 상한 숫자를 정하면 6단위로 주사위 개수가 '
        '자동 증가하고, DRAW 버튼을 누르면 주사위가 굴러가며 결과 발표.',
    techTags: ['Flutter', 'Dart', 'Stream-friendly'],
    features: [
      '상한별 주사위 개수 자동 결정 (1D~)',
      '70ms 텀블 애니메이션 (~1.7초)',
      '거대 폰트 결과 표시 (방송 1/4 크기 대비)',
      '커스텀 페인터 주사위 + 빠른 면 전환',
    ],
    icon: Icons.casino,
    type: 'flutter',
    route: '/app/cannon',
    downloadUrl: 'https://drive.google.com/uc?export=download&id=1v_DzUDF51JRhPviEllY_UmHQzNqTP-aj',
    downloadLabel: 'EXE',
  ),
  _ProjectData(
    title: 'Word Guesser',
    subtitle: 'word-guesser',
    description:
        '풀어쓰기 한글 워들 4종(카카오톡 오늘의 단어 5자·오늘의 챌린지 7자 · 꼬들 6자 · 꼬오오오오들 12자) '
        '필승법. 정보이론(엔트로피)으로 최적 추측을 추천하고, 칸별 색을 입력하면 후보를 좁혀 정답에 도달한다.',
    techTags: ['Flutter', 'Dart', 'Information Theory', 'Hangul'],
    features: [
      '4변형 탭 (5 / 6 / 7 / 12자모)',
      '엔트로피 최대화 추천 + 시도 내 수렴',
      '쌍자음·복합모음·겹받침 자모 분해',
      '칸별 색 입력 + 키보드 히트맵',
    ],
    icon: Icons.grid_view_outlined,
    type: 'web',
    route: '/app/word-guesser',
  ),
  _ProjectData(
    title: 'Word Finder',
    subtitle: 'word-finder',
    description:
        '꼬맨틀(한국어 Semantle) 추측 보조기. 단어와 유사도 점수를 입력하면 fastText '
        '임베딩으로 정답 벡터 방향을 삼각측량해 다음 추천 단어를 정렬한다.',
    techTags: ['Flutter', 'Dart', 'fastText', 'Embeddings'],
    features: [
      '능선 최소제곱 삼각측량 (Cholesky)',
      '정답 풀 임베딩 51k/4.6k (int8 300d)',
      '최원점 시드 탐색 + 고유사도 가중',
      '평균 ~30추측 수렴 (시뮬)',
    ],
    icon: Icons.hub_outlined,
    type: 'web',
    route: '/app/word-finder',
  ),
  _ProjectData(
    title: 'SMTM',
    subtitle: 'settlement',
    description:
        '모임 정산표. 누가 얼마를 결제했는지만 적으면 누가 누구에게 얼마를 보내야 하는지 '
        '정리해준다. 링크 하나로 참여자 전원이 함께 쓰고, 건별로 입금 처리한다.',
    techTags: ['Flutter', 'Dart', 'Cloudflare Workers', 'D1'],
    features: [
      '균등분할 → 쌍별 상계로 송금 정리',
      '건별 "입금했습니다" 즉시 반영',
      '부분 입금·직접 송금 차감',
      '공유 링크로 함께 편집',
    ],
    icon: Icons.receipt_long_outlined,
    type: 'flutter',
    route: '/settlement',
  ),
  _ProjectData(
    title: '강의 MP3 다운로더',
    subtitle: 'lecture-mp3',
    description:
        '온라인 강의를 MP3로 받고, 강의 화면을 캡처하고, 이 컴퓨터에서 받아쓴 뒤 '
        'Claude로 교정·요약하는 Windows 프로그램. 크롬 확장으로 재생 중인 강의를 바로 보낸다.',
    techTags: ['Python', 'PySide6', 'FFmpeg', 'Whisper', 'Claude Code'],
    features: [
      'm3u8 · mp4 → MP3, 크롬 확장 연동',
      '슬라이드·코드 화면 자동 캡처 + 시간표',
      'Whisper 받아쓰기 + Claude 교정·요약',
      '설치할 때 필요한 기능만 골라 설치',
    ],
    icon: Icons.headphones_outlined,
    type: 'windows',
    route: '/app/lecture-mp3',
    downloadUrl: 'https://github.com/Blanche-jara/lecture-mp3-release/releases/download/v1.0.0/LectureMP3-Setup-1.0.0.exe',
    downloadLabel: 'EXE',
  ),
];

// ---------------------------------------------------------------------------
// Card Widget
// ---------------------------------------------------------------------------

class _CodeProjectCard extends StatefulWidget {
  final _ProjectData project;
  final VoidCallback onTap;
  const _CodeProjectCard({required this.project, required this.onTap});

  @override
  State<_CodeProjectCard> createState() => _CodeProjectCardState();
}

class _CodeProjectCardState extends State<_CodeProjectCard> {
  bool _hovered = false;

  @override
  Widget build(BuildContext context) {
    final p = widget.project;

    return MouseRegion(
      onEnter: (_) => setState(() => _hovered = true),
      onExit: (_) => setState(() => _hovered = false),
      cursor: SystemMouseCursors.click,
      child: GestureDetector(
      onTap: widget.onTap,
      child: AnimatedContainer(
        duration: const Duration(milliseconds: 300),
        padding: const EdgeInsets.all(28),
        decoration: BoxDecoration(
          color: AppColors.carbon,
          borderRadius: BorderRadius.circular(8),
          border: Border.all(
            color: _hovered ? AppColors.signalGreen : AppColors.warmCharcoal,
            width: _hovered ? 2 : 1,
          ),
          boxShadow: _hovered
              ? [
                  BoxShadow(
                    color: AppColors.signalGreen.withValues(alpha: 0.08),
                    blurRadius: 24,
                  ),
                ]
              : null,
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            // Header row: icon + download + type badge
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Icon(
                  p.icon,
                  size: 32,
                  color: _hovered ? AppColors.signalGreen : AppColors.steel,
                ),
                Row(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    if (p.downloadUrl != null)
                      _DownloadButton(url: p.downloadUrl!, label: p.downloadLabel),
                    if (p.downloadUrl != null) const SizedBox(width: 8),
                    _TypeBadge(type: p.type),
                  ],
                ),
              ],
            ),
            const SizedBox(height: 20),

            // Title
            Text(
              p.title,
              style: const TextStyle(
                fontFamily: 'Segoe UI',
                fontSize: 22,
                fontWeight: FontWeight.w700,
                height: 1.33,
                letterSpacing: -0.6,
                color: AppColors.snow,
              ),
            ),
            const SizedBox(height: 4),

            // Subtitle (folder name)
            Text(
              p.subtitle,
              style: const TextStyle(
                fontFamily: 'Consolas',
                fontSize: 13,
                color: AppColors.steel,
              ),
            ),
            const SizedBox(height: 16),

            // Description
            Text(
              p.description,
              style: const TextStyle(
                fontFamily: 'Inter',
                fontSize: 14,
                height: 1.65,
                color: AppColors.parchment,
              ),
            ),
            const SizedBox(height: 20),

            // Features
            ...p.features.map(
              (f) => Padding(
                padding: const EdgeInsets.only(bottom: 6),
                child: Row(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    const Padding(
                      padding: EdgeInsets.only(top: 6),
                      child: Icon(
                        Icons.circle,
                        size: 5,
                        color: AppColors.signalGreen,
                      ),
                    ),
                    const SizedBox(width: 10),
                    Expanded(
                      child: Text(
                        f,
                        style: const TextStyle(
                          fontFamily: 'Inter',
                          fontSize: 13,
                          height: 1.5,
                          color: AppColors.parchment,
                        ),
                      ),
                    ),
                  ],
                ),
              ),
            ),
            const SizedBox(height: 20),

            if (p.type == 'shell') ...[
              const Wrap(
                spacing: 8,
                runSpacing: 8,
                children: [
                  _DownloadButton(url: 'https://pure-blanche.com/shell', label: '웹 접속'),
                  _DownloadButton(url: _shellRelease, label: 'PIN으로 EXE · APK 받기'),
                ],
              ),
              const SizedBox(height: 16),
            ],

            // Tech tags
            Wrap(
              spacing: 8,
              runSpacing: 8,
              children: p.techTags.map((t) => _TechTag(label: t)).toList(),
            ),

            // Privacy / Patch notes slot (always reserved so all cards align)
            const SizedBox(height: 14),
            SizedBox(
              height: 16,
              child: Row(
                children: [
                  if (p.privacyUrl != null) _PrivacyLink(url: p.privacyUrl!),
                  if (p.privacyUrl != null && p.patchNotesUrl != null)
                    const SizedBox(width: 14),
                  if (p.patchNotesUrl != null)
                    _PatchNotesLink(url: p.patchNotesUrl!),
                ],
              ),
            ),
          ],
        ),
      ),
      ),
    );
  }
}

// ---------------------------------------------------------------------------
// Small widgets
// ---------------------------------------------------------------------------

class _PrivacyLink extends StatefulWidget {
  final String url;
  const _PrivacyLink({required this.url});

  @override
  State<_PrivacyLink> createState() => _PrivacyLinkState();
}

class _PrivacyLinkState extends State<_PrivacyLink> {
  bool _hovered = false;

  @override
  Widget build(BuildContext context) {
    return MouseRegion(
      onEnter: (_) => setState(() => _hovered = true),
      onExit: (_) => setState(() => _hovered = false),
      cursor: SystemMouseCursors.click,
      child: GestureDetector(
        onTap: () => web.window.open(widget.url, '_blank'),
        child: Row(
          mainAxisSize: MainAxisSize.min,
          children: [
            Icon(
              Icons.shield_outlined,
              size: 11,
              color: _hovered ? AppColors.signalGreen : AppColors.steel,
            ),
            const SizedBox(width: 4),
            Text(
              'Privacy Policy',
              style: TextStyle(
                fontFamily: 'Inter',
                fontSize: 11,
                color: _hovered ? AppColors.signalGreen : AppColors.steel,
                decoration: _hovered ? TextDecoration.underline : null,
                decorationColor: AppColors.signalGreen,
                fontWeight: FontWeight.w500,
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class _PatchNotesLink extends StatefulWidget {
  final String url;
  const _PatchNotesLink({required this.url});

  @override
  State<_PatchNotesLink> createState() => _PatchNotesLinkState();
}

class _PatchNotesLinkState extends State<_PatchNotesLink> {
  bool _hovered = false;

  @override
  Widget build(BuildContext context) {
    return MouseRegion(
      onEnter: (_) => setState(() => _hovered = true),
      onExit: (_) => setState(() => _hovered = false),
      cursor: SystemMouseCursors.click,
      child: GestureDetector(
        onTap: () => web.window.open(widget.url, '_blank'),
        child: Row(
          mainAxisSize: MainAxisSize.min,
          children: [
            Icon(
              Icons.description_outlined,
              size: 11,
              color: _hovered ? AppColors.signalGreen : AppColors.steel,
            ),
            const SizedBox(width: 4),
            Text(
              'Patch Notes',
              style: TextStyle(
                fontFamily: 'Inter',
                fontSize: 11,
                color: _hovered ? AppColors.signalGreen : AppColors.steel,
                decoration: _hovered ? TextDecoration.underline : null,
                decorationColor: AppColors.signalGreen,
                fontWeight: FontWeight.w500,
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class _DownloadButton extends StatefulWidget {
  final String url;
  final String label;
  const _DownloadButton({required this.url, this.label = 'APK'});

  @override
  State<_DownloadButton> createState() => _DownloadButtonState();
}

class _DownloadButtonState extends State<_DownloadButton> {
  bool _hovered = false;

  @override
  Widget build(BuildContext context) {
    return MouseRegion(
      onEnter: (_) => setState(() => _hovered = true),
      onExit: (_) => setState(() => _hovered = false),
      cursor: SystemMouseCursors.click,
      child: Material(
        color: Colors.transparent,
        child: InkWell(
          onTap: () => web.window.open(widget.url, '_blank'),
          borderRadius: BorderRadius.circular(6),
          child: AnimatedContainer(
            duration: const Duration(milliseconds: 200),
            padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
            decoration: BoxDecoration(
              color: _hovered
                  ? AppColors.signalGreen.withValues(alpha: 0.12)
                  : Colors.transparent,
              border: Border.all(
                color: _hovered
                    ? AppColors.signalGreen.withValues(alpha: 0.4)
                    : AppColors.warmCharcoal,
              ),
              borderRadius: BorderRadius.circular(6),
            ),
            child: Row(
              mainAxisSize: MainAxisSize.min,
              children: [
                Icon(
                  Icons.download_rounded,
                  size: 14,
                  color: _hovered ? AppColors.signalGreen : AppColors.steel,
                ),
                const SizedBox(width: 4),
                Text(
                  widget.label,
                  style: TextStyle(
                    fontFamily: 'Consolas',
                    fontSize: 11,
                    fontWeight: FontWeight.w600,
                    color: _hovered ? AppColors.signalGreen : AppColors.steel,
                  ),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}

class _TypeBadge extends StatelessWidget {
  final String type;
  const _TypeBadge({required this.type});

  @override
  Widget build(BuildContext context) {
    final (label, color, isWeb) = switch (type) {
      'flutter' => ('Flutter App', AppColors.softPurple, false),
      'shell' => ('PC + Android + Web', AppColors.infoTeal, false),
      'windows' => ('Windows App', AppColors.infoTeal, false),
      _ => ('Web', AppColors.signalGreen, true),
    };
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
      decoration: BoxDecoration(
        color: color.withValues(alpha: isWeb ? 0.10 : 0.12),
        border: Border.all(color: color.withValues(alpha: isWeb ? 0.25 : 0.3)),
        borderRadius: BorderRadius.circular(9999),
      ),
      child: Text(
        label,
        style: TextStyle(
          fontFamily: 'Inter',
          fontSize: 11,
          fontWeight: FontWeight.w600,
          letterSpacing: 0.5,
          color: isWeb ? AppColors.mint : color,
        ),
      ),
    );
  }
}

class _TechTag extends StatelessWidget {
  final String label;
  const _TechTag({required this.label});

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
      decoration: BoxDecoration(
        color: AppColors.abyss,
        border: Border.all(color: AppColors.warmCharcoal),
        borderRadius: BorderRadius.circular(9999),
      ),
      child: Text(
        label,
        style: const TextStyle(
          fontFamily: 'Consolas',
          fontSize: 12,
          color: AppColors.steel,
        ),
      ),
    );
  }
}
