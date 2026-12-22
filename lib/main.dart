import 'package:flutter/material.dart';
import 'theme/app_theme.dart';
import 'pages/main_page.dart';
import 'pages/code_projects_page.dart';
import 'pages/video_projects_page.dart';
import 'pages/guestbook_page.dart';
import 'apps/app_wrapper.dart';
import 'apps/jara_holdem/jara_holdem_app.dart';
import 'apps/roulette/roulette_main.dart';
import 'apps/web_embed/html_app_page.dart';
import 'apps/whos_the_nut/whos_the_nut_app.dart';
import 'apps/icm_split/icm_split_app.dart';
import 'apps/safe_link/safe_link_app.dart';
import 'apps/cannon/cannon_app.dart';
import 'apps/settlement/settlement_app.dart';
import 'apps/sword_upgrade/sword_upgrade_app.dart';

void main() {
  runApp(const PureBlancheApp());
}

class PureBlancheApp extends StatelessWidget {
  const PureBlancheApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Blanche',
      debugShowCheckedModeBanner: false,
      theme: AppTheme.dark,
      initialRoute: '/',
      // 정산표 공유 링크(#/settlement/<코드 8자>)는 경로에 값이 들어 있어
      // routes 맵의 정확일치로는 잡을 수 없다. 여기서 따로 받는다.
      onGenerateRoute: (settings) {
        final m = RegExp(r'^/settlement/([a-z0-9]{8})$')
            .firstMatch(settings.name ?? '');
        if (m == null) return null;
        return MaterialPageRoute(
          settings: settings,
          builder: (_) => AppWrapper(
            title: 'SMTM',
            trackId: 'smtm',
            child: SettlementApp(code: m.group(1)),
          ),
        );
      },
      routes: {
        '/': (_) => const MainPage(),
        '/code': (_) => const CodeProjectsPage(),
        '/app/ticon': (_) => const HtmlAppPage(
              title: 'Ticon · 이모티콘 만들기',
              htmlPath: 'apps/ticon/index.html',
            ),
        '/app/shell': (_) => const HtmlAppPage(
              title: '등딱지 · SheLL',
              htmlPath: 'apps/shell/index.html',
            ),
        '/video': (_) => const VideoProjectsPage(),
        '/guestbook': (_) => const GuestbookPage(),
        // 숨김 관리자 진입점(#/admin). 비밀번호 통과 시 전체 글 수정/삭제.
        '/admin': (_) => const GuestbookPage(adminEntry: true),
        // Sub-apps
        '/app/sword-upgrade': (_) => const SafeArea(
              child: AppWrapper(
                title: 'SWORD +38',
                child: SwordUpgradeApp(),
              ),
            ),
        '/app/jara-holdem': (_) => const AppWrapper(
              title: 'Jara Holdem Timer',
              trackId: 'jara-holdem',
              child: JaraHoldemApp(),
            ),
        '/app/roulette': (_) => const AppWrapper(
              title: '자마카세 인원뽑기',
              trackId: 'roulette',
              child: RouletteAppEntry(),
            ),
        '/app/jamakase': (_) => const HtmlAppPage(
              title: 'Jamakase Notify',
              trackId: 'jamakase',
              htmlPath: 'apps/jamakase/index.html',
            ),
        '/app/birthday': (_) => const HtmlAppPage(
              title: '제 25회 자라 생일 선물 리스트',
              trackId: 'birthday',
              htmlPath: 'apps/birthday/index.html',
            ),
        '/app/whos-the-nut': (_) => const AppWrapper(
              title: "Who's the Nut?",
              trackId: 'whos-the-nut',
              child: WhosTheNutApp(),
            ),
        '/app/icm-split': (_) => const AppWrapper(
              title: 'ICM Split',
              trackId: 'icm-split',
              child: IcmSplitApp(),
            ),
        '/app/safe-link': (_) => const AppWrapper(
              title: "It's Safe Link",
              trackId: 'safe-link',
              child: SafeLinkApp(),
            ),
        '/app/cannon': (_) => const AppWrapper(
              title: 'THE CANNON',
              trackId: 'cannon',
              child: CannonApp(),
            ),
        '/settlement': (_) => const AppWrapper(
              title: 'SMTM',
              trackId: 'smtm',
              child: SettlementApp(),
            ),
        '/app/word-guesser': (_) => const HtmlAppPage(
              title: 'Word Guesser',
              trackId: 'word-guesser',
              htmlPath: 'apps/word-guesser/index.html',
            ),
        '/app/word-finder': (_) => const HtmlAppPage(
              title: 'Word Finder',
              trackId: 'word-finder',
              htmlPath: 'apps/word-finder/index.html',
            ),
        // Windows 프로그램의 설명·다운로드 페이지. trackId 없음: /api/hit 슬러그 화이트리스트에 아직 없다.
        '/app/lecture-mp3': (_) => const HtmlAppPage(
              title: '강의 MP3 다운로더',
              htmlPath: 'apps/lecture-mp3/index.html',
            ),
      },
    );
  }
}
