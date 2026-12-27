import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'screens/accueil.dart';
import 'screens/recherche.dart';
import 'ui.dart';

void main() => runApp(const PharmaGoApp());

class PharmaGoApp extends StatelessWidget {
  const PharmaGoApp({super.key});

  @override
  Widget build(BuildContext context) {
    final base = ThemeData(
      colorScheme: ColorScheme.fromSeed(
          seedColor: C.primary, primary: C.primary, surface: Colors.white),
      scaffoldBackgroundColor: Colors.white,
    );
    return MaterialApp(
      title: 'PharmaGo',
      debugShowCheckedModeBanner: false,
      theme: base.copyWith(
        textTheme: GoogleFonts.interTextTheme(base.textTheme)
            .apply(bodyColor: C.text, displayColor: C.text),
      ),
      builder: (context, child) {
        if (MediaQuery.sizeOf(context).width < 600) return child!;
        return ColoredBox(
          color: const Color(0xFFEDE4DA),
          child: Center(
            child: FittedBox(
              child: Container(
                width: 414,
                height: 868,
                padding: const EdgeInsets.all(12),
                decoration: BoxDecoration(
                  color: Colors.black,
                  borderRadius: BorderRadius.circular(48),
                ),
                child: ClipRRect(
                  borderRadius: BorderRadius.circular(36),
                  child: MediaQuery(
                    data: MediaQuery.of(context)
                        .copyWith(size: const Size(390, 844)),
                    child: child!,
                  ),
                ),
              ),
            ),
          ),
        );
      },
      home: const Shell(),
    );
  }
}

class Shell extends StatefulWidget {
  const Shell({super.key});

  @override
  State<Shell> createState() => _ShellState();
}

class _ShellState extends State<Shell> {
  int index = 0;
  void go(int i) => setState(() => index = i);

  @override
  Widget build(BuildContext context) {
    final pages = [
      AccueilScreen(onSearch: () => go(1)),
      RechercheScreen(onBack: () => go(0)),
      const Center(child: Text('Réservations')),
      const Center(child: Text('Carte Chifa')),
      const Center(child: Text('Profil')),
    ];
    const items = [
      (Icons.home_rounded, 'Accueil'),
      (Icons.search, 'Recherche'),
      (Icons.receipt_long_outlined, 'Réservations'),
      (Icons.badge_outlined, 'Chifa'),
      (Icons.person_outline, 'Profil'),
    ];
    return Scaffold(
      body: SafeArea(child: pages[index]),
      bottomNavigationBar: NavigationBar(
        height: 64,
        backgroundColor: Colors.white,
        indicatorColor: C.sage,
        selectedIndex: index,
        onDestinationSelected: go,
        destinations: [
          for (final (icon, label) in items)
            NavigationDestination(icon: Icon(icon), label: label),
        ],
      ),
    );
  }
}